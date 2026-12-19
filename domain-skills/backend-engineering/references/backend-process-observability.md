# Backend process logging and runtime observability

Instrument backend applications so an authorized operator can understand what is running, what it is doing, why it is doing it, whether it succeeded, where it failed, and how long it took. Design telemetry from business requirements, process analysis, system architecture, workload, and operator questions rather than adding print statements or speculative metrics. This collection applies established structured logging, distributed tracing, and SRE practices; it does not define a new telemetry standard.

## Process-to-telemetry design

Identify each in-scope meaningful execution path, its entry point, stages, dependencies, side effects, terminal outcomes, and likely failure modes. Map approved business/use-case references or analysis sections to process names and meaningful telemetry. Reuse existing instrumentation and add missing business context. Define what each signal helps verify, its emission point, required fields, access, and retention.

| Process boundary | Observe when applicable |
| --- | --- |
| Service lifecycle | Startup, readiness or dependency initialization, configuration version (non-sensitive), shutdown or interrupted startup. |
| HTTP/RPC/API requests | Accepted request, normalized route or operation, authorization/validation outcome as relevant, completion status, latency, failures. Reuse framework access logging/tracing; do not duplicate it in every handler. |
| Business use cases | Meaningful decisions or state transitions, accepted/rejected/skipped outcomes and safe reason codes, completion after required effects. |
| Persistence and transactions | Material transaction or batch outcome, rollback, conflict, timeout, affected counts when useful; use dependency spans or slow-query diagnostics rather than logging every SQL statement. |
| External integrations | Safe logical dependency/operation name, success/failure, duration, timeout, retry, fallback, rate limiting, circuit state where relevant. |
| Jobs, queues and scheduled processes | Dispatch/acceptance, start, attempt, meaningful progress, completion, cancellation, failure, dead-letter or recovery. Distinguish work scheduled from work performed and committed. |
| Data pipelines, streams and exports | Batch/run/checkpoint identity, source freshness, accepted/rejected/processed counts, lag or watermark, output publication and partial outcomes; aggregate high-volume events. |

For long-running jobs, emit meaningful stage/progress updates or bounded heartbeats with last observed activity. Only report percentages when the total work is known and actual progress can be measured; otherwise report elapsed time, stage, counts or checkpoint. If the process crashes before emitting a terminal event, use external health/watchdog signals, leases, timeouts or durable job status as appropriate. A log entry alone is not authoritative proof of business state or a recovery mechanism.

## Structured event and context conventions

Use a standard logger for the language/runtime, reusing a consistent configuration and request/job-scoped context. Prefer structured records (e.g. JSON in production) with readable messages for humans and stable fields for querying. Follow existing platform or OpenTelemetry semantic conventions rather than forcing these illustrative field names.

| Field category | Information |
| --- | --- |
| Event identity | Timestamp with timezone (typically UTC), severity, stable event name such as `market_data.refresh.completed`, useful message. |
| Execution context | Service/component, normalized operation/use case, environment, deployment version or instance when useful. |
| Correlation | Request/correlation ID or job/run/message ID; trace and span IDs when present; causation or attempt context for relevant asynchronous work. |
| Process state | Stage/action, outcome, safe reason code, meaningful state transition or progress counts where applicable. |
| Performance | Elapsed duration with explicit unit, resource or workload counts where meaningful. Use monotonic clocks for elapsed timing. |
| Error information | Stable error type/code, safe explanation, relevant dependency, retryability/attempt, and sanitized exception context at the responsible boundary. |
| Business context | Approved non-sensitive references needed to interpret the outcome, including process or requirement identifiers if useful. Keep static mappings in documentation when emission adds unnecessary volume. |

Propagate context through middleware, service calls and asynchronous execution with the runtime's context mechanism. For distributed tracing, prefer interoperable propagation (e.g. W3C Trace Context) through supported HTTP/RPC and message carriers, respecting trust boundaries and span linkage for asynchronous work. Validate or replace untrusted identifiers, avoid using correlation IDs for authorization, and do not put secrets or sensitive personal data in propagation baggage. Preserve correlation across retries; distinguish separate attempts from duplicate deliveries and new executions. Never fabricate trace IDs or claim a trace exists when tracing is not configured.

## Logging levels and noise control

- **DEBUG/TRACE:** diagnostic details useful during investigation; controlled by configuration, normally disabled or sampled at production volumes.
- **INFO:** meaningful accepted/started, state/progress, completed or expected outcome events. Avoid repetitive logs for high-rate successful operations when access records, spans, counters or batch summaries already provide sufficient evidence.
- **WARN:** unexpected but tolerated degradation, retry, fallback, or approaching resource limit where investigation may be warranted; do not treat every expected business rejection as a warning.
- **ERROR:** failed operations or dependencies requiring diagnosis, with a useful reason and sanitized exception information; report at the responsible boundary rather than logging the same exception at every layer.
- **FATAL/CRITICAL:** an unrecoverable service/process condition, if supported by the selected logger. Do not exaggerate normal operation failures into service crashes.

Use stable fields rather than interpolating arbitrary user input into event names, and use the native logger's formatting/encoding to prevent forged or multiline record injection. Keep production severity and verbosity configurable. Use bounded buffering, rate limits, aggregation or sampling based on event volume and diagnostic value; retain important failure and required audit evidence according to the agreed policy. Do not let a blocked sink unexpectedly stall business execution or exhaust memory/disk; define telemetry failure behavior, and respect separately required durable audit guarantees. Avoid duplicate emissions and measure instrumentation overhead at relevant workload. Never log credentials, tokens, session secrets, unredacted personal data, private request/response bodies, raw sensitive SQL parameters, or confidential payloads by default. Restrict access and retention, sanitize errors, and test redaction before exporting. Operational logs are not a substitute for security/business audit trails.

