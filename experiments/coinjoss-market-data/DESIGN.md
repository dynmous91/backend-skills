# System Design — Coinjoss Real-Time Multi-Exchange Market Data

| Item | Details |
| --- | --- |
| Inputs | [REQUIREMENTS.md](REQUIREMENTS.md), [ANALYSIS.md](ANALYSIS.md) |
| Status | Draft for review. Numbers are **proposed targets** or **estimates** unless marked measured. Nothing has been built or measured yet. |
| Date | 2026-12-17 |
| Open decisions | OD-1 … OD-7 in [ANALYSIS.md § Conclusion](ANALYSIS.md#open-decisions). This design uses their recommended defaults. |

## Design Objectives

1. **Truthful freshness.** A quotation is shown as `current` only when Coinjoss has continuous, live evidence from its exchange. This invariant matters more than raw speed (NFR-02).
2. **Fast enough to follow the market.** Changes reach customers at p95 ≤ 1 s after Coinjoss receives them (proposed).
3. **Failure isolation.** One exchange, one ingest replica, or one slow customer cannot degrade the others.
4. **Cost that scales with customers, not trades.** Upstream trade bursts are absorbed. Customers receive conflated updates at a bounded cadence.
5. **Small, operable footprint.** Few moving parts, stateless where possible, all state rebuildable from the exchanges in seconds.

### Requirement traceability

| Requirement | Design response | Verified by |
| --- | --- | --- |
| FR-01 aggregation (9 markets, config-driven) | Exchange adapters + market config ([Domain Model](#market-identifiers)) | Contract canary, AC-01 |
| FR-02 unified quotation fields | Quote object ([API Design](#quote-object-shared-by-rest-and-stream)) | AC-01 |
| FR-03 live updates + snapshot on subscribe | Stream gateway, conflated deltas, `snapshot` message | AC-01, AC-02, AC-07 |
| FR-04 currency normalisation | Reference rate and conversion ([Domain Model](#reference-rate-and-conversion-fr-04)) | AC-03a/b |
| FR-05 comparison | `comparison` block over `current` members only | AC-03a |
| FR-06 freshness statuses | Status state machine, sync-key TTLs, store `TIME` | AC-04, AC-09, property tests |
| FR-07 exchange availability and isolation | Per-exchange status, independent adapters, active-active ingest | AC-04 |
| FR-08 recovery | Continuity checks, offset recover, REST reconcile, make-before-break | AC-05, AC-05b, AC-06 |
| FR-09 operational visibility | Metrics, ops API, status-events export ([Observability](#observability)) | AC-08 |

## Proposed Solution

Three responsibilities, deployed as two services plus one managed data store:

1. **Ingest service** (2 replicas, active-active). Contains one **exchange adapter** per exchange. Each adapter holds the WebSocket connections, keepalive, gap detection, REST reconciliation, and normalisation into a canonical `Quote`. Both replicas ingest everything independently, so losing one replica does not lose any feed.
2. **Market state store** (managed Redis-compatible store). Holds the single authoritative state per market. All writes go through atomic server-side scripts that deduplicate by source version, keep versions monotonic, and compute freshness from **one clock**, the store's own `TIME`. It publishes every state change to an ordered stream.
3. **Stream gateway** (N stateless replicas). Accepts customer WebSocket connections, sends a snapshot on subscribe, then pushes **conflated deltas** (default every 500 ms, only changed markets). It also serves the REST snapshot and the operator API.

Freshness and availability are first-class data, not UI decoration. Every quote, exchange, and reference rate carries a `status` and a `reason`, and status changes are delivered over the same stream as price changes.

## Architecture Overview

### System Context Diagram

```mermaid
flowchart LR
    cust["Customer<br/>(mobile / web app)"]
    ops["Coinjoss operator"]
    subgraph CJ["Coinjoss Market Data Platform"]
        sys["Market data platform"]
    end
    idx["Indodax<br/>WS + REST"]
    bnb["Binance<br/>WS + REST"]
    tko["Tokocrypto<br/>WS + REST"]
    idp["Coinjoss identity<br/>(existing, assumed A-4)"]

    idx -- public trades, tickers --> sys
    bnb -- public trades, tickers --> sys
    tko -- public trades, tickers --> sys
    cust -- subscribe / snapshot --> sys
    sys -- live quotes + status --> cust
    sys -- validate token --> idp
    ops -- dashboards, ops API, alerts --> sys
```

### Container Diagram

```mermaid
flowchart TB
    subgraph edge["Edge"]
        waf["WAF + TLS load balancer<br/>(WebSocket capable)"]
    end
    subgraph app["Application (private subnets)"]
        gw["Stream gateway ×N<br/>Go · stateless<br/>WS stream, REST snapshot, ops API"]
        ing1["Ingest replica A<br/>Go · adapters for 3 exchanges"]
        ing2["Ingest replica B<br/>Go · adapters for 3 exchanges"]
        redis[("Market state store<br/>managed Redis-compatible, primary + replica<br/>hashes · Lua merge · streams")]
    end
    subgraph obs["Observability"]
        tel["Metrics · logs · traces<br/>(OpenTelemetry)"]
    end
    ex["Exchanges<br/>Indodax · Binance · Tokocrypto"]

    waf --> gw
    gw <-->|XREAD market-updates, HGETALL snapshot| redis
    ing1 -->|EVALSHA apply_quote / heartbeat / evaluate| redis
    ing2 -->|EVALSHA ...| redis
    ing1 <-->|WS + REST via NAT egress IP 1| ex
    ing2 <-->|WS + REST via NAT egress IP 2| ex
    gw --> tel
    ing1 --> tel
    ing2 --> tel
```

### Component Diagram

```mermaid
flowchart LR
    subgraph ING["Ingest service"]
        direction TB
        A1["Indodax adapter<br/>Centrifugo protocol, offset recovery,<br/>client ping"]
        A2["Binance adapter<br/>combined streams, trade id + ticker L cross-check,<br/>make-before-break 24 h"]
        A3["Tokocrypto adapter<br/>Binance-compatible, own endpoints/config,<br/>miniTicker cross-check"]
        N["Normaliser<br/>symbol map, decimal parse, validation"]
        R["Reconciler<br/>REST last-trade fetch, rate-limit budget"]
        W["State writer<br/>Lua script client, retries"]
        E["Freshness evaluator tick<br/>1 s, idempotent"]
        A1 & A2 & A3 --> N --> W
        A1 & A2 & A3 --> R --> N
        E --> W
    end
    subgraph GW["Stream gateway"]
        direction TB
        S["Update subscriber<br/>XREAD market-updates"]
        M["In-memory market view<br/>latest version per market"]
        C["Conflation ticker<br/>500 ms, shared frame encoding"]
        H["Connection handler<br/>auth, subscribe, bounded send queue"]
        API["REST: snapshot, markets, exchanges<br/>Ops API: feeds, events"]
        S --> M --> C --> H
        M --> API
    end
    W -->|Redis| S
```

### Sequence Diagram — normal update and customer connect

```mermaid
sequenceDiagram
    autonumber
    participant X as Binance WS
    participant IA as Ingest A
    participant IB as Ingest B
    participant R as State store
    participant G as Gateway
    participant C as Customer

    C->>G: WS connect + token, subscribe(markets=*, convert=IDR)
    G->>R: HGETALL snapshot (or local view if warm)
    G-->>C: snapshot(seq=1, quotes, exchanges, rates)
    X-->>IA: trade s=BTCIDR t=9001 p=1502000000
    X-->>IB: trade {s:BTCIDR, t:9001, ...}
    IA->>R: apply_quote(binance:BTC-IDR, v=9001, ...)
    R-->>IA: applied, XADD market-updates
    IB->>R: apply_quote(binance:BTC-IDR, v=9001, ...)
    R-->>IB: duplicate (v ≤ stored) — no-op
    R-->>G: XREAD → quote changed v=9001
    Note over G: conflation tick (≤500 ms)
    G-->>C: update(seq=2, quotes=[binance:BTC-IDR v9001])
```

### Sequence Diagram — disruption, detection, and recovery (AC-04, AC-05, AC-06)

```mermaid
sequenceDiagram
    autonumber
    participant X as Indodax WS
    participant I as Ingest A and B
    participant R as State store
    participant G as Gateway
    participant C as Customer

    X--xI: messages stop (silent feed)
    Note over I,R: sync keys sync:indodax:*:{A,B} expire after 5 s (no liveness evidence)
    I->>R: evaluate() every 1 s (uses Redis TIME)
    R-->>R: indodax markets: current → stale (reason=feed_silent), XADD
    R-->>G: status change
    G-->>C: update(status stale, last_update_time kept)
    Note over R: 30 s without liveness
    R-->>R: stale → unavailable (reason=feed_silent)
    G-->>C: update(status unavailable)
    I->>X: reconnect (exp. backoff + jitter, cap 15 s)
    X-->>I: subscribe ok (offset), first messages
    I->>X: REST /api/trades/btcidr (reconcile latest)
    I->>R: apply_quote(max version), set sync keys (resynced)
    R-->>R: unavailable → current (reason=recovered), XADD
    G-->>C: update(status current, new timestamps)
```

### Data Flow Diagram

```mermaid
flowchart LR
    raw["Raw exchange messages<br/>(venue formats, seconds/ms time)"]
    norm["Normalised Quote<br/>exchange, base, quote, price_type,<br/>price decimal, source_time, version"]
    merge["Atomic merge<br/>dedupe by version,<br/>monotonic, Redis TIME"]
    state["Market state<br/>quote + status + reason"]
    rate["Reference USDT/IDR<br/>median of current sources"]
    conv["Converted values<br/>for USDT-quoted markets"]
    upd["market-updates stream<br/>(ordered, bounded)"]
    frame["Customer frame<br/>conflated delta, seq"]
    evt["status-events stream<br/>→ log store (90 d)"]

    raw --> norm --> merge --> state
    state --> rate --> conv
    state --> upd
    conv --> upd
    upd --> frame
    merge --> evt
```

Data rules applied along the flow:

- Prices are parsed from exchange strings directly into exact decimals and transmitted as **strings**. They never pass through floating point.
- `source_time` is kept in its original precision (Indodax: seconds). `received_at` uses Coinjoss time (store `TIME`, microseconds).
- Normalisation rejects non-positive prices, unknown symbols, and schema violations. A rejection increments a metric, is logged, and does **not** advance the market's version.
- Converted values are derived. They never overwrite the original quotation.

### Entity Relationship Diagram

```mermaid
erDiagram
    EXCHANGE ||--o{ MARKET : lists
    MARKET ||--o| QUOTE : "has latest"
    EXCHANGE ||--|| FEED_STATUS : "has"
    QUOTE ||--o| CONVERTED_VALUE : "may derive"
    REFERENCE_RATE ||--o{ CONVERTED_VALUE : "used by"
    MARKET ||--o{ STATUS_EVENT : "records"
    EXCHANGE ||--o{ STATUS_EVENT : "records"

    EXCHANGE {
        string id PK "indodax, binance, tokocrypto"
        string name
        bool enabled
    }
    MARKET {
        string id PK "binance:BTC-IDR"
        string exchange_id FK
        string base
        string quote
        string venue_symbol "BTCIDR, btcidr, BTC_IDR"
        bool enabled
    }
    QUOTE {
        string market_id PK
        string price_type "last_trade"
        decimal price
        int64 version "source trade id or sequence"
        timestamp source_time
        timestamp received_at
        string status
        string reason
        timestamp last_trade_at
    }
    FEED_STATUS {
        string exchange_id PK
        string status
        string reason
        timestamp last_message_at
        int connected_replicas
        timestamp status_since
    }
    REFERENCE_RATE {
        string id PK "USDT-IDR"
        decimal value
        string method "median"
        json inputs "market ids and prices"
        timestamp computed_at
        string status
    }
    CONVERTED_VALUE {
        string market_id PK
        string currency "IDR"
        decimal value
        string rate_id FK
        timestamp rate_time
        string status
    }
    STATUS_EVENT {
        string id PK "stream id"
        string scope "market, exchange, rate"
        string scope_id
        string from_status
        string to_status
        string reason
        timestamp at
    }
```

## Domain Model

### Market identifiers

Canonical id: `<exchange>:<BASE>-<QUOTE>`, for example `binance:BTC-IDR`. The adapter maps it to the venue symbol through configuration:

| Canonical | Indodax | Binance | Tokocrypto |
| --- | --- | --- | --- |
| `*:BTC-IDR` | `btcidr` | `BTCIDR` / `btcidr@…` | `BTC_IDR` / `btcidr@…` |
| `*:BTC-USDT` | `btcusdt` | `BTCUSDT` | `BTC_USDT` |
| `*:USDT-IDR` | `usdtidr` | `USDTIDR` | `USDT_IDR` |

### Quote status state machine (FR-06, FR-08)

Customer-facing status has exactly three values. The `reason` field carries the detail.

```mermaid
stateDiagram-v2
    [*] --> unavailable: startup (reason=initializing)
    unavailable --> current: synced (first confirmed quote + liveness)
    current --> stale: no liveness evidence > 5 s (feed_silent)<br/>or gap detected (gap_detected)<br/>or disconnected with no synced replica (disconnected)
    stale --> current: resync complete (recovered)
    stale --> unavailable: no liveness > 30 s total<br/>or market halted / delisted (market_halted)
    unavailable --> current: resync complete (recovered)
    current --> unavailable: market halted / disabled by config
```

Definitions (proposed thresholds, configurable per exchange after experiment E-1):

- **Liveness evidence** (per exchange, per replica): any data message, a venue ticker tick (Binance `@ticker` 1 s, Tokocrypto `@miniTicker` 1 s), or for Indodax a successful client ping round-trip plus a channel message or summary tick (cadence to verify). Evidence refreshes `sync:<market>:<replica>` with a **5 s TTL**, but only while that replica's view of the market is **synced** (no unresolved gap).
- **Synced**: the adapter has a continuous sequence since its last reconciliation. Its latest applied version is ≥ the version from the latest REST reconciliation.
- **Market status** = `current` if any replica's sync key exists. Otherwise `stale`, until 30 s have passed since the last liveness evidence (`last_synced_at`), then `unavailable`. Silence therefore shows as stale within about 6.5 s and as unavailable at 30 s, matching AC-04.
- **Exchange status** = the worst of its markets' statuses, with reason. `connected_replicas` is reported to operators separately.
- **Last trade age** is *not* a status input. A quiet market stays `current` while its feed is live (AC-09).

### Continuity and gap detection per exchange

| Exchange | Primary stream | Continuity check | Gap/resync action |
| --- | --- | --- | --- |
| Binance | `<sym>@trade` + `<sym>@ticker` on one combined connection | Ticker `L` (last trade id) each second must be ≤ last applied trade id within 2 s. Trade-id contiguity `t == last+1` is an extra check if E-1 confirms ids are contiguous per symbol. | Drop the sync key for this replica. REST `GET /api/v3/trades?symbol=…&limit=1`, apply, then resume. |
| Tokocrypto | `<sym>@trade` + `<sym>@miniTicker` | `miniTicker.c` (close = last price) must equal the last applied price within 2 s. miniTicker has no trade id. | REST `GET https://www.tokocrypto.site/api/v3/trades?symbol=…&limit=1`, apply |
| Indodax | `market:trade-activity-<pair>` + `market:summary-24h` | Per-channel `offset` must increase by exactly 1. The trade row sequence number must increase. | Resubscribe with `recover:true, offset:<last>`. If recovery fails or the offset is too old, REST `GET /api/trades/<pair>`, then apply the max. |
| All | — | Periodic reconciliation every 30 s per market compares the REST latest trade with state | A mismatch older than 2 s is treated as a gap. Metric `reconcile_mismatch_total`. |

Forced and scheduled disconnects:

- **Binance/Tokocrypto 24 h lifetime and `serverShutdown`:** make-before-break. At about 23 h 50 m, or when `serverShutdown` arrives, open a new connection and subscribe. Switch once every stream has delivered a message, then close the old one. The overlap is deduplicated by version, so quotes stay `current` (AC-05b).
- **Indodax rebalancing:** reconnect if the close reason's `reconnect` flag allows it, then recover by offset.
- Because the other replica is still synced, a single replica's reconnect does **not** make anything stale. Customers see staleness only when *both* replicas lose liveness, which normally means the exchange itself is affected.

### Reference rate and conversion (FR-04)

- `USDT-IDR` reference = **median** of `price` over USDT/IDR markets whose status is `current` (with 2 sources, the mean of the two).
- Rate status: `current` with ≥ 2 sources; `current` with reason `single_source` with 1 source; `unavailable` with 0 sources. Customers can always see the rate's inputs.
- `CONVERTED_VALUE.status` = worst(quote status, rate status). If the rate is unavailable, the converted value is `unavailable` and the original USDT price is still shown (AC-03b).
- The BTC/IDR comparison uses **native IDR quotes** from all three exchanges and needs no conversion (ANALYSIS finding).

### Comparison (FR-05)

The gateway does not compute "best price" for customers on the server. It provides groups (`asset`, `price_type`, `currency`) and the status of each member. The API includes a helper `comparison` block per group with `min`, `max`, and `spread` computed **only over `current` members**, plus a `members_excluded` list with reasons, so clients never claim that a stale price is the best.

## API Design

Versioned public API under `/v1`; operator API under `/ops/v1` on an internal listener. `<api-host>` is a placeholder.

### Quote object (shared by REST and stream)

```json
{
  "market": "binance:BTC-IDR",
  "exchange": "binance",
  "base": "BTC",
  "quote": "IDR",
  "price_type": "last_trade",
  "price": "1502000000",
  "version": 902341177,
  "source_time": "2026-12-17T03:00:05.123Z",
  "received_at": "2026-12-17T03:00:05.201Z",
  "last_trade_at": "2026-12-17T03:00:05.123Z",
  "status": "current",
  "reason": null,
  "converted": null
}
```

USDT-quoted example with conversion:

```json
{
  "market": "binance:BTC-USDT",
  "price": "92450.10",
  "quote": "USDT",
  "status": "current",
  "converted": {
    "currency": "IDR",
    "value": "1501890874",
    "rate": { "id": "USDT-IDR", "value": "16245", "method": "median",
              "inputs": ["indodax:USDT-IDR", "binance:USDT-IDR", "tokocrypto:USDT-IDR"],
              "computed_at": "2026-12-17T03:00:05.150Z", "status": "current", "reason": null },
    "status": "current"
  }
}
```

The figures are illustrative only. Converted values are rounded to the target currency's tick (IDR: 1), with half-even rounding, documented in the contract.

### WebSocket stream `wss://<api-host>/v1/stream`

| Direction | Message | Purpose |
| --- | --- | --- |
| C→S | `{"op":"subscribe","markets":["*"],"convert":"IDR"}` | Subscribe to all or listed markets. Replaces the previous subscription. |
| C→S | `{"op":"resync"}` | Ask for a fresh snapshot (client detected a `seq` gap) |
| S→C | `{"type":"snapshot","seq":1,"server_time":…,"quotes":[…],"exchanges":[…],"rates":[…]}` | Full state after subscribe or resync (AC-01) |
| S→C | `{"type":"update","seq":n,"quotes":[…changed],"exchanges":[…changed],"rates":[…changed]}` | Conflated delta, at most one per 500 ms per connection |
| S→C | `{"type":"heartbeat","seq":n,"server_time":…}` | Sent when there has been no update for 5 s |
| S→C | `{"type":"reconnect","reason":"deploy","retry_after_ms":…}` | Graceful drain with jittered reconnect |
| S→C | `{"type":"error","code":"…","message":"…"}` | Subscription limit, bad request, auth expiry |

Client contract rules (to publish to client teams):

1. `seq` increases by exactly 1 per frame on a connection. On a jump, send `resync`.
2. Within a market, `version` never decreases. Ignore any older version.
3. **Client-side freshness:** if no frame arrives for 10 s, mark every quote `stale` locally and reconnect. This protects the customer when *their own* connection dies silently, which the server cannot report.
4. Reconnect with exponential backoff (0.5 s → 30 s cap) and full jitter. Each reconnect starts with a snapshot.
5. Pause the subscription when the app is backgrounded (cost lever R-6).

### REST

| Method and path | Response | Caching |
| --- | --- | --- |
| `GET /v1/snapshot?markets=*&convert=IDR` | Same body as the stream snapshot | `Cache-Control: max-age=1` (CDN-friendly) |
| `GET /v1/markets` | Enabled markets and venue metadata | 60 s |
| `GET /v1/exchanges` | Exchange status objects | 1 s |
| `GET /ops/v1/feeds` | Per exchange and replica: connection state, last message age, gaps, resyncs, rate-limit state, egress IP | none; internal + SSO |
| `GET /ops/v1/events?scope=exchange&id=indodax&since=…` | Status transition history with reasons | none; internal |

Errors use `application/problem+json`. Breaking changes require `/v2`. Additive fields are allowed in `/v1`, and clients must ignore unknown fields.

## Database Design

No relational database is needed. Release 1 has no durable business records: quotes are ephemeral and rebuildable from exchanges, and history analytics are out of scope (C-1). The state store is a managed Redis-compatible service (primary + replica, Multi-AZ).

| Key / structure | Type | Content | Writer | TTL / bound |
| --- | --- | --- | --- | --- |
| `q:<market>` | Hash | Quote fields + `status`, `reason`, `status_since`, `last_synced_at` | Lua `apply_quote`, `evaluate` | none |
| `sync:<market>:<replica>` | String | `1` | Lua `heartbeat` (only while synced) | **5 s** (the liveness window) |
| `x:<exchange>` | Hash | Feed status, `last_message_at`, `connected_replicas` | Lua `heartbeat`, `evaluate` | none |
| `rate:USDT-IDR` | Hash | value, method, inputs, computed_at, status | Lua `evaluate` | none |
| `market-updates` | Stream | Changed entity ids + versions (gateway reads the hashes) | Lua scripts | `MAXLEN ~ 10000` |
| `status-events` | Stream | from, to, reason, at, scope | Lua scripts | `MAXLEN ~ 100000`; exported to log store |
| `cfg:version` | String | Config version in use | Deploy | none |

Script semantics (atomic, single-threaded in the store):

- `apply_quote(market, version, price, source_time, replica)`: if `version > q.version`, write it, set `received_at = TIME`, and `XADD market-updates`. Otherwise do nothing. The result is idempotent across replicas and retries.
- `heartbeat(market, replica, synced)`: if synced, `SET sync:<market>:<replica> 1 PX 5000`. Always update `x:<exchange>.last_message_at = TIME`.
- `evaluate()` (called each second by every ingest replica, so duplicate calls are harmless): for each market, derive status from the existence of sync keys and `TIME`. Write the transition, then `XADD market-updates` and `status-events` only on change. Recompute the reference rate and converted statuses.

Using the store's `TIME` as the only clock for freshness removes node clock skew from freshness decisions (R-10).

## Quality Attributes and Measurable Targets

Targets are copied from ANALYSIS (proposed). This table records how the design meets each one.

| Requirement or outcome | Metric and unit | Baseline or assumption | Target or budget | Workload or time window | Measurement method | Evidence status |
| --- | --- | --- | --- | --- | --- | --- |
| AC-02 update latency | receive → frame sent (s) | Budget: merge ≤ 5 ms + stream read ≤ 10 ms + conflation ≤ 500 ms + send ≤ 50 ms | p95 ≤ 1.0 s, p99 ≤ 2.0 s | 10k conns, 5 min | Gateway histogram `update_delivery_seconds` | Estimate; planned E-2 |
| End-to-end latency | source_time → frame sent (s) | Upstream network roughly 0.02–0.1 s (to verify) | p95 ≤ 2.0 s | 1 h | Histogram per exchange | Proposed; planned E-1 |
| NFR-02 | `current` quotes with no sync key | Enforced by construction (status derived from sync keys) | 0 | continuous | Audit metric `freshness_violation_total` | Proposed; property test |
| AC-04 detection | last evidence → customer sees `stale` (s) | 5 s TTL + ≤ 1 s evaluate + ≤ 0.5 s conflation | ≤ 10 s | per incident | Fault injection | Estimate (≈ 6.5 s worst case) |
| AC-06 recovery | exchange healthy → `current` (s) | backoff cap 15 s + REST ≤ 2 s + first message | p95 ≤ 30 s | per incident | Fault injection, incident timeline | Estimate |
| AC-07 capacity | connections at p95 ≤ 1 s | A-3 | 10k sustained, 20k test | 1 h soak | Load test E-2 | Proposed; planned |
| Gateway efficiency | connections per vCPU at target | Go, shared frame encoding | ≥ 5k conns/vCPU (to verify) | E-2 | Load test | Estimate |
| Cost | USD per connected-customer-hour | See Cost Estimation | Track; finance sets budget | monthly | Bill ÷ connection-hours | Estimate |
| NFR-10 | 418 bans | Backoff + budgets | 0 / month | monthly | Adapter metrics | Proposed |

## Technology Selection

Capabilities required by the design: many long-lived WebSocket connections with low memory per connection; precise timers; exact decimals; an atomic compare-and-set store with a single clock and an ordered change stream; and managed operation by a small team.

| Capability | Recommended | Alternatives considered | Why / main tradeoff |
| --- | --- | --- | --- |
| Service language (ingest + gateway) | **Go** | Node.js/TypeScript; Rust | Go's goroutine-per-connection model handles tens of thousands of WebSockets per node with predictable memory, compiles to a single static binary, and is widely hired. Node.js is viable (I/O-bound) but its single-threaded JSON encoding at fan-out needs more replicas. Rust gives the best efficiency but has higher delivery cost for this workload size. **Revisit if the team is TypeScript-only** (A-6): the architecture is unchanged. |
| Decimal arithmetic | `shopspring/decimal` (Go) or equivalent | float64 (rejected) | Exactness for IDR values above 10⁹ and USDT conversions |
| State + ordering + liveness TTLs | **Managed Redis-compatible store** (for example, ElastiCache for Valkey/Redis) | NATS JetStream; Kafka; in-process state with leader election | One component gives atomic Lua merges, TTL-based liveness, `TIME`, hashes for snapshot, and streams for ordered fan-in. Kafka adds durability and operations that a 9-market, ephemeral workload does not need. NATS is a good fan-out bus but would still need a state/CAS store. Tradeoff: the store is a critical dependency (mitigated by Multi-AZ failover and fast rebuild). |
| Customer transport | **WebSocket** | Server-Sent Events (SSE); long polling | Bidirectional subscribe/resync control in-band; ubiquitous in mobile and crypto clients. SSE is simpler for one-way push with built-in resume, but subscription changes need side requests and mobile SDK support varies. Long polling rejected (cost, latency). |
| Wire format | **JSON**, decimal strings | Protobuf/MessagePack | Debuggable and browser-native. Frame size is controlled by deltas and compression. Revisit if E-2 shows egress dominates cost beyond budget. |
| Compute platform (reference AWS, A-5) | **Containers on a managed orchestrator** (for example, ECS on Fargate) behind an ALB with WAF | EKS; VMs | Lowest operational burden for 2 services. EKS is justified only if Coinjoss already runs Kubernetes. |
| Telemetry | **OpenTelemetry** SDK → managed metrics/logs backend | Vendor-specific agents | Backend-neutral; the team picks Prometheus/Grafana or CloudWatch |
| Exchange client libraries | Own thin adapters (`gorilla/websocket` or `coder/websocket`) | CCXT | Freshness and gap semantics must be explicit and owned (ANALYSIS § Existing Solutions) |

## Alternative Approaches

| Alternative | Description | Why not chosen |
| --- | --- | --- |
| REST polling backend | Poll exchanges every 1–2 s; push changes | Freshness limited by the poll interval; Indodax 180 req/min caps the rate; higher ban risk; no continuity evidence |
| Single ingest instance | One process per exchange, restart on failure | Each restart or 24 h reconnect becomes a visible stale period; fails the AC-05b design goal |
| Leader-elected ingest (active-passive) | One replica ingests; the other takes over on lease loss | Failover time adds to detection; lease logic is more complex than idempotent active-active merges |
| Kafka-based pipeline | Ingest → Kafka → stream processor → gateways | Durable log and replay are not required (no history in scope); more cost and operations |
| Per-client unconflated push | Forward every trade to every client | Egress and CPU scale with trade bursts × clients; slow clients cause backpressure; no benefit to humans viewing prices |
| Server-computed "best exchange" | Server tells clients which is cheapest | Hides status nuance; kept as a helper `comparison` block computed only over `current` members |

## Architecture Decisions and Tradeoffs

| ID | Decision | Status | Rationale | Tradeoff / revisit when |
| --- | --- | --- | --- | --- |
| D-1 | Latest traded price is the release 1 price definition | Proposed (OD-1) | Only definition with uniform sequencing on all three exchanges | Revisit if traders need bid/ask; needs depth-based adapters for Tokocrypto/Indodax |
| D-2 | Freshness comes from feed liveness + continuity, not trade age | Proposed | Avoids false stale on quiet markets; enforces the NFR-02 invariant | Thresholds need E-1 data, especially Indodax |
| D-3 | Active-active ingest with version-based idempotent merge | Proposed | Hides single-replica reconnects from customers; no leader election | Doubles upstream connections (well within limits) |
| D-4 | The state store's `TIME` is the only freshness clock | Proposed | Removes clock skew between nodes | Couples freshness to store availability (store down means platform down anyway) |
| D-5 | Conflated delta push, default 500 ms | Proposed | Bounds egress and CPU; latency budget fits p95 ≤ 1 s | 250 ms if product wants a snappier feel; roughly doubles egress |
| D-6 | Reference USDT/IDR = median of current exchange rates | Proposed (OD-2) | Consistent single yardstick; no external vendor; robust to one outlier | Not an official FX rate; must be labelled as such |
| D-7 | No relational DB in release 1; status history exported to the log store | Proposed | Nothing durable to own; fewer components | Add a DB when history analytics enters scope |

## Security Design

The data is public, but customer trust, availability, and Coinjoss's exchange IP reputation are the protected assets.

| Threat | Asset | Control |
| --- | --- | --- |
| Connection flooding, slow-loris, oversized frames | Gateway availability | WAF rate rules per IP; per-user and per-IP connection caps (for example, 5 per user); max inbound frame 4 KB; max subscriptions 50; idle and auth timeouts |
| Slow consumer memory exhaustion | Gateway memory | Bounded send queue per connection (for example, 3 frames); on overflow the client receives a merged delta at the next tick; persistent overflow → close with code 4008 and the client resyncs |
| Unauthorised use or scraping | Cost, licensing (OD-5) | Short-lived customer tokens validated at connect (A-4); token expiry closes the stream with `auth_expired`; anonymous: snapshot only, CDN-cached |
| Spoofed or poisoned exchange data | Integrity, trust | TLS to exchanges with certificate validation; schema validation; reject non-positive or unparsable prices. A deviation of more than X % from the cross-exchange median raises an **operator alert only**, without suppressing the price, because real dislocations are what traders want to see. |
| Exchange IP ban (418) | Feed availability | Per-exchange connect and REST budgets well under documented limits; honour `Retry-After`; static NAT egress IPs per replica, recorded in the ops API |
| Operator API exposure | Internal data | Separate internal listener; SSO; never routed through the public load balancer |
| Secrets | — | No exchange trading keys exist. The Indodax public WS token is a published static value, kept in config (not hard-coded) so it can rotate. |
| Supply chain | Build integrity | Pinned dependencies, SBOM, image scanning, minimal/distroless images, non-root containers |
| Transport | Confidentiality | TLS 1.2+ at edge; in-VPC TLS to the store where supported |

## Scalability and Performance

### Fan-out sizing (estimates; to verify in E-2)

Let `N` = connected clients, `f` = frames per second per client (≤ 2 at 500 ms), `s` = average frame bytes on the wire.

- Frame content: about 160 B per changed quote (compact JSON). Assume about 3 of 9 markets change per tick in busy periods, giving about 520 B uncompressed, or about 250 B with permessage-deflate (to verify).
- Planning number: **0.5 KB/s per connected client** (deltas plus heartbeats, compressed, busy period).
- Design point, `N = 10,000` peak: about 5 MB/s ≈ 40 Mbit/s egress, about 20k frames/s.
- **Shared frame encoding:** at each tick the gateway encodes the delta once per distinct `(subscription set, convert)`. In practice almost all clients subscribe to `*`, so one encoding (and, with no-context-takeover compression, one compression) is written to all caught-up connections. CPU then scales with connections × syscalls, not with JSON encoding.
- Memory: about 30–60 KB per connection (buffers, goroutines), roughly 0.6 GB per 10k connections.
- Gateway replicas: 3 × (2 vCPU, 4 GB) for the 10k design point with N+1 spare. Scale out on connections per replica (target ≤ 5k) and CPU. Connection-count-based autoscaling with WebSocket-aware draining.

### Ingest and store

- Upstream: at most a few hundred messages per second at bursts (busiest Binance market), × 2 replicas, each causing one Lua call. That is far below a single store node's capacity.
- `market-updates` writes are bounded by trade rate. Gateways read the stream once per replica, not per client.

### Bottleneck order (expected)

1. Network egress (cost before capacity).
2. Gateway file descriptors and memory.
3. Store failover pause (seconds, rare).

The design reaches about 10× the design point by adding gateway replicas, because store reads are per gateway, not per client.

## Reliability and Fault Tolerance

| Failure | Detection | Behaviour | Customer-visible effect |
| --- | --- | --- | --- |
| One exchange stops sending | Sync keys expire (5 s) | That exchange's markets go stale, then unavailable; others unaffected | Only that exchange is marked; last price and time kept |
| One ingest replica loses an exchange connection or restarts | Its sync keys expire | Other replica keeps markets current; reconnect with backoff | None |
| Scheduled 24 h disconnect | `serverShutdown` / timer | Make-before-break | None |
| Gap or offset jump | Adapter continuity check | That replica drops its sync key, reconciles via REST/recover | None if the other replica is synced; otherwise stale for seconds |
| Exchange REST rate-limited (429) | HTTP status | Back off; continue on WS; reconciliation paused | None unless a gap needs REST |
| IP ban (418) on one egress IP | HTTP status, alert | That replica's adapter for the exchange goes into cooldown; other replica (different IP) continues | None unless both are banned |
| Both replicas down | Sync keys expire for all markets | All markets stale → unavailable | Clear degraded state; gateway still serves last known values |
| State store primary failover | Client errors | Managed failover (typically tens of seconds, to verify). Ingest re-applies the latest quotes via REST reconcile. Gateways re-read the snapshot and send `snapshot` to clients. | Short update pause; statuses may show stale briefly |
| Gateway replica crash | LB health check | Clients reconnect to other replicas and resnapshot | Reconnect blip (≤ a few seconds) |
| Client network drops silently | Client-side 10 s heartbeat rule | Client marks all stale locally and reconnects | Honest stale display |
| Exchange delists a pair | `exchangeInfo`/symbols poll (hourly) | Market → unavailable (`market_halted`); config change disables it | Clearly marked |

Retry policy: exponential backoff with full jitter (base 0.5 s, cap 15 s for WS, 60 s for REST). There is a per-exchange connect budget (for example, ≤ 10 attempts per 5 min per IP, far below Binance's 300), and a circuit breaker opens to `cooldown` after repeated failures.

## Observability

### Key metrics (labels: exchange, market, replica)

| Metric | Answers |
| --- | --- |
| `feed_connected` (gauge) | Is each replica connected to each exchange? |
| `feed_last_message_age_seconds` (gauge) | How fresh is the raw feed? |
| `market_status` (gauge per status) and `status_transitions_total{to,reason}` | What do customers see, and why? |
| `gap_detected_total`, `resync_total`, `resync_duration_seconds` | How often are updates missed, and how long does recovery take? |
| `reconcile_mismatch_total` | Is the WS view silently diverging from REST? |
| `exchange_http_status_total{code}` (429/418/403) | Are we near or over the rate limits? |
| `ingest_apply_seconds`, `update_delivery_seconds` (histograms) | Latency budget per stage |
| `ws_connections`, `ws_send_queue_overflow_total`, `ws_evictions_total` | Capacity and slow consumers |
| `bytes_sent_total`, `frames_sent_total` | Egress cost drivers |
| `freshness_violation_total` | Invariant audit (must stay 0) |
| Synthetic probe `probe_e2e_latency_seconds` | Customer view from outside, per market |

### SLOs and alerts (proposed)

| SLO / alert | Condition | Severity |
| --- | --- | --- |
| Market availability | Per market `current` time ≥ 99.5 %/month; burn-rate alert at 2 % in 1 h | Page if Coinjoss-caused; ticket if exchange-caused |
| Exchange unavailable | Any exchange `unavailable` > 2 min | Page (operator confirms whether it is exchange-side) |
| Update latency | p95 > 1 s for 10 min | Page |
| Single replica disconnected | > 5 min | Ticket |
| Rate-limit danger | Any 418, or 429 > 5/min | Page (418), ticket (429) |
| Freshness invariant | `freshness_violation_total` > 0 | Page (correctness bug) |

### Operator experience (AC-08)

- **Dashboard:** a 3 × 3 status grid (exchange × pair), last message age, replicas connected, gaps/resyncs timeline, latency histograms, connections, egress.
- **`/ops/v1/feeds` and `/ops/v1/events`:** answer "which exchange, since when, how stale, which reason, recovered at" without host access.
- **Status-events** are exported to the log store with 90-day retention for incident reviews.
- **Structured logs** carry `exchange`, `market`, `replica`, `conn_id`, and `version`. Traces cover the reconcile and resync paths.

## DevOps and Deployment Architecture

Reference deployment on AWS (A-5, to confirm):

- Region: Asia Pacific (Jakarta) `ap-southeast-3`, 2 Availability Zones (AZs).
- Edge: AWS WAF → Application Load Balancer (WebSocket, idle timeout ≥ 60 s; server heartbeat every 5 s keeps connections alive).
- Compute: ECS on Fargate. Gateway service (3+ tasks across AZs, autoscaling on connections/CPU). Ingest service (exactly 2 tasks, one per AZ).
- Egress: one NAT gateway per AZ, giving **two distinct static egress IPs**, one per ingest replica (independent rate-limit budgets, R-3).
- State: ElastiCache (Valkey/Redis) primary + replica, Multi-AZ automatic failover, encryption in transit and at rest.
- Telemetry: OpenTelemetry collector sidecar → metrics/logs backend; synthetic probes from outside the VPC.
- Infrastructure as Code: Terraform or AWS CDK (team choice; one tool for all environments).
- Environments: `dev` (single ingest, simulator-fed), `staging` (live exchanges, full topology, smaller), `prod`.

## CI/CD, Configuration, and Release Strategy

Pipeline per commit:

1. Lint, unit tests, race detector, property tests (status machine invariants).
2. Integration tests against the **exchange simulator** with fault scenarios (see Testing Strategy).
3. Build reproducible images (pinned base, SBOM, vulnerability scan; fail on critical).
4. Deploy to staging, then run **live contract canary** (connect to each real exchange read-only, verify schemas and that all 9 markets become `current` within 60 s).
5. Manual promotion to production, or automatic after a 24 h staging soak on main for release candidates.

Configuration:

- Versioned file per environment: exchanges, endpoints, symbol maps, enabled markets, thresholds (`liveness_ttl`, `unavailable_after`, `conflation_interval`), rate budgets, Indodax token.
- Thresholds and market enablement reload without restart. Every change is logged as a `config_changed` status event.

Release:

- **Ingest:** roll one replica at a time and wait until its markets are synced (readiness = all markets synced) before rolling the next. Customers see no stale.
- **Gateway:** rolling with graceful drain. A draining task stops accepting, sends `reconnect` with jitter (spread over 60 s), then exits. Surge capacity covers reconnects.
- **Rollback:** redeploy the previous image tag. Config rollback is the previous version. No data migrations exist.
- **Change safety metrics:** deployment frequency, failed-change rate, and time to restore, tracked per service.

## Backup, Recovery, and Operational Ownership

- **Data:** quotes and statuses are ephemeral and rebuilt from exchanges in seconds, so the recovery point objective is not applicable. Status-event history is retained in the log store (90 days). Configuration lives in git.
- **Recovery objectives (proposed):** platform RTO ≤ 15 min for full-region service loss within the region's AZs. Single-region by design (A-5). A cross-region standby is deferred until a business availability target requires it.
- **Runbooks (to write in phase 3):** exchange outage (confirm exchange-side via its status page, communicate), IP ban (rotate or wait, check budgets), store failover, gateway overload (scale out, raise conflation interval), bad config rollback, schema change at an exchange.
- **Ownership:** the market-data team owns both services and on-call. Product owns status messaging to customers during exchange incidents. Legal owns OD-5.

## Testing Strategy

### Test levels

| Level | Scope | Key cases |
| --- | --- | --- |
| Unit | Adapters' parsers, normaliser, decimal and rounding, median rate | Venue schemas, second vs ms time, malformed messages, rounding half-even |
| Property | Status machine, Lua merge | Random interleavings of quotes, heartbeats, replica loss, and clock advance: never `current` without a sync key; versions monotonic; idempotent replays |
| Integration (simulator) | Ingest + store + gateway with an **exchange simulator** that replays recorded feeds (from E-1) and injects faults | See fault matrix below |
| Contract canary | Live exchanges, read-only | Schemas unchanged; 9 markets current within 60 s; symbol list still contains configured pairs |
| Load | Gateway with 10k/20k synthetic clients | p95 latency, memory, CPU, egress per client, slow-consumer eviction |
| Soak | Staging ≥ 48 h on live feeds | Crosses 24 h forced disconnects with zero stale periods (AC-05b) |
| Chaos | Staging | Kill ingest replica, kill gateway task, store failover, block one exchange's egress |

### Acceptance traceability

| AC | Test | Pass condition |
| --- | --- | --- |
| AC-01 | Integration: connect, subscribe `*` | Snapshot ≤ 2 s with all fields for every enabled market |
| AC-02 | Integration + load: simulator emits trade | Client receives version within p95 ≤ 1 s |
| AC-03a/b | Integration: toggle USDT/IDR sources current/stale | Converted values, rate inputs, and statuses as specified; `single_source` flagged |
| AC-04 | Fault: silence Indodax | Stale ≤ 10 s, unavailable at 30 s; other exchanges' latency unchanged (compare histograms) |
| AC-05 | Fault: offset gap, trade-id gap, ticker `L` ahead, disconnect | Stale with correct reason until resync; then current |
| AC-05b | Fault: `serverShutdown` and 24 h lifetime (time-compressed) | No status change |
| AC-06 | Fault: restore feed | Current ≤ 30 s with new timestamps |
| AC-07 | Load: 10k sustained, 20k stress, 5 % slow clients | p95 ≤ 1 s for healthy clients; no version regression; slow clients evicted, not blocking others |
| AC-08 | Game day | Operator answers the 4 questions from dashboard and ops API within 5 min |
| AC-09 | Simulator: no trades for 10 min, ticker continues | Stays current; `last_trade_at` unchanged |

## Cost Estimation

These are **order-of-magnitude estimates, not quotes**. Verify with the cloud provider's pricing calculator for the chosen region before budgeting.

| Item | Sizing (10k peak, 30 % average concurrency) | Estimate basis |
| --- | --- | --- |
| Gateway compute | 3 × (2 vCPU, 4 GB) always on, autoscale at peak | Small fixed cost |
| Ingest compute | 2 × (0.5 vCPU, 1 GB) | Small fixed cost |
| State store | 2 small nodes, Multi-AZ | Small fixed cost |
| Load balancer + WAF + NAT ×2 | Hourly + data processing | Small fixed + per-GB |
| Telemetry | Metrics cardinality ≈ 9 markets × 3 replicas × ~20 series; logs mostly status events | Small |
| **Customer egress** | 3,000 average connections × 0.5 KB/s × 2.63 M s/month ≈ **3.9 TB/month** | **Dominant variable cost**; at an assumed USD 0.09–0.15/GB ≈ USD 350–600/month |

Cost per connected-customer-hour = monthly total ÷ connection-hours (here about 2.2 M). With fixed costs in the low hundreds of USD per month (assumption), this is on the order of **USD 0.0004–0.0008 per connected hour**, dominated by egress.

Cost levers, in order of impact: conflation interval (500 ms → 1 s roughly halves egress), pausing backgrounded apps, subscription filtering, compression, and binary encoding (only if E-2 justifies it).

## Implementation Plan

Effort estimates assume 2 backend engineers plus shared DevOps support. Team size is unknown (A-6), so these are estimates.

| Phase | Scope | Exit criteria | Estimate |
| --- | --- | --- | --- |
| 0. Feed experiment E-1 | Record 48 h of all 9 markets from Jakarta (both feeds and REST). Measure message rates, longest no-trade gaps, Indodax summary cadence and offset/recover boundary, Binance trade-id contiguity, network RTT, forced-disconnect frequency, and Indodax `tid` vs WS sequence relationship. | Experiment record with thresholds proposed for OD-4; recorded feeds for the simulator | 1 week |
| 1. Ingest + state | 3 adapters, normaliser, Lua scripts, evaluator, reconciliation, exchange simulator, property tests | AC-04/05/05b/06/09 pass in simulator; staging current for all 9 markets for 48 h | 2–3 weeks |
| 2. Gateway + API | WS protocol, conflation, shared encoding, REST snapshot, auth, limits, client contract doc | AC-01/02/03 pass; contract published to client teams | 2 weeks |
| 3. Operations | Dashboards, alerts, ops API, status-event export, runbooks, IaC for prod | AC-08 game day passes | 1 week |
| 4. Hardening + launch | Load test E-2 (capacity + compression), chaos tests, 48 h soak, cost check, legal clearance OD-5 | AC-07 passes at 20k; targets agreed (OD-4); go/no-go | 1–2 weeks |

### Experiment records (planned, not executed)

**E-1 Feed characterisation**

- *Question:* Are the proposed liveness (5 s) and unavailable (30 s) thresholds right per exchange, and what continuity signals hold in practice?
- *Method:* 48 h recording in the target region, raw messages with local receive timestamps; offline replay analysis.
- *Metrics:* message rate per market (p50/p99/max), no-trade gap distribution, heartbeat/summary cadence, gap and disconnect counts, RTT.
- *Pass:* thresholds chosen so that a healthy feed has a false-stale probability below 0.1 % of minutes per market, and detection stays ≤ 10 s.

**E-2 Gateway capacity and egress**

- *Question:* Can 3 gateway replicas hold 20k connections at p95 ≤ 1 s, and what are actual bytes per client-second with and without compression?
- *Method:* Load generator replaying E-1 recordings through the simulator; 10k and 20k clients; 5 % artificially slow; 1 h soak each.
- *Metrics:* delivery latency p95/p99, CPU, memory, bytes per client-second, evictions.
- *Pass:* AC-07 met with ≥ 30 % CPU headroom; measured bytes per client-second replace the 0.5 KB/s planning number in the cost model.

### Decisions needed to start

Phase 0 can start immediately: it is read-only against public APIs. Phase 1 needs OD-1, OD-2, and OD-7 confirmed (or accepted as the defaults above). Public launch needs OD-5 (legal) and OD-4 (agreed targets).
