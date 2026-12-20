# Telemetry metadata and correlation

Make the runtime context understandable and queryable across platforms. Adopt existing platform schemas and [OpenTelemetry semantic conventions](https://opentelemetry.io/docs/specs/semconv/) where supported. The categories below define information to expose when applicable, not a new naming specification. Include metadata inline, through resource attributes, dashboard variables, service inventory, linked evidence or documentation as appropriate; do not duplicate static data on every event.

## System and deployment identity

| Category | Required context when applicable |
| --- | --- |
| System / service | System or namespace, stable logical service name, business purpose, criticality, owning team, dependencies and runbook |
| Environment | Environment, cloud/platform, region/zone, cluster/namespace or deployment location |
| Running software | Actual application version, build/artifact or image identity, Git revision where available, runtime/framework version when operationally relevant |
| Deployment | Deployment ID, timestamp, rollout/rollback status, previous/current revision, related CI/CD evidence |
| Execution target | Instance, process, container, pod, host or function identity, uptime/restart information |
| Telemetry source | Producing component, collector/exporter, data source, observation and ingestion times or freshness |

Examples of OTel attributes are `service.namespace`, `service.name`, `service.version`, `service.instance.id` and `deployment.environment.name`. Check the version-specific semantic convention for cloud, host, process, container and Kubernetes attributes. Infrastructure tags, repository revision and owner may come from deployment records or a service catalog instead of an application metric. Display actual running identities, including simultaneous versions during rollouts; do not infer production versions from the current main branch.

## Signal-level metadata

| Signal | Context and semantics |
| --- | --- |
| Metric | Stable name; meaning and purpose; instrument type; unit; source; scope and bounded dimensions; aggregation, window and denominator where applicable; real observation times; target and alert rule if defined |
| Log | Event timestamp/timezone; severity; event name/message; service/environment/version; process or operation/stage; outcome; sanitized error type/code and dependency; duration/unit and counts if relevant; request/job/trace and span identifiers when present |
| Trace/span | Actual trace/span IDs and parent/link relationship; operation; service/environment; start/end or duration; status and safe failure context; dependency or protocol when relevant; sampling caveats |
| Deployment / incident event | Event type, occurrence timestamp and scope; artifact or deployment identity; outcome or state transition; approved CI, incident or audit record reference |
| Alert | Rule identity, status, severity, affected target, condition, observed value and unit, threshold/window, onset or recovery time, owner, notification channel and runbook |
| Inventory / cost / QA record | Authoritative source, scope/environment, revision or run ID, timestamp and measured/estimated/unknown status; link to native record |

Use the backend process logging guide for instrumentation of meaningful process boundaries and stable outcomes. Interpret data using the actual application contract: a completed job event does not necessarily prove its output was durably committed unless the event's semantics and validation establish that.

### Illustrative correlated process

A fictional market ingestion service emits a structured completion event and associated operation metrics. The following is illustrative only (not measured telemetry or a mandatory JSON schema):

```json
{
  "timestamp": "2026-01-01T10:00:00Z",
  "severity": "INFO",
  "service.name": "market-data-collector",
  "service.version": "1.0.0",
  "deployment.environment.name": "test",
  "event": "market_data.persist.completed",
  "operation": "persist_market_data",
  "run_id": "example-run-42",
  "trace_id": "0123456789abcdef0123456789abcdef",
  "span_id": "0123456789abcdef",
  "outcome": "success",
  "duration_ms": 42,
  "records_processed": 120
}
```

A duration histogram and completed-record counter can aggregate across bounded service, environment, operation and outcome dimensions. An authorized operator should be able to inspect the corresponding log and trace (if collected) using a run identifier, supported exemplar or time- and service-scoped search. Propagate context through HTTP/RPC, workers and messaging with supported mechanisms; never invent an ID or a trace when no such evidence exists. Keep the metric, event and business outcome definitions consistent across instrumented components.

## Cardinality, privacy and telemetry integrity

- Use bounded metric dimensions appropriate to each backend and expected scale. Keep trace IDs, request/job IDs, arbitrary URLs, user identifiers, error messages and other unbounded attributes out of ordinary metric labels and log index labels where they create cardinality risk. Use normalized operation names, safe structured fields, exemplars or trace/log searches instead.
- Inspect attributes, resource names, error details and diagnostic payloads before collection and export; redact tokens, credentials, personal or confidential data. Use approved access, network controls, retention and field-level restrictions where supported. Preserve required audit evidence separately; operational logs are not its substitute.
- Budget instrumentation overhead, collection intervals, storage, query cost and retention. Configure sampling, limits and backpressure deliberately, document their effect on coverage, and distinguish sampled traces from complete metric counts.
- Synchronize clocks where possible, display timezone and time boundaries, and use consistent units. Distinguish event time from observation/ingestion time. Never show stale observations as current or assume absence of an event means success.
- Verify metadata comes from authoritative runtime/configuration/CI sources and that links resolve to matching evidence. Document missing or unavailable attributes, gaps and protection constraints rather than fabricating metadata.

References: [OpenTelemetry service attributes](https://opentelemetry.io/docs/specs/semconv/resource/service/), [deployment attributes](https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/), [log data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/), [Prometheus metric naming and labels](https://prometheus.io/docs/practices/naming/), [W3C Trace Context](https://www.w3.org/TR/trace-context/).
