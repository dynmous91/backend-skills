---
name: build-rust-streaming-apis
description: Build and benchmark low-cost Rust streaming APIs with Axum and Tokio. Handle SSE, NDJSON, backpressure, cancellation, and deployment limits.
---

# Build Rust streaming APIs

Find the client types, traffic shape, concurrent stream target, latency objective and monthly budget. Read existing Rust dependencies, deployment limits and reverse proxy behavior first. If starting fresh, consider Axum and Tokio for a small async service. Keep blocking work off the async executor and bound how much of it can run concurrently.

## Senior engineering ownership

- Translate the product target into a capacity budget across the client, proxy, server and upstream, including concurrent streams, per-stream memory, file descriptors, bandwidth and provider limits. Identify which tier saturates first and what clients should observe under overload. Use that decision to justify resource limits and deployment size.
- Own the client contract across releases. Agree how consumers handle slow streams, cancellations, retries and changed event schemas. Plan a compatible cutover for existing clients and exercise it through a draining server and the production proxy configuration.
- Pick the lowest-cost option that meets the service objective with defined headroom. Publish benchmark assumptions, safe capacity, the saturation or failure signal, and the operator's response. If the business target requires more than the budget buys, bring a measured throughput, reliability, or cost tradeoff to the decision owner.

## Specify the stream contract

- Select Server-Sent Events (SSE) for one-way event streams with SSE-aware clients, newline-delimited JSON (NDJSON) for line-oriented records, or WebSocket for genuinely bidirectional messaging. Verify browser authentication with the actual client library. If the request requires POST or an authorization header, consider fetch-based streaming. Avoid credentials in query strings. Specify ordering, content type, framing, terminal success, mid-stream errors, and whether reconnect resumes or restarts. Use replay IDs only with a defined replay window and identity scope. [Browser EventSource API](https://developer.mozilla.org/en-US/docs/Web/API/EventSource/EventSource) · [Axum SSE response](https://docs.rs/axum/latest/axum/response/sse/index.html)
- Authenticate and authorize the stream before sending response headers. Validate input and network destinations, cap request size, and set per-tenant and global limits. Apply connect, time-to-first-byte, idle and total-duration deadlines according to the service contract. For long-lived streams, define when revocation or token expiry ends access. Keep logs free of sensitive payloads and unbounded metric labels.
- Propagate backpressure directly or use a bounded queue. Bound bytes as well as the number of queued messages. Define slow-consumer behavior and cancel upstream work when the downstream disconnects. Avoid holding a database transaction or connection for the lifetime of a network stream. Return failures with HTTP status before headers, and use a documented terminal event or detectable truncation after headers. [Tokio bounded channels](https://docs.rs/tokio/latest/tokio/sync/mpsc/index.html)
- Exercise the real deployment path. Check that the proxy delivers chunks progressively, tune idle timeouts and heartbeats together, and verify graceful shutdown with a drain deadline. Run containers with least privilege and a small set of runtime dependencies.

## Measure cost and capacity

Test fast, slow, and disconnected clients at representative concurrency. Measure time to first byte or event, p95 completion latency, active streams, memory, CPU, queue depth, and timeout or cancellation rates. Verify from telemetry that a disconnect releases upstream work, permits and buffers within a measured bound. Report the load generator, machine size, image revision, duration, and saturation point.

Compare a small instance and any plausible alternatives using compute, egress, storage and upstream request costs. Start with the simplest deployment whose measured capacity and failure recovery meet the requirement, and state the trigger for scaling. Explain the recommended instance and monthly cost assumptions, the user-visible latency, and the limit at which additional capacity is needed.
