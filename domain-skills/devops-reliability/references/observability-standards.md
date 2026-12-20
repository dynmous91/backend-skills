# Observability standards and operational coverage

Apply established observability and delivery engineering principles to the actual system, independent of language, deployment platform or monitoring vendor. Observability is the ability to understand runtime behavior from evidence, not the number of tools installed or panels created.

## Establish coverage before selecting tools

Inventory the in-scope services, jobs, infrastructure, data stores, dependencies and delivery/recovery workflows. Map each meaningful operational question to the system component, desired outcome, failure mode, telemetry source, dashboard or diagnostics view, owner and verification method. Include critical business workflows and their terminal outcomes, not just host resources. Reuse existing instrumentation and telemetry sources; add new capabilities only where they answer relevant questions.

Maintain a coverage matrix (in the existing design, monitoring configuration or runbook) with component/process, requirement or operational question, signal and metric definition, source, environment, dashboard location, objective/threshold, owner and verification status. Use explicit coverage statuses: observed and verified, configured but unverified, missing, deferred with rationale and owner, or not applicable with reason. Never substitute illustrative or synthetic data for live production evidence; clearly identify test fixtures or synthetic probes and their environment.

## Adopt established patterns

| Practice | Application |
| --- | --- |
| Google SRE four golden signals | Latency, traffic, errors and saturation, evaluated against actual user outcomes and workloads. |
| RED (Rate, Errors, Duration) | Request- and operation-driven services; distinguish successful operations, expected rejections and failures. |
| USE (Utilization, Saturation, Errors) | Infrastructure and constrained resources such as CPU, memory, storage, network and worker/connection pools. |
| Black-box and white-box monitoring | Independently check external service availability/correctness and diagnose internal causes. |
| SLI/SLO/error budgets | Define a measurable user-facing indicator, objective and evaluation window; alert on meaningful impact or budget burn. Document contractual SLAs separately where present. |
| OpenTelemetry semantic conventions and W3C Trace Context | Standard resource and signal identity and interoperable execution context; use platform equivalents where appropriate. |
| DORA software delivery metrics | Evaluate delivery throughput and instability for a service using actual deployment and incident evidence. |
| Dashboards as code | Reproducible, reviewed and versioned dashboard, data-source and alert configuration. |

Define each SLI's eligible population, good outcome, measurement boundary and window. Establish thresholds from requirements, representative baselines, operating limits and agreed targets; distinguish proposed targets from observed measurements. Do not assume all applications share latency or availability targets. Account for sparse traffic, maintenance windows, partial failures, external probes and missing telemetry.

## Correlate complementary signals

Metrics quantify trends, logs provide event evidence, traces represent execution paths and timing, and deployment/incident events explain changes in context. Correlate across signals using compatible service/environment/instance identity and timestamps, plus request, trace, job, run or deployment identifiers where supported. Map dashboard links or exemplars to actual log or trace evidence using supported backends. Follow the [telemetry metadata guide](telemetry-metadata.md); retain expensive identifiers in logs/traces, not high-cardinality metric labels.

Use the backend-engineering process observability guide for application lifecycle events, business process stages, success/failure, retries and correlation propagation. Collect those events and relevant metrics without doubling emission. Use appropriate spans for cross-service interactions and dependency latency. For single-process or small systems, native logs and metrics may suffice; identify unsupported trace coverage rather than adding a distributed tracing stack solely for a checklist.

Separately account for telemetry reliability: collection success, dropped records, export/scrape failures, lag, stale signals, storage capacity and notification delivery. A monitoring outage must not look like a healthy service.

## Software delivery and operational reliability

Derive delivery metrics from authoritative repository, CI/CD and incident or deployment records. Use current [DORA software delivery performance metrics](https://dora.dev/guides/dora-metrics/) definitions for the in-scope service and time window:

- Change lead time: elapsed time from committed change to production deployment.
- Deployment frequency: production deployment count per period or interval between deployments.
- Failed deployment recovery time: time to recover a deployment that failed and needed intervention.
- Change fail rate: fraction of deployments requiring immediate corrective intervention.
- Deployment rework rate: fraction of deployments that are unplanned responses to production incidents.

Show the denominator, environment, time window, data source and method. Distinguish CI builds from production deployments, and failed deployment recovery from general incident restoration time. Missing incident classification or inadequate history makes the corresponding measure unavailable, not zero. Use service-specific trends to improve processes rather than ranking individuals or incomparable teams.

Where relevant, instrument general incident impact and recovery, backup age/status, last verified restore, actual data loss or recovery time against RPO/RTO, capacity headroom, infrastructure spend, and cost per successful operation. Distinguish measured costs from estimates, show currency, billing window and freshness, and document allocation assumptions.

## Source map

- [Google SRE monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) and [SLO alerting](https://sre.google/workbook/alerting-on-slos/): user-facing symptoms, service objectives and actionable alerts.
- [RED method](https://grafana.com/blog/the-red-method-how-to-instrument-your-services/) and [USE method](https://www.brendangregg.com/usemethod.html): service and resource metric selection respectively.
- [OpenTelemetry semantic conventions](https://opentelemetry.io/docs/specs/semconv/) and [W3C Trace Context](https://www.w3.org/TR/trace-context/): interoperable identity and context.
- [DORA metrics](https://dora.dev/guides/dora-metrics/): delivery performance definitions.
- [Grafana as-code workflows](https://grafana.com/docs/grafana-cloud/learn-and-build/as-code/): reproducible dashboard management.

Verify official documentation for the selected versions and editions when implementing a concrete system. These sources inform the collection's requirements; they do not mandate a specific vendor stack.
