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

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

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

### Language and framework candidates

| Existing ecosystem or requirement | Candidate comparison |
| --- | --- |
| Go service | Compare the standard HTTP library, Gin, and Fiber on routing and middleware needs, existing instrumentation, cancellation propagation, HTTP compatibility, and latency and memory under the actual workload. [Gin](https://gin-gonic.com/en/docs/) · [Fiber](https://docs.gofiber.io/) |
| Node.js and TypeScript service | Compare Express when the team wants to compose a small HTTP layer with NestJS when shared modules and dependency injection help maintain larger applications. Verify request validation, error mapping, middleware, and test boundaries in the chosen stack. [Express](https://expressjs.com/) · [NestJS](https://docs.nestjs.com/) |
| Python service | Compare FastAPI when typed API contracts and integration with async Python dependencies matter, Django when the built-in ORM, migrations, auth, and admin fit, and an existing Flask service when it meets the contract with lower change cost. Verify that database and model calls fit the chosen concurrency model. [FastAPI](https://fastapi.tiangolo.com/) · [Django](https://docs.djangoproject.com/en/stable/) · [Flask](https://flask.palletsprojects.com/en/stable/) |
| Java service | Compare Spring Boot and Quarkus against existing JVM libraries, security and transaction integration, deployment and startup characteristics, build complexity, and team support. Verify the required audit and compliance controls in the application and operating environment. [Spring Boot](https://docs.spring.io/spring-boot/) · [Quarkus](https://quarkus.io/guides/) |

### API protocol choices

- **REST and OpenAPI.** Consider a resource-oriented HTTP API when external clients need broad interoperability and explicit status, caching, and retry contracts. Use OpenAPI as a machine-readable contract and Swagger tooling when documentation or client validation needs it. Check contract drift, compatibility, pagination, errors, and safe retries. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html) · [OpenAPI specification](https://spec.openapis.org/oas/latest.html)
- **gRPC and Protobuf.** Consider generated, typed clients when consumers can coordinate a schema and runtime, or when the interaction needs RPC streaming. Verify deadline and cancellation propagation, load balancer behavior, and backward-compatible field evolution. [gRPC introduction](https://grpc.io/docs/what-is-grpc/introduction/)
- **GraphQL.** Consider a schema-driven API when clients need different views of related data, including a backend for frontend. Budget query cost, enforce authorization where data is resolved, check batching and N+1 queries, and plan schema deprecation. [GraphQL documentation](https://graphql.org/learn/)

### Operational data and asynchronous work

- **Relational, document, and cached state.** Compare PostgreSQL when relational constraints, transactions, joins, or migrations govern the workload. Evaluate MongoDB when record-shaped access and document modeling fit, with explicit transaction and consistency needs. Consider Redis or Valkey for justified caching, sessions, rate limiting, or ephemeral pub/sub. Define durability and outage behavior separately for each use. Verify client and managed-service compatibility before changing between them. [MongoDB data modeling](https://www.mongodb.com/docs/manual/data-modeling/) · [Valkey introduction](https://valkey.io/topics/introduction/)
- **Queue, job runner, or retained log.** Compare RabbitMQ when routing and consumer acknowledgment control matter, AWS SQS when managed task dispatch fits, and Celery or BullMQ when Python or Node.js workers need an application-level job abstraction. Compare Kafka where independent consumers need retained events, replay, and ordering within a key or partition. Evaluate retry and redrive, acknowledgment or offset timing, and operator visibility after a worker crashes. [RabbitMQ acknowledgments](https://www.rabbitmq.com/docs/confirms) · [SQS standard delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html) · [Celery tasks](https://docs.celeryq.dev/en/stable/userguide/tasks.html) · [BullMQ job idempotency](https://docs.bullmq.io/patterns/idempotent-jobs) · [Kafka design](https://kafka.apache.org/41/design/design/)
- **Durable workflow.** Evaluate Temporal when a multi-step process needs persistent progress, timers, and controlled recovery. For independent short tasks, compare a queue and worker first. Design retryable activities and external writes for duplicate execution and verify behavior when a dependency times out after acting. [Temporal durable execution](https://docs.temporal.io/durable-execution)

## Investigate the runtime in use

- **Node.js and TypeScript** — Check runtime validation for external inputs, error propagation across promises, cancellation, and bounded concurrency. Distinguish blocked event-loop time from I/O, worker pool, connection pool, or dependency delay. Use profiling evidence before recommending workers, queues, or a runtime change. [Node.js diagnostics](https://nodejs.org/learn/diagnostics/poor-performance)
- **Go** — Follow context deadlines and cancellation across service and database calls. Inspect goroutine lifetime, ownership of channels and shared state, and whether work can outlive its caller. Use race detection and profiles on representative paths when relevant. Treat test coverage as part of interpreting a clean race detector result. [Go race detector](https://go.dev/doc/articles/race_detector)

In reviews, tie findings to affected callers, correctness, risk, or operating cost. In architectural advice, give the recommended option and tradeoffs. When a change is requested, prove it through the normal entry point and check the compatibility, concurrency, or recovery behavior that motivated it.
