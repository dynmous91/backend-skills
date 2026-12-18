# Server monitoring patterns and open-source tools

Use this guide for server, application, container, infrastructure, and service monitoring. Start with the study case, deployment architecture, user-facing service objectives, workload, target environment, operating budget, and the questions operators need to answer. Define what must be observed, the expected collection interval and freshness, alert expectations, and which dashboards must be accessible.

## Common operational monitoring patterns

| Pattern | Purpose and signals |
| --- | --- |
| Four golden signals | Observe relevant latency, traffic, errors, and saturation from the user and system perspective. Use a meaningful service objective and representative workload. |
| RED method | For request or operation-based services, observe rate, errors, and duration. Distinguish successful work, failures, and relevant request classes. |
| USE method | For resources such as CPU, memory, disks, network, connection pools, and worker pools, observe utilization, saturation, and errors. Identify which resource limits completed work. |
| Black-box monitoring | Observe the external availability, response correctness, response time, and relevant endpoint or certificate status using authorized probes. |
| White-box observability | Gather service and dependency metrics, structured logs, and distributed traces where they help diagnose failures and understand workload behavior. |
| SLO-based alerting | Alert on meaningful user impact or error-budget consumption, with supporting infrastructure or capacity alerts. Define thresholds, time windows, ownership, and actionable recovery steps. |

Select applicable methods using architecture and operating objectives. Use consistent metric dimensions, units and time windows, and label missing or stale telemetry. [Google SRE monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/).

## Recommended dashboard views

Keep the first view understandable to the operator. Provide details by environment, service, host or instance, and time range where appropriate. Use applicable views and metrics that reflect the actual server and application behavior.

| View | Representative information |
| --- | --- |
| Service overview | Availability, health, uptime, request or operation rate, success/error rate, response latency, and active alerts |
| Server resources | CPU utilization and load, memory and swap, disk capacity, filesystem and I/O behavior, network traffic and errors, and resource saturation |
| Processes or containers | Running instances, restarts, health/readiness, resource use versus limits, and relevant version or deployment identity |
| Application and dependencies | Critical API or job throughput, latency percentiles, error rates, queue lag, database or external-service latency, and relevant business outcomes |
| Availability and recovery | External probe status, missing or stale data, incident timeline, time to recovery where measured, and applicable SLO or error-budget status |
| Diagnostics | Useful time-correlated log entries, traces, dependency context, and links to investigation evidence or runbooks |

Provide overview status, charts or trends, active alerts, and drill-down where needed. Show units, time window, source or environment, last updated time, and threshold or target. Distinguish a healthy service from an unavailable monitoring target or missing data. Use clear labels, readable charts and status text, and accessible interaction. Keep display refresh rates appropriate to telemetry resolution and overhead.

## Open-source and self-hosted tool choices

Choose by signal types, number and type of targets, operating team, desired UI, retention and query workload, and available infrastructure. The following projects have open-source or community offerings. Verify the selected edition's current license, local dashboard availability, and the features needed for the deployment. Account for compute, storage, maintenance, backup, and security costs when self-hosting.

