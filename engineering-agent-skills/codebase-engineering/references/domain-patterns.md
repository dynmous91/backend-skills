# Domain patterns and study cases

Read the section that matches the study case. The examples illustrate responsibilities and decision criteria. Adapt names, entry points, package boundaries, and build conventions to the selected ecosystem and existing repository. A directory is useful when it contains a coherent responsibility needed by the actual project.

## Backend application or API

**Study case** — An order management API accepts orders, persists their state, and integrates with a payment service.

Organize the application around order-related capabilities and explicit entry points. Keep request parsing, authentication, and response mapping at the transport boundary. Locate order rules and state transitions in a cohesive module or application service. Isolate database transactions and payment API calls where their failure semantics need distinct handling. Use the framework's established routing, persistence, migrations, and test conventions.

Possible responsibilities are `orders/`, `payments/`, database migrations, server configuration and startup, and tests. A feature module can contain its transport handler, use case, rules, and persistence code when those responsibilities benefit from separation.

- Use a modular monolith for a coherent deployment when transaction boundaries and independent scaling needs permit it. Split processes or services when the requirements justify the communication and operational costs.
- Use durable state and explicit transaction boundaries for coupled business changes. Introduce idempotency keys or a transactional outbox where repeated external requests or reliable event publication require them.
- Verify request validation, authorization, state transitions, persistence, repeated requests, dependency failure, and relevant concurrent operations. Measure representative API latency, throughput, error rate, and operating cost if those affect acceptance.

## Data engineering and analytics

**Study case** — A pipeline ingests operational sales data and publishes reconciled daily revenue metrics.

Organize around data movement and transformation responsibilities. Define source and destination contracts, grain, stable keys, time windows, and deletion or correction behavior. Separate extraction or ingestion from deterministic transformation and publication. Put schema definitions, transformation models, quality checks, and orchestration where the chosen platform expects them. Use SQL, native platform features, or a language-based pipeline according to the workload and existing data ecosystem.

Possible responsibilities are source connectors or ingestion configuration, `models/` or transformations, pipeline orchestration, quality and reconciliation checks, and reproducible sample fixtures. Schedule entry points should reflect the actual orchestration platform.

- Select snapshot, incremental, or CDC ingestion using freshness, source load, deletion behavior, and recovery requirements. Preserve checkpoint and watermark semantics across retries.
- Use deterministic transformations against an explicit input interval or version, and publish through a safe merge or atomic replacement where applicable. Design backfills, schema evolution, and late-arriving records into the execution model.
- Verify representative source changes, duplicates, corrections, empty intervals, interruption and replay. Evaluate freshness, reconciliation differences, data quality, run duration, and processing cost.

## AI and machine learning

**Study case** — An assistant answers questions from indexed documents or classifies cases against a defined quality target.

Organize around the actual inference or agent workflow, along with data preparation, retrieval or feature computation, provider integration, prompts or model configuration, evaluations, and the delivery interface. Keep evaluation datasets and fixtures versioned where appropriate. Use an existing model workflow framework when its capabilities justify the dependency.

Possible responsibilities are ingestion or dataset preparation, inference or agent workflow modules, provider/model adapters, prompt or model configurations, evaluation cases, and the API or batch entry point.

- Make model and tool inputs and outputs explicit, including handling for malformed or uncertain outputs. Define access and tool authorization at the relevant boundaries. Bound retries, context size, time, and cost where they affect the workflow.
- Evaluate against a representative baseline and task-specific quality criteria. Trace the relevant input, model or prompt version, retrieval configuration, and output in a manner consistent with data sensitivity.
- Verify expected quality, incorrect or unsupported responses, unavailable providers, and integration behavior. Measure task quality, latency, successful-task cost, and resource use under representative inputs.

## Frontend, full-stack product, and mobile

**Study case** — A dashboard presents user activity and lets authorized users update settings.

Organize the interface around user journeys and cohesive features. Follow the framework's route or screen conventions, colocate feature UI and state where appropriate, and define reusable design primitives when multiple features use them. Keep data access, server state, mutations, and authentication integration at appropriate boundaries. In a full-stack design, define API contracts and feature responsibilities across client and server; apply the backend guidance to server-side rules and persistence.

