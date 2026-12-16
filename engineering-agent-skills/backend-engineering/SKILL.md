---
name: backend-engineering
description: Analyze, design, review, and diagnose backend services in Node.js, TypeScript, and Go (Golang), including APIs, PostgreSQL, Redis, and distributed systems.
---

# Backend engineering

Reason from API contracts, data integrity, workload, and operating constraints. Inspect the existing entry points, dependencies, service ownership, and client expectations before proposing a change. Use the team's existing stack and conventions where they fit.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

## Architecture and correctness

- Review where state is authoritative, what must be atomic, and how callers see errors or uncertainty. Define authentication and object or tenant authorization at the correct boundary. Evaluate deadlines, retries, duplicate requests, and asynchronous delivery across the full path. Preserve compatibility with existing clients and records.
- Compare modular services and microservices based on team ownership, isolation, traffic, deployability, consistency, and the cost of operating more boundaries. Recommend a split when those benefits justify network and coordination overhead. Document failure behavior at each new dependency.
- Identify the authority for durable business state and the consistency and access patterns it must support. For relational stores, review constraints, transactions, isolation, indexes, query plans, lock waits, and connection budgets across replicas. If a cache or limiter is needed, define expiry, eviction, invalidation, and behavior when it is unavailable. Separate database time from waiting in application queues or connection pools.

## Common concepts and choices

- **Request and work boundaries.** A synchronous API suits work that must return a result within the caller's budget. A durable background job suits longer or bursty work that must survive process failure. Events suit independent consumers that can act after a commit. Compare response time, ordering, deduplication, cancellation, and how clients track completion.
- **Transaction isolation and concurrency.** Use a database constraint for an invariant the store can express. Use optimistic version checks when conflicts are uncommon and retry is safe. Use row locks for short operations that need to serialize on known records. Higher isolation can protect broader transaction assumptions, with retries and contention costs. Choose with concrete interleavings and the guarantees required by the business rule. [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- **Reliable publication.** A transactional outbox stores state and its event in the same commit, then publishes asynchronously. Use it when a durable business write and its notification must agree across failures. A direct call is simpler when failure can be returned or reconciled by the caller. An outbox still needs idempotent consumers and monitoring for undelivered work. An external send can succeed before the worker records it. Use a stable provider idempotency key where supported and account for duplicate effects when that guarantee is unavailable. [Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- **Caching and read models.** Start with a direct query when it meets the budget and needs current state. Consider cache-aside with bounded staleness for repeated reads or a materialized read model for expensive, stable projections. Compare measured latency and hit rate with invalidation complexity, recovery work, and acceptable staleness.

**Research when needed.** For unfamiliar service patterns, framework APIs, or runtime and database semantics, search the official docs, protocol standards, and release notes for the deployed versions. Evaluate the pattern against the actual workload, compatibility, and failure model. Verify consequential assumptions with a contract test, plan, profile, or benchmark and cite the sources that informed the choice.

## Evaluate the stack

Set the API contract, transaction and persistence guarantees, concurrency model, and latency goals first. Compare the existing stack with feasible alternatives using ecosystem fit, team maintenance, migration effort, measured workload behavior, and operating cost. PostgreSQL is a relational candidate when the contract benefits from its query and transaction capabilities. Redis is a candidate when a cache or coordination layer has justified semantics and failure handling. Assess Node.js/TypeScript, Go, and other runtimes against the service's requirements when language selection is in scope.

## Investigate the runtime in use

- **Node.js and TypeScript** — Check runtime validation for external inputs, error propagation across promises, cancellation, and bounded concurrency. Distinguish blocked event-loop time from I/O, worker pool, connection pool, or dependency delay. Use profiling evidence before recommending workers, queues, or a runtime change. [Node.js diagnostics](https://nodejs.org/learn/diagnostics/poor-performance)
- **Go** — Follow context deadlines and cancellation across service and database calls. Inspect goroutine lifetime, ownership of channels and shared state, and whether work can outlive its caller. Use race detection and profiles on representative paths when relevant. Treat test coverage as part of interpreting a clean race detector result. [Go race detector](https://go.dev/doc/articles/race_detector)

In reviews, tie findings to affected callers, correctness, risk, or operating cost. In architectural advice, give the recommended option and tradeoffs. When a change is requested, prove it through the normal entry point and check the compatibility, concurrency, or recovery behavior that motivated it.