| Tool or stack | When to consider it |
| --- | --- |
| **Prometheus + Grafana OSS** | Composable metrics monitoring with rich multi-source dashboards. Use appropriate exporters such as Node Exporter for compatible host metrics, application instrumentation, and relevant platform collectors. Add Alertmanager or an existing alert router where needed. [Prometheus](https://prometheus.io/docs/introduction/overview/) · [Node Exporter](https://prometheus.io/docs/guides/node-exporter/) · [Grafana OSS](https://grafana.com/oss/grafana/) · [Alertmanager](https://prometheus.io/docs/alerting/latest/alertmanager/) |
| **Zabbix** | Integrated server, network, and infrastructure monitoring with a web interface, monitoring templates, and alerting. Consider when operators benefit from an integrated monitoring system. [Zabbix](https://www.zabbix.com/features) |
| **Netdata Agent** | Detailed real-time host and application metrics for rapid diagnosis, where the required dashboard and features are available in the selected self-hosted edition. [Netdata](https://github.com/netdata/netdata) |
| **Uptime Kuma** or **Prometheus Blackbox Exporter** | Endpoint and service availability checks. Consider Uptime Kuma for a ready-to-use status interface, or an exporter when an existing metrics stack provides dashboards and alerting. [Uptime Kuma](https://github.com/louislam/uptime-kuma) · [Blackbox Exporter](https://github.com/prometheus/blackbox_exporter) |
| **VictoriaMetrics** | Metrics ingestion and time-series storage when retention, ingestion volume, query needs, or resource efficiency justify evaluating another backend. Combine with compatible dashboards where necessary. [VictoriaMetrics](https://docs.victoriametrics.com/) |
| **LibreNMS** | Network-device-focused monitoring, including SNMP-managed infrastructure, when switches, routers, and their traffic or port status are in scope. [LibreNMS](https://www.librenms.org/) |
| **Grafana Loki / OpenObserve / VictoriaLogs** | Centralized log or observability backends when the service requires searchable operational logs or broader signal correlation. Evaluate storage, indexing, query needs, and data access. [Loki](https://grafana.com/docs/loki/latest/) · [OpenObserve](https://github.com/openobserve/openobserve) · [VictoriaMetrics docs](https://docs.victoriametrics.com/) |
| **OpenTelemetry + Jaeger or a compatible tracing backend** | Standardized collection and distributed trace visualization when multi-service request paths, latency, or dependency debugging need trace evidence. [OpenTelemetry](https://opentelemetry.io/docs/concepts/) · [Jaeger](https://www.jaegertracing.io/docs/latest/) |

Examples of practical combinations include a host-metrics dashboard and endpoint availability monitor for a small deployment, or host and application exporters plus metric storage, dashboards, and alert routing for multiple services. Add logs and tracing when the diagnostic questions justify them. Existing organization monitoring and native platform metrics may already provide the required coverage.

## Monitoring architecture and configuration

Establish the data flow from hosts, services, probes and dependencies through collection or instrumentation, storage or query backends, dashboard, alert evaluator, and notification channel. Choose the components required by the operating model. Keep target identity and environment dimensions consistent across signals. Where feasible, monitor the monitoring system itself, including collection gaps, storage capacity, stale data, and alert delivery health. Consider the failure boundary between the monitored service and its monitoring system.

Configure collection intervals, target discovery, scrape or export access, retention, labels and cardinality, sampling, aggregation, and query cost. Version reusable dashboard definitions, data-source configuration, alerts and provisioning where the tools support them. Use approved identity, network restrictions, TLS where appropriate, least privilege, and redaction. Keep dashboards and metrics endpoints accessible to authorized operators and avoid exposing credentials or sensitive payloads.

Define meaningful alerts with severity, condition, unit, time window, relevant target, likely impact, owner, notification route, and runbook. Avoid alerting on every transient resource fluctuation without an actionable condition. Set thresholds from service objectives, resource budgets, baseline and workload characteristics. Test a representative alert and recovery signal in a controlled scope and confirm notification delivery if authorized.

## Verify and hand off

For authorized implementation, start or deploy the selected monitoring components in the intended environment. Verify that targets are identified correctly, the dashboard shows actual fresh telemetry, expected metric units and values are reasonable, a representative workload or operation changes the relevant indicators, and active alerts or missing-data states are understandable. Evaluate collection overhead and retention cost where material.

Provide the actual authorized dashboard URL or local launch/access instructions, environment, credentials or access mechanism through approved channels, and relevant data-source and configuration locations. Link alerting or diagnosis procedures and document any planned or unavailable signal. For a design-only assignment, deliver the selected monitoring topology, dashboard and metrics design, anticipated operating cost, and verification criteria in the agreed design scope.