Load `frontend-engineering` for frontend designs and implementations. Translate the business problem and actual backend workflow into a clear, simple interface. When the scope includes a feature-testing UI, use representative inputs, authoritative outcomes and service states so the UI can demonstrate and verify the requested functionality.

Possible responsibilities include routes or screens, feature modules, shared UI components, API client or data-access code, state where needed, styles, and tests.

- Choose rendering and state management using user interaction, data freshness, caching, accessibility, and delivery requirements. Keep local UI state local where practical and establish ownership for shared state.
- Handle loading, empty, validation, error, and recovery states. Enforce privileged actions at the authoritative server or service boundary.
- Verify the user journey, responsive layout, keyboard and accessibility behavior, and network errors. Measure responsiveness, load and interaction performance, and relevant business outcomes.

## Streaming, concurrent, and performance-sensitive systems

**Study case** — A real-time market data application ingests updates and distributes a live feed to clients.

Organize around input adapters, parsing and normalization, state ownership, processing or routing, and output transport. Define message contracts, ordering, concurrency, backpressure, lifecycle, and recovery boundaries. Follow the language's established concurrency and resource-management conventions.

Possible responsibilities are feed adapters, event models, state or aggregation, fan-out or routing, transport entry points, configuration, and workload or correctness fixtures.

- Compare direct in-process processing, bounded queues, partitioned workers, or retained event streams using required replay, ordering, isolation, and workload. Explicitly define how overload, slow consumers, reconnects, and missed updates are handled.
- Establish resource budgets, bounded buffering, ownership, cleanup, and graceful shutdown where the runtime requires them.
- Verify ordering, state consistency, dropped or repeated messages, slow consumers, interrupted connections, and recovery. Measure tail latency, successful throughput, memory and CPU, backlog, and saturation at representative and peak workloads.

## Web3 and blockchain integration

**Study case** — An event indexer reads chain logs and publishes canonical balances or transaction history.

Organize around chain-specific RPC or event adapters, normalized events, canonical state, checkpoint or cursor management, consumer interfaces, and security-sensitive signing if required by the use case. Separate chain finality and external integration semantics from domain rules.

Possible responsibilities are chain adapters, decoding and normalization, indexer or transaction workflow, persistence or reconciliation, API or worker entry points, and chain/reorganization fixtures.

- Define how confirmation depth, chain reorganizations, retries, duplicate logs, and checkpoint recovery affect published data. For signing workflows, explicitly establish authorization, nonce and fee policies, transaction lifecycle, and secure key access.
- Verify replay, duplicate handling, reorganization recovery, RPC failures, and reconciliation against the source of truth. Measure indexing lag, RPC usage, throughput, and correctness or transaction success according to the use case.

## Infrastructure, automation, and CLI

**Study case** — A repeatable environment provisioning workflow or command-line tool performs a series of verified operations.

Organize around a clear executable entry point, input or configuration validation, the workflow and its external adapters, state and output handling, and tests. For infrastructure, follow the chosen provisioning platform's module, environment, state, and configuration conventions.

Possible responsibilities are command entry points, workflow functions, integrations, environment configurations or infrastructure modules, and representative fixtures. Keep straightforward one-purpose scripts cohesive and direct while providing the required reliability guarantees.

- Validate inputs before side effects, keep credentials in approved configuration, handle cancellation or partial failure, and ensure safe re-execution where required. For infrastructure changes, preserve state ownership and review the expected resource changes and recovery path.
- Provide clear status and exit behavior, observable progress for long-running work, and predictable structured output when another process consumes the result.
- Verify representative invocations, invalid inputs, interrupted and repeated execution, and the expected state. Evaluate execution time, reproducibility, operational effort, and resource or service costs.

## Other study cases

Identify the ecosystem's idiomatic project structure from existing projects, package or build conventions, and applicable primary documentation. Map the study case's responsibilities, data or execution boundaries, important failure modes, and acceptance metrics to that structure. Favor familiar patterns compatible with the chosen domain and justify exceptional complexity through the actual workload or requirements.
