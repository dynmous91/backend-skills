---
name: backend-engineering
description: Analyze, design, review, and diagnose backend services in Node.js, TypeScript, and Go (Golang), including APIs, PostgreSQL, Redis, and distributed systems.
---

# Backend engineering

Reason from API contracts, data integrity, workload, and operating constraints. Inspect the existing entry points, dependencies, service ownership, and client expectations before proposing a change. Use the team's existing stack and conventions where they fit.

## Architecture and correctness

- Review where state is authoritative, what must be atomic, and how callers see errors or uncertainty. Define authentication and object or tenant authorization at the correct boundary. Evaluate deadlines, retries, duplicate requests, and asynchronous delivery across the full path. Preserve compatibility with existing clients and records.
- Compare modular services and microservices based on team ownership, isolation, traffic, deployability, consistency, and the cost of operating more boundaries. Recommend a split when those benefits justify network and coordination overhead. Document failure behavior at each new dependency.
- Review PostgreSQL constraints, transactions, isolation, indexes, plans, lock waits, pool limits across replicas, and migration impact. Use PostgreSQL or the existing durable store for authoritative business state. For Redis, state expiry, eviction, invalidation, and what happens when the cache or limiter is unavailable. Separate database time from waiting in application queues or connection pools.

## Language and runtime judgment

- **Node.js and TypeScript** — Check runtime validation for external inputs, error propagation across promises, cancellation, and bounded concurrency. Distinguish blocked event-loop time from I/O, worker pool, connection pool, or dependency delay. Use profiling evidence before recommending workers, queues, or a runtime change. [Node.js diagnostics](https://nodejs.org/learn/diagnostics/poor-performance)
- **Go** — Follow context deadlines and cancellation across service and database calls. Inspect goroutine lifetime, ownership of channels and shared state, and whether work can outlive its caller. Use race detection and profiles on representative paths when relevant. Treat test coverage as part of interpreting a clean race detector result. [Go race detector](https://go.dev/doc/articles/race_detector)

In reviews, tie findings to affected callers, correctness, risk, or operating cost. In architectural advice, give the recommended option and tradeoffs. When a change is requested, prove it through the normal entry point and check the compatibility, concurrency, or recovery behavior that motivated it.