## Metrics, traces and accessible inspection

Use complementary signals according to the workload: logs provide contextual event evidence; metrics summarize runtime behavior; traces describe execution relationships and timing. Derive targets, units, scopes and measurement windows from requirements, baseline, workload and agreed service objectives. Do not invent service-level promises.

| Question | Example measurements (select applicable) |
| --- | --- |
| Is the process succeeding? | Started/completed/failed counts or rates, success ratio, retries, rejected/skipped counts, error classifications. |
| How long and how much work? | Latency/duration distributions including tail percentiles, throughput, items processed per time, downstream latency. |
| Is work waiting or stuck? | In-flight work, queue depth and oldest age, worker lag, checkpoint age, last successful run, timeout/failure rate. |
| Is the system healthy and efficient? | Availability or correctness, CPU/memory, connection pool saturation, constrained resources, telemetry throughput and dropped events. |
| Does it meet its business purpose? | Workload-specific signals such as data freshness, successful publication, completeness, discrepancies or processing delay. |

Use bounded metric dimensions (e.g. normalized operation and outcome); do not use request IDs, arbitrary URLs, user IDs or error strings as metric labels. Correlate individual executions through logs/traces and supported metric exemplars instead. Use existing service metrics or appropriate external observations when they already answer the question.

For a simple process, structured stdout/stderr with a documented live-tail command may be enough. Select native logging libraries idiomatically (e.g. Python logging/structlog, Node.js Pino/Winston, Go slog, Java SLF4J with Logback, Rust tracing), not one mandatory stack. For larger or distributed systems, consider OpenTelemetry SDK/auto-instrumentation and Collector, existing managed services, or an established stack such as Grafana with Loki for logs, Tempo/Jaeger for traces and Prometheus for metrics. Verify version compatibility, supported signals, integration effort, retention, access, and operating costs in official documentation. Do not install unrelated infrastructure for a routine code edit.

Give authorized operators a reproducible way to view current and historical process evidence: existing log console or native UI, live-tail/filter commands, correlation-ID searches, and relevant metrics/trace links. Where operational monitoring is in scope, use the `devops-reliability` skill and its server monitoring guide for a reachable dashboard, actionable signals, drill-down, alerts and ownership. Prefer existing tooling instead of a custom monitoring UI. Document the actual access instructions in the project README/runbook, including environment and limitations. Keep sensitive telemetry private.

## Illustrative correlated execution

A fictional market-data refresh job might emit these JSON log lines when the approved use case needs freshness and retry diagnosis. They are examples, not observed runtime output or a mandatory schema. Use the actual configured logger, field names, requirements, and process semantics.

```jsonl
{"timestamp":"2026-01-01T10:00:00.000Z","level":"INFO","service":"market-data","event":"refresh.started","run_id":"example-run-42","exchange":"example","attempt":1}
{"timestamp":"2026-01-01T10:00:00.250Z","level":"WARN","service":"market-data","event":"source.fetch.retry_scheduled","run_id":"example-run-42","attempt":1,"reason":"upstream_timeout","duration_ms":250}
{"timestamp":"2026-01-01T10:00:01.320Z","level":"INFO","service":"market-data","event":"source.fetch.completed","run_id":"example-run-42","attempt":2,"record_count":12,"duration_ms":70}
{"timestamp":"2026-01-01T10:00:01.350Z","level":"INFO","service":"market-data","event":"refresh.completed","run_id":"example-run-42","persisted_count":12,"duration_ms":1350,"outcome":"success"}
```

All records belong to the same run. A final failure would have an explicit failed outcome and safe reason instead of falsely reporting completion. The completion event follows the successful required persistence effect. A live-tail filter or log query for the run identifier makes the sequence discoverable; correlated spans can add dependency timing when tracing is available.

## Verification and definition of done

For implemented or materially changed processes:

- Enumerate the in-scope process paths and identify what instrumentation covers each; explicitly report uncovered paths or deferred work.
- Execute representative success, business rejection, dependency failure, retry and cancellation/timeout scenarios as relevant. Inspect real emitted events; verify meaningful outcomes and error context, correct durations/counts and correlation through boundaries including concurrent requests or jobs where applicable. Verify log levels and avoid duplicate success/error logging.
- Confirm logs are visible at the documented destination and searchable/filterable by a relevant operation and safe correlation ID. If metrics/traces are configured, verify actual collection, freshness, dimensions, drill-down and linkage rather than merely testing that an endpoint exists. Distinguish test-captured output from deployed telemetry.
- Test sensitive-field redaction and untrusted input handling. Check that telemetry failure, volume or sampling does not silently undermine required evidence or business reliability. Measure relevant overhead/throughput when warranted by the workload; report actual values separately from targets.
- Update operational/developer documentation with process/event meanings, relevant metrics, real access instructions, configuration, example filters, and verification results. Do not claim deployed access or dashboards that have not been verified. For design-only work, specify the proposed instrumentation and validation plan without executing or deploying anything.

## Established foundations and references

- [OpenTelemetry observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) and [signals](https://opentelemetry.io/docs/concepts/signals/) — complementary instrumentation for logs, metrics, traces.
- [OpenTelemetry context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) and [W3C Trace Context](https://www.w3.org/TR/trace-context/) — interoperable correlation across execution boundaries.
- [OpenTelemetry logs data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/) — structured records and trace correlation.
- [Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — latency, traffic, errors and saturation; actionable monitoring.
- [Prometheus instrumentation practices](https://prometheus.io/docs/practices/instrumentation/) — workload metrics and useful bounded labels.
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — event design, sensitive data exclusion, and secure logging.

The process coverage table, event conventions, and verification gate are collection-specific applications of these established practices, not claims of compliance with every cited standard.
