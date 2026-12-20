# Operational dashboard standard

Give authorized CTOs, service owners and operators a usable operational entry point for understanding what is running, its current behavior, business outcomes, resource usage, recent changes, incidents and evidence for diagnosis. Prefer a suitable existing platform (Grafana or an equivalent native/managed UI). Use linked views rather than crowding every signal into a single page. Select coverage from the [observability standards](observability-standards.md) and the actual software architecture.

## Dashboard coverage matrix

Show the applicable categories using real sources; link detailed views where appropriate. Record inapplicable, deferred, missing or unverified coverage explicitly with rationale, and keep it out of any all-healthy summary.

| View | Representative information |
| --- | --- |
| System overview and inventory | System purpose, ownership, environment, service/dependency topology, running versions and instances, overall user-facing health, uptime, active incidents and latest deployment |
| Infrastructure | CPU, memory/swap, filesystem/disk capacity and I/O, network throughput/errors, utilization, saturation, resource limits and headroom |
| Application and API | Traffic/operation rate, completed work, successes/failures, error classes, response duration percentiles, in-flight operations, dependency latency and availability |
| Processes and centralized logs | Searchable structured events with timestamps, severity, component, stage, outcomes/errors, duration and safe execution context; recent failures, retries, progress or last successful job |
| Distributed traces | Request/job paths across services, duration and dependency spans, failure location, trace/log navigation and sampling limitations where applicable |
| Database and storage | Connection pool usage, query latency, slow queries, locks, replication lag, errors and storage or quota; link safe diagnostics |
| Cache | Hit/miss ratio, memory, eviction rates, operation latency and errors |
| Messaging / pipelines | Queue depth, oldest message age, lag/watermarks, throughput, retry and dead-letter counts, data freshness, checkpoint and consumer status |
| Containers / orchestration / runtime | Deployment/replica availability, state, restarts, readiness, CPU/memory usage versus limits, image/revision and relevant runtime health |
| CI/CD and releases | Build/test/deploy outcomes, artifact/version, release history, rollout and rollback, DORA metrics from actual records; link CI and QA-native reports |
| Reliability and recovery | Availability/SLI/SLO and applicable SLA context, error budget, alert states, incident timeline, recovery trends, backup state and last verified restore versus RPO/RTO |
| Security | Authorized operational summaries of authentication failures, access violations, security alerts and remediation; link restricted native evidence rather than exposing it broadly |
| Cost and efficiency | Actual or explicitly estimated infrastructure expenditure, currency and billing period, attributable resource/cost per successful operation, budgets and collection cost |
| Business workflows | Requirement-derived accepted/completed/failed transactions or operations, throughput, retries, correctness, freshness, progress and bottlenecks |
| Telemetry health | Scrape/export and ingestion failures, dropped events, collector status, data latency/freshness, storage/retention capacity, notification delivery and coverage gaps |

Use gauges/rates/distributions and aggregations that match the signal semantics. For percentiles, show the percentile, unit and observation window; don't average unrelated percentiles. Use known denominators for ratios, including success, cache hits and deployment outcomes.

## Operator navigation and metadata

Provide an overview with service/environment filter, time range, refresh behavior, status, SLO or workload indicators, incident/alert summary and current deployment context. Make relevant instance, component, region, version and operation filters available in detailed views if the source supports them. Preserve compatible filters and time windows in links from overview to diagnostics, across metrics/logs/traces and from deployment annotations to CI evidence. Provide dashboard descriptions, tags, links, variable labels, panel descriptions and data links using supported features; make the interface readable without requiring query-language expertise.

For each metric or panel, expose:

- Human-readable name, definition and operational purpose, including the system/process measured.
- Data source/query or linked definition, units, aggregation/window, denominator if relevant, scope/environment and meaningful filtering dimensions.
- Expected baseline or approved target, severity threshold and interpretation when defined; clearly distinguish proposed, configured and observed values.
- Collection/refresh behavior, time range and observation freshness. Explain sampling or delayed billing data where it affects interpretation.
- Owner/access path, related alerts, troubleshooting/runbook or evidence links where applicable.

