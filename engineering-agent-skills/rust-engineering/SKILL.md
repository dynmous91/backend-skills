---
name: rust-engineering
description: Reason about, review, debug, and optimize Rust systems. Use for ownership, concurrency, async Rust, performance, and low-cost streaming APIs.
---

# Rust engineering

Analyze how a Rust program represents state, owns resources, schedules work, and reports errors. Recommend changes that fit the workload, public contract, and team's ability to maintain them.

## Shared operating workflow

Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. For prototype and proof-of-concept suggestions, establish the expected outcome, audience, fidelity, capabilities, and constraints before evaluating tools. Recommend the best-fitting language, framework, platform, or other approach using those criteria and the available evidence. Treat named technologies in skills as candidates, and select them only when justified by the requirements or explicitly specified by the user. Ask about material unknowns that could change the selection.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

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

When library selection is in scope, compare the existing stack, Axum on Tokio, and Actix Web where applicable. Evaluate middleware integration, extraction and error conventions, streaming and cancellation behavior, deployment, team familiarity, and measured latency and memory for your workload. Keep the same request mix, connection behavior, and hardware when comparing frameworks. [Axum documentation](https://docs.rs/axum/latest/axum/) · [Actix Web documentation](https://actix.rs/docs/)
