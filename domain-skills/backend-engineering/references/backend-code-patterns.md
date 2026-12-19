# Business-driven backend code patterns

Use this guide for implementation, extension, structural review, or a repair involving backend boundaries. It combines Clean Code, Clean Architecture, domain vocabulary, and established design patterns. Patterns are tools to meet requirements, not mandatory directory names or language features. This is a language-, framework-, runtime- and vendor-neutral guide for APIs, background workers, integration services, batch jobs, serverless functions and other backend systems.

The [engineering foundations and source map](engineering-foundations.md) identifies the established principles, original authors, pattern catalogs and quality references behind this guide. The workflow and examples here are practical adaptations, not a newly proposed principle or an existing author's exact methodology.

## 1. Translate the business problem into code

**Foundation:** Eric Evans's Domain-Driven Design and ubiquitous language; see the [abstraction and domain-modeling references](engineering-foundations.md#abstraction-modularity-and-separation-of-concerns).

Start with an existing use case or a representative business scenario. Identify:

- Actor and intention: who does what, with what authorization?
- Inputs, outputs and contract: what does the caller supply and receive?
- Rules and invariants: valid states, transitions, ownership, uniqueness, consistency.
- External effects: data writes, provider calls, messages; who owns them and what happens on failure?
- Expected change: a new rule, provider, delivery channel, transaction, or volume increase.
- Acceptance evidence: behavior, failure scenarios and measurable quality targets.

For example, a merchant needs a shipping quote before placing an order. Standard and express shipping have different pricing rules. Represent this with `calculateShippingQuote`, `ShippingRate`, and `ShippingMethod`, not `processData`, `BaseManager`, or `UtilFactory`. Pricing rules belong to the shipping capability; the HTTP layer parses the request and maps results without implementing pricing. A strategy is justified if rates vary independently; a simple conditional is acceptable for two stable, trivial cases.

For an existing repository, find a comparable feature first. Preserve its public contracts and useful conventions. Classify fit as clean fit, no precedent, or conflict using the shared workflow; only introduce a new convention when it solves the identified problem.

## Applying abstraction: business → logical contract → implementation