Place detailed definitions in panel descriptions, tooltips, an accessible metric catalog or linked runbook rather than cramming them onto chart titles. Use the [telemetry metadata guide](telemetry-metadata.md) for actual system identity, signal fields and correlation. Make no-data, disconnected/unknown, stale, degraded and healthy states distinguishable with text as well as color. Zero observed errors differs from no observations. Never fill gaps with dummy or interpolated health values.

## Platform and integration choices

Select components based on the deployment, existing tooling, operator workflows, supported signal types, security and operating budget. See [server monitoring](server-monitoring.md) for detailed choices.

A composable example is application/host exporters and OpenTelemetry SDK/Collector feeding Prometheus metrics, Loki logs, Tempo or Jaeger traces, Grafana dashboards and Alertmanager or equivalent alerting. Use Node Exporter for compatible hosts, cAdvisor or native orchestration metrics for compatible container targets, and suitable database/queue/cache integrations. This is an example, not a required stack. Simpler integrated, managed or platform-native tooling may be a better fit. Evaluate Sentry for application errors, OpenCost for applicable Kubernetes cost attribution, and the existing QA platforms (Allure Report 3, Playwright Reports Server or CI) for actual test artifacts. Do not force every system to adopt all tools.

Keep QA execution/reporting and security findings in their appropriate companion tools. Use matching environment, release, run identifiers and links to correlate evidence with operational telemetry. Do not claim visibility, data ingestion or an execution control exists merely because a link or integration is configured.

## Dashboards and alerts as code

Version dashboards (JSON or supported native definitions), data-source and exporter/collector configuration, queries, recording rules, alert rules, routing and relevant metadata. Use existing provisioning or infrastructure-as-code conventions; prevent drift, preserve stable dashboard identities and protect secrets with managed references instead of exporting credentials. Verify configured edition and version features.

Describe alert trigger, threshold/window, severity, affected service, likely impact, owner, notification route, runbook and recovery condition. Prefer user-impact/SLO signals and actionable resource saturation rather than indiscriminate notification. Annotate deployment changes and incidents from authoritative events where supported. Keep read access least-privileged and any operational action controls separately authorized.

## Definition of Done (authorized monitoring implementation)

Use this checklist for actual acceptance, not just architectural intent:

- [ ] Coverage matrix reflects the actual architecture, business requirements and operational objectives; required signals are mapped to owners, sources and views. Report deferred/missing signals with reason and owner; required omissions block completion.
- [ ] Dashboard or linked views are reachable by authorized operators using the established platform and reference real, correctly scoped runtime telemetry; access instructions and links are recorded.
- [ ] Applicable system, software, deployment and signal metadata are accessible, with meaningful panel definitions, source, units, aggregation, targets, timestamps and freshness.
- [ ] A representative authorized execution changes the expected metrics and produces structured log/trace evidence according to its configured instrumentation; follow the correct service/time/run correlation links end to end.
- [ ] Representative controlled failure, alert and recovery (and notification delivery if authorized) are verified; unknown, missing and stale data cannot be mistaken for success. Record untested conditions without claiming coverage.
- [ ] Environment, service, time and other relevant filters select the intended targets; version/release metadata and native report links match the actual records.
- [ ] Configuration validates and can be reproduced from versioned definitions with protected credentials; query and rule behavior checked in the authorized environment.
- [ ] Retention, sampling, cardinality, cost, overhead, permissions and redaction are addressed and verified to the degree relevant to the risk.
- [ ] Operator runbook and dashboard links describe access, interpretation, triage, escalation and limitations. Report actual verification evidence, gaps and next decisions.

A design-only assignment produces the intended topology, coverage, metadata, access and verification criteria without executing or deploying. For a routine change outside monitoring scope, preserve existing instrumentation and report any newly discovered gaps; do not install or modify shared monitoring without authorization.

References: [Grafana documentation](https://grafana.com/docs/grafana/latest/), [dashboard settings and metadata](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/modify-dashboard-settings/), [metrics drill-down](https://grafana.com/docs/grafana/latest/visualizations/simplified-exploration/metrics/get-started/), [Grafana as-code workflows](https://grafana.com/docs/grafana-cloud/learn-and-build/as-code/), [OpenCost](https://www.opencost.io/).
