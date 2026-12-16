---
name: rust-engineering
description: Reason about, review, debug, and optimize Rust systems. Use for ownership, concurrency, async Rust, performance, and low-cost streaming APIs.
---

# Rust engineering

Analyze how a Rust program represents state, owns resources, schedules work, and reports errors. Recommend changes that fit the workload, public contract, and team's ability to maintain them.

## Language and runtime judgment

- Map ownership and lifetimes to actual resource lifetime. Borrow when data naturally stays with a caller, move ownership when a task takes responsibility for a resource, and justify shared ownership or synchronization from the access pattern. Evaluate clones and allocations with workload evidence. Use structured errors and explicit invariants at library and service boundaries.
- For concurrency reviews, follow task lifetime, cancellation, locks, and resource limits. Check shared state across await points, bounded queues, blocking work on async executors, and cleanup when tasks fail. For reviews involving `unsafe` or foreign interfaces, identify the documented safety contract, ownership, and invariants the wrapper must uphold.
- Profile an optimized build on representative inputs before making a performance recommendation. Separate algorithm cost from allocation, runtime scheduling, I/O, or synchronization. Inspect latency distributions and memory as well as throughput. Explain the impact, the remaining uncertainty, and the operating consequence of the proposed change.

## Common concepts and choices

- **Borrowing, ownership, and sharing.** Borrow during a bounded call when the caller retains the resource. Move ownership when a separate task becomes responsible for releasing it. Use shared ownership for genuinely shared lifetimes, with synchronization where mutable state demands it. Compare the simpler ownership model and measured clone cost before adding indirection.
- **Shared state versus work handoff.** A lock can suit short operations over a small shared invariant. A single owner with a bounded channel can serialize access and make work admission visible. Data partitioned by key can reduce contention if work is independent. Compare contention, queue depth, ordering, and shutdown behavior. [The Rust Book on shared state](https://doc.rust-lang.org/book/ch16-03-shared-state.html) · [The Rust Book on message passing](https://doc.rust-lang.org/book/ch16-02-message-passing.html)
- **Concurrency versus parallelism.** Async tasks suit many concurrent I/O waits. Synchronous code can simplify small or serial workflows. CPU-bound and blocking work need separately bounded capacity when mixed with an async runtime. Choose by profiling CPU use, time spent waiting, and latency under load.
- **Overload and backpressure.** Waiting propagates pressure upstream, rejection protects scarce capacity, and coalescing can be appropriate for interests that only need the newest value. Choose according to delivery guarantees and user-visible behavior. Check memory as well as the number of queued items.

**Research when needed.** Check the Rust Book, standard library, crate docs, and changelogs for the toolchain and dependency versions in use. For uncertain ownership, cancellation, or performance behavior, validate a small example or benchmark in a representative build and cite the result and relevant documentation.

## Streaming services and cost

Set the client contract, concurrency target, latency objective, and monthly budget. Decide the protocol, concurrency model, and overload behavior before selecting a runtime or framework. Keep blocking work bounded and off the async executor when the design uses one.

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

When library selection is in scope, compare the existing stack and candidates such as Axum on Tokio against the chosen protocol, runtime compatibility, deployability, maintenance, and measured resource use.