**Foundation:** Liskov and Zilles's data abstraction, Parnas's information hiding and modular decomposition, Dijkstra's separation of concerns, and Cockburn's ports and adapters. See [abstraction references](engineering-foundations.md#abstraction-modularity-and-separation-of-concerns) and [architecture references](engineering-foundations.md#code-design-and-software-architecture). The following sequence is this collection's way of applying these established concepts, not a separate named engineering theory.

Abstraction is selective modeling of what matters to solve the business problem. It is not synonymous with an interface, abstract class, factory, or extra architectural layer. Apply it to every backend technology, but add a code-level abstraction only where it earns its maintenance cost.

1. **Business abstraction (what and why):** describe the capability, actors, vocabulary, rules, desired outcomes, and constraints independently of products or implementation names.
2. **Logical abstraction (what must hold):** identify cohesive operations, data/state ownership, inputs and outputs, authorization, invariants, consistency, failure and recovery semantics, and relevant quality targets. Express these as explicit contracts and acceptance scenarios.
3. **Implementation (how):** map each responsibility to the simplest language construct, framework feature, algorithm, datastore, protocol, queue, runtime, or managed service that actually satisfies the contract. Preserve the important guarantees when evaluating replacements.
4. **Verification (does it hold):** exercise the logical contract through the real implementation and test technology-specific failure modes, security and workload behavior. Separate reusable behavior tests from implementation-specific integration and operational tests.

| Business capability or requirement | Logical abstraction and contract | Possible realizations (choose, do not blindly equate) |
| --- | --- | --- |
| Calculate a shipping quote | Pricing policy with weight, currency, validity and error contract | Plain function, callable, interface implementation, trait, rules engine |
| Retrieve market prices | Market data port with normalized symbols, timestamps, freshness, rate limits and error semantics | HTTP/WebSocket adapter, vendor SDK, replay fixture |
| Store an order | Order persistence with identity, invariant and transaction ownership | SQL transaction and constraints, document write with suitable consistency guarantees |
| Deliver a notification after an order commits | Publication contract with durable intent, replay, deduplication and observable delivery | Transactional outbox plus queue or stream; simpler direct call if the guarantee permits |
| Make repeated reads faster | Read acceleration with freshness, tenant isolation, invalidation and outage behavior | Indexed query, materialized projection, in-memory cache, Redis |
| Execute work reliably | Job contract with retry, timeout, cancellation, scheduling and idempotency semantics | In-process worker, broker consumer, durable workflow engine or managed function |

For each meaningful abstraction, ask:

- Does its name describe the business intent rather than the selected technology?
- Is the contract small, understandable, and explicit about guarantees and failure modes?
- Does it isolate a concrete change pressure or allow a useful test without obscuring behavior?
- Can actual implementations satisfy that contract, including security, transaction, ordering, concurrency and performance requirements?
- Would a direct function, native framework mechanism, or datastore constraint be simpler and equally effective?

When replacing a backend tool, first compare the logical guarantees, then adapt the boundary and rerun the relevant contract tests plus the new tool's integration, resilience and performance checks. An implicit mismatch (e.g. relational vs document transaction guarantees, or different broker delivery semantics) must be addressed explicitly, not disguised by a generic interface. If two tools cannot fulfill the same contract, revise the contract or choose a different implementation with the tradeoff understood.

Useful abstraction reduces the amount of unrelated knowledge required to understand, modify, or debug a feature. Excessive abstraction hides control flow, creates artificial dependencies, or adds maintenance cost. Retain technology-specific details at the level where they matter for correctness and operations.

## 2. Select architecture before implementation patterns

**Foundation:** Clean Architecture, Hexagonal Architecture, Domain-Driven Design, and Fowler's enterprise application patterns; see [code design and software architecture](engineering-foundations.md#code-design-and-software-architecture).

| Situation | Prefer | Avoid unless justified |
| --- | --- | --- |
| Small CRUD, experiment, single workflow | Cohesive feature or transaction script, framework-native data access, explicit validation | Empty domain layers, generic base classes, repository wrapper around each ORM call |
| Growing service with several business capabilities | Feature-based modular monolith: transport, use case, domain rules and persistence where needed | Global folders of unrelated services and utilities, circular dependencies |
| Business rules must be independent of multiple providers, databases or transports | Ports and adapters / Clean Architecture with consumer-owned contracts | Domain importing HTTP, ORM models, vendor SDKs or dependency containers |
| Independently changing, complex business rules | Domain model with explicit invariants, value types and state transitions | Anemic objects plus giant orchestration classes; full DDD for ordinary CRUD |
| Isolation, independent scaling or ownership is required and measured or justified | Separate workers or services with explicit contracts, telemetry and failure handling | Distributed architecture solely to make code appear scalable |

Runtime request flow and source dependency direction are different:

```text
Runtime: transport → use case → domain rule / outbound port → adapter → external system
Imports: transport → application/domain ← adapter
         composition root → transport + application + adapter
```

The application owns the contracts it consumes. An adapter implements those contracts; the composition root wires concrete dependencies once. Keep framework-specific types at the edge. In a simpler existing layered application, the actual dependency direction may be different; do not impose full Clean Architecture without a benefit.

## 3. Pattern decision catalog

**Foundation:** the Gang of Four design patterns, Fowler's enterprise application and dependency-injection patterns, and published cloud/distributed-system patterns. See [architecture references](engineering-foundations.md#code-design-and-software-architecture) and [backend technology patterns](engineering-foundations.md#distributed-systems-and-backend-technology-patterns). The table summarizes selection guidance adapted to backend work, not an exhaustive reproduction of any catalog.

| Pattern | Business or technical problem | Selection and verification | Avoid |
| --- | --- | --- | --- |
| Service Layer / Use Case | Multiple entry points need consistent business operations | One named operation coordinates rules and side effects; test business outcomes and authorization | Fat controllers, generic service that owns every feature |
| Constructor / Dependency Injection | Dependencies need explicit ownership or isolated tests | Pass only required collaborators; wire at startup; replace them with fakes in tests | Hidden globals, service locator, custom DI framework |
| Simple Factory | Configuration selects a provider or construction requires valid setup | Return a common contract; validate unsupported choices; test each supported selection and invalid configuration | Factory around a single trivial constructor |
| Factory Method / Abstract Factory | A framework extension controls creation, or several related products must be built consistently | Use the ecosystem's extension mechanism or a factory for the coherent family; test compatibility | Inheritance hierarchy just to select an implementation |
| Strategy | Different pricing, validation, routing or calculation policies change independently | Use a function or small interface per behavior; equivalent contract tests for strategies | Class per conditional or dynamic registry for fixed rules |
| Adapter / Gateway | Vendor formats, protocols or error semantics differ | Translate external data and errors at the boundary; verify malformed responses, timeout and contract mapping | Leaking vendor schemas and error types throughout business code |
| Repository | Domain operations need a useful persistence boundary | Name methods for domain queries, use real database integration tests, keep transaction scope explicit | Generic CRUD abstraction, hiding expensive queries, duplicate ORM API |
| Transaction / Unit of Work | Several writes must satisfy one invariant | Use the datastore's transaction facilities; test rollback, constraints and concurrent conflicting writes | Independent commits within a single atomic operation; distributed transaction implied by local wrapper |
| Middleware / Decorator | Reusable cross-cutting behavior (telemetry, authentication at transport, deadline policy) | Keep order and failure behavior explicit; test actual wrapped path | Hidden mutation, duplicate retries or bypassing resource authorization |
| State machine | Lifecycle transitions are constrained by business rules | Name valid states and transitions; test every permitted and rejected transition, including concurrent updates | Scattered boolean flags and independent state writes |
| Event / Outbox / Idempotent consumer | Committed state and asynchronous effects must survive crashes or replay | Define delivery, deduplication and recovery; simulate crash/replay and publication lag | In-process events sold as durable delivery; claiming exactly-once without proof |
| Cache-aside / read model | Repeated or expensive reads miss an evidenced latency or capacity target | Specify freshness, key/tenant scope, invalidation and outage behavior; measure hit rate and tail latency | Cache as source of truth by accident or speculative complexity |

Distinguish construction (factory), behavior variation (strategy), translation (adapter), and dependency wiring (DI). They can coexist, but do not bundle them when only one solves the issue. Prefer framework facilities for transactions, providers, middleware and lifecycle management.

## 4. Code conventions and traceability

**Foundation:** Clean Code, SOLID, information hiding, DRY, and simple design/YAGNI; see [code design](engineering-foundations.md#code-design-and-software-architecture) and [simplicity and maintainability](engineering-foundations.md#simplicity-maintainability-and-safe-changes).

Apply these Clean Code / SOLID-inspired working rules proportionately:

- Use intention-revealing names from the business vocabulary; express units and identities (e.g. `weightGrams`, `orderId`, `expiresAt`). Avoid misleading names, generic `common`, `manager`, and `utils` buckets for business logic.
- Keep functions cohesive and at a consistent abstraction level; extract named rules or external effects where doing so clarifies behavior. Prefer direct control flow over deep inheritance or clever indirection. There is no universal function-length or file-count target.
- SRP: group code that changes for the same business reason. Keep pricing policy separate from provider communication.
- OCP: define an extension point when variation is real; do not predict every future change. LSP: substitute implementations without violating result, error, ordering or side-effect contracts.
- ISP: define small consumer-oriented interfaces only at useful seams. DIP: application policy should not depend on a replaceable transport, persistence or provider implementation.
- Remove duplicate business knowledge, not incidental similar code. Prefer simple implementations over speculative abstractions (KISS/YAGNI). Add comments for reasons, invariants, edge cases or tradeoffs, not translations of code.
- Validate untrusted input at boundaries and enforce business invariants at their authoritative owner. Handle expected errors explicitly; preserve causes for diagnostics, sanitize client responses, and never silently swallow unexpected failures. Use structured error codes or native error types, not string matching.
- Make state ownership, resource lifecycle, timeouts, cancellation, retries, authorization, and transaction scopes apparent. Keep secrets and environment configuration outside business code. Choose test seams at dependency boundaries rather than mocking every internal function.

### Portable pattern blueprint

Define responsibilities, dependency boundaries, and behavior before selecting language-specific code. For the same example, the following is pseudocode, not a prescribed class diagram or file structure:

```text
contract ShippingRate:
    quote(weight_grams) -> amount_cents

use_case calculate_shipping_quote(weight_grams, rate):
    require integer weight_grams between 1 and 30000
    amount = rate.quote(weight_grams)
    require amount is a nonnegative integer within supported range
    return quote(amount_cents=amount, currency="USD")

compose(config):
    rate = select_supported_rate(config.shipping_method)
    return calculate_shipping_quote with rate bound

delivery:
    validate external request and authorization where applicable
    call use case
    translate outcome into HTTP response, job result, or event
```

The same business contract can be implemented as functions or objects, synchronous or asynchronous operations, a module inside a monolith, or a worker behind a queue. The choice depends on real variation, execution requirements, and the existing stack, not on resemblance to a particular example.

### Adapt patterns to the ecosystem

The following are possible idiomatic realizations, not requirements. Choose native language/framework constructs and confirm details against the actual version when implementing.

| Ecosystem | Factory / strategy / DI | Application and external boundaries |
| --- | --- | --- |
| Python (FastAPI, Django, Flask) | Functions, callable strategies, protocols where useful, framework dependency hooks | Routes/views, use cases, ORM or gateway, native transaction scopes |
| JavaScript / TypeScript (Express, NestJS, Node.js) | Functions or constructors, interface types in TS, provider tokens when framework-native | Routers/controllers, domain functions/services, client and persistence adapters |
| Go (net/http, Gin, Fiber) | Constructor functions, small consumer-side interfaces or function types | Handler, cohesive domain packages, context-aware database/RPC clients |
| Java / Kotlin (Spring, Quarkus, Ktor) | Interface implementations, constructor injection, native provider configuration | Controller, application service, framework-managed transactions and gateways |
| C# / .NET (ASP.NET Core) | Interfaces, constructor injection, delegates, built-in DI | Endpoints/controllers, services, EF or other data adapters |
| Rust (Axum, Actix, Tokio) | Functions, closures, traits/generics or trait objects where needed | Handlers, domain modules, explicit results, async runtime and external adapters |
| PHP (Laravel, Symfony) | Callables or interfaces, constructors and container bindings | Controllers/actions, application services, ORM/data access, job handlers |
| Ruby (Rails, Sinatra) | Plain objects, methods, callables and explicit dependencies | Controllers, models, cohesive services, background jobs |
| Elixir / Erlang (Phoenix, OTP) | Functions, modules, behaviours and explicit configuration | Controllers, contexts, processes and supervised worker boundaries |
| Other ecosystems | Choose the simplest native construction and composition mechanisms | Follow the supported toolchain, package conventions, contracts and failure model |

Do not force inheritance or OOP into functional, procedural, or data-oriented code. In untyped or dynamically typed languages, document the contract and enforce it through validation and behavior tests rather than creating unnecessary interface classes.

Patterns also apply beyond application code:

| Backend component | Relevant design and verification |
| --- | --- |
| PostgreSQL, MySQL, SQL Server, SQLite, document stores | Model invariants with appropriate native constraints, atomic writes and transaction boundaries; verify isolation, rollback, migrations and query cost. Do not assume guarantees transfer between engines. |
| Redis or other caches | Cache-aside, key ownership, expiry and invalidation; verify consistency, eviction and outage behavior. |
| Kafka, RabbitMQ, SQS, job queues | Producer/consumer contracts, outbox, retry and deduplication; verify acknowledgement, ordering, replay and backpressure for the chosen broker. |
| REST, GraphQL, gRPC, webhooks, third-party APIs | Adapters, versioned contracts, validation, authentication, timeout and error mapping; test consumer compatibility and failure cases. |
| Serverless, containers, managed services, scheduled jobs | Explicit entry point and dependency composition, configuration, idempotency, resource bounds, durable state and lifecycle. Test actual platform retry and scaling behavior when relevant. |

Use native tools to achieve a business guarantee instead of rebuilding that guarantee in application code. No architecture or technology is universally scalable; measure the workload on the actual stack.

### Illustrative feature layouts (adapt to the repository)

These are examples for two ecosystems, not required cross-language conventions.

TypeScript / Node.js (NestJS modules or Express routers can supply the delivery layer):

```text
src/
  app.ts                       # composition root; initialize application
  features/
    shipping/
      shipping.routes.ts        # transport and response mapping
      calculate-quote.ts        # application use case
      shipping-rate.ts          # policy contract and implementations
      shipping-rate.factory.ts  # only when configured selection is needed
      shipping.repository.ts    # only if persistence requires a boundary
      calculate-quote.test.ts   # business behavior test
  infrastructure/              # actual external adapters and lifecycle, if shared
```

Go:

```text
cmd/api/main.go                 # initialize and wire dependencies
internal/shipping/
  service.go                    # use cases and small consumer-owned interfaces
  rates.go                      # domain policies
  service_test.go
internal/httpapi/shipping.go    # net/http or existing router adapter
internal/postgres/              # persistence implementation, if required
```

Go usually uses constructors and interfaces rather than inheritance: `NewService(rate Rate)` wires one collaborator; a factory is justified if startup config selects the concrete implementation. Use explicit error returns, `errors.Is/As` where appropriate, and request-scoped context for blocking I/O. Keep packages cohesive and avoid circular imports. In NestJS, use module provider tokens and `useFactory` where the container owns dynamic creation; in Express, use ordinary composition and middleware. In existing Django or Spring applications, prefer established app/service, transaction and injection conventions rather than transplanting these folders.

### Go constructor and policy seam (illustrative)

In a Go feature package, use an ordinary interface when a real pricing variation exists. The composition root passes the concrete rate; the service owns the weight invariant and propagates policy failures.

```go
package shipping

import "errors"

type Rate interface {
    QuoteCents(weightGrams int) (int64, error)
}

type Service struct {
    rate Rate
}

func NewService(rate Rate) *Service {
    return &Service{rate: rate}
}

var ErrInvalidWeight = errors.New("invalid shipment weight")

func (s *Service) CalculateQuote(weightGrams int) (int64, error) {
    if weightGrams < 1 || weightGrams > 30_000 {
        return 0, ErrInvalidWeight
    }
    amount, err := s.rate.QuoteCents(weightGrams)
    if err != nil {
        return 0, err
    }
    if amount < 0 {
        return 0, errors.New("invalid shipping rate")
    }
    return amount, nil
}
```

For actual external rate providers, add a context parameter and define units, currency, error and timeout contracts. Validate injected dependencies at composition. If a single policy is sufficient, a plain function can be simpler. Use table-driven tests and run the project's `go test ./...` and other relevant checks before delivery.

### Optional runnable TypeScript example

Only for a compatible Node.js/TypeScript project, use [the shipping quote asset](../assets/typescript-shipping-quote/) as a small reference for a pure business operation, strategies, explicit DI, a configuration factory, validation and regression tests. Run `node --test *.test.ts` in that directory with Node.js 22.18+ supporting type stripping; use the target project's compiler/type checker for static verification. It intentionally excludes HTTP, persistence, auth and infrastructure because the sample has no such requirements. When adapting to a real API, implement and test the necessary delivery and external boundaries.

### Optional runnable Python example

Use [the Python shipping quote asset](../assets/python-shipping-quote/) for a second expression of the same contract using plain functions, callable policies and explicit composition. Run `python3 -m unittest -v` in that directory. No external package or framework is required. Both examples illustrate business behavior, not a preferred backend language or production architecture.

### Locate the actual feature

To trace an actual feature for maintenance: locate the route/consumer and contract, follow the named use case into policy/transaction and then external adapters; find composition and related tests. A new shipping rate changes policy and its selection, not an unrelated controller. A provider error is investigated in its adapter and its contract with the use case. Record significant exceptions in existing project documentation or an ADR if appropriate.

## 5. Safely modify and repair

**Foundation:** behavior-preserving refactoring and incremental design; see [safe-change references](engineering-foundations.md#simplicity-maintainability-and-safe-changes). The repair sequence applies these practices with the collection's existing debugging workflow.

1. Reproduce the failing business scenario through the closest reliable entry point. Establish expected versus actual result, inputs, state, and relevant logs/traces. Identify the responsible boundary instead of guessing from an exception alone.
2. Locate the established feature/module, related tests and dependencies. Pin the failure with a regression test where feasible; distinguish data, configuration, external dependency, concurrency and code issues.
3. Fix the smallest responsible abstraction; preserve contracts and unrelated behavior. For meaningful refactoring, establish characterization tests first, then make separable changes. Avoid mixing behavior changes and architectural migrations unnecessarily.
4. Exercise the real entry point and appropriate unit, integration, contract and regression tests. Check relevant invalid, duplicate, unauthorized, timeout, cancellation, rollback and concurrency paths. For performance problems measure the actual bottleneck before and after.
5. Update only relevant contracts, documentation and configuration. Report the cause, changed boundaries, verification, remaining risk, and anything not measured.

## 6. Quality goals and evidence

**Foundation:** ISO/IEC 25010 product quality model and established SRE operational measurement practices; see [engineering quality and evidence](engineering-foundations.md#engineering-quality-and-evidence). This is an adapted measurement guide, not a claim of ISO compliance or a complete mapping to the standard.

Choose targets from the business requirements, representative baseline, workload, constraints and risk. Do not impose universal metrics or claim quality from pattern adoption alone.

| Objective | Example evidence | Typical decision |
| --- | --- | --- |
| Business correctness | Acceptance and invariant tests; contract compatibility; no inconsistent state after rollback | Model rules and transaction ownership |
| Maintainability and agent readability | Trace a feature from entry point to rule and test; changed modules for a representative extension; duplication of business rules; complexity hotspots | Cohesive modules, explicit dependencies, local changes |
| Testability | Isolated business policy tests; repeatable integration and regression tests; critical-path coverage | Small useful seams; deterministic fixtures |
| Robustness/reliability | Error rate, recovery and replay tests, timeouts, duplicate effect rate, recovery duration | Bounded work, explicit errors, transactions or durable workflows |
| Scalability/performance | p95/p99 latency, successful throughput, CPU, memory, pool saturation, backlog at stated normal and peak loads | Profile first; optimize queries, use bounded concurrency; split only if warranted |
| Security/data integrity | Authorization and tenant isolation tests, input validation, dependency checks, audit evidence | Enforce controls at authoritative boundaries |
| Operability/cost | Observable error and saturation signals, deployment/recovery evidence, cost per successful operation | Structured telemetry, predictable dependencies and resource budgets |

For each material priority, state the success criterion, workload/environment, measurement method, observed result (or not measured), and tradeoff. Complexity/coverage/changed-module counts are diagnostic signals, not proof of good design. Preserve business guarantees before tuning latency or resource usage.

## Further reading

Consult the [engineering foundations and source map](engineering-foundations.md) for author, publication, concept, and application details; verify implementation-specific behavior against official documentation for the selected tool.
