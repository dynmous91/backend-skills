# QA automation and monitoring

Use this guide for automated functional, integration, performance, resilience, and regression testing. Start with the business problem, system analysis, design decisions, architecture, data and service contracts, and agreed acceptance criteria. Scale the automation and results interface to the study case and required evidence.

## Trace the study case to tests

Derive scenarios from user journeys, business rules, state transitions, interface guarantees, dependencies, architecture boundaries, and expected operating conditions. Identify the applicable functional and quality requirements, proposed performance targets, baseline, and release criteria. Record known gaps or assumptions and resolve decision-critical targets with the user.

| Business requirement or design decision | Critical behavior or risk | Automated scenario and workload | Expected outcome or metric threshold | Actual result and evidence |
| --- | --- | --- | --- | --- |

For example, an order submission service may require correct persisted order state and payment reconciliation under concurrent submissions. Test the actual request and state workflow, then measure successful operation throughput, latency, error rate, and resource use with a representative workload. A data pipeline instead needs freshness, deterministic transformations, reconciliation, replay, and processing efficiency. Apply the metrics that express the domain's guarantees.

## Select domain-specific metrics and workloads

| Study case | Representative software metrics and checks |
| --- | --- |
| Backend API or transactional service | Request and end-to-end latency (p50/p95/p99), successful throughput, error rate, concurrent users, transaction correctness, resource utilization, dependency saturation, recovery |
| Data engineering | Freshness or lag, throughput, batch duration, data completeness and quality, reconciliation differences, replay or backfill behavior, source or warehouse load, cost per processed unit |
| Streaming or concurrent systems | End-to-end message latency, processing and delivery rate, dropped or duplicate events, ordering and freshness, backlog, CPU and memory, reconnect and recovery |
| AI or ML system | Task quality and accuracy against an evaluated baseline, successful-task latency and throughput, failure rate, model/provider and resource cost, relevant safety and robustness checks |
| Frontend or mobile | Task completion, business result correctness, interaction and render latency, layout stability, error recovery, accessibility, network and device behavior |
| DevOps or infrastructure | Build and deployment duration, service health, capacity headroom, startup, availability, restore and recovery time, configuration correctness, cost, and deployment verification |

Define metric units, measurement boundaries, denominators, workload and data volume, concurrency or arrival rate, network and environment assumptions, and collection method. Set thresholds using confirmed requirements, a measured baseline, service objectives, and performance or resource budgets. Keep proposed targets distinct from observed results. Ensure a fast failed request does not artificially improve reported successful-work latency or throughput.

Choose the load profile from the actual architecture and usage: a baseline check for comparison, expected load to validate the operating targets, peaks or bursts for capacity and graceful degradation, and sustained load or bounded recovery tests when duration or dependency failures are significant risks. Record warm-up, steady measurement intervals, repetitions, run duration, dataset and input distribution, and test generator capacity. Compare candidates under equivalent conditions. Execute workload and fault tests only against authorized environments with suitable test limits.

Correlate client-observed outcomes with relevant application and resource telemetry, such as service-request metrics, database latency or contention, queue depth, throughput, CPU, memory, and network saturation. Distinguish application behavior, environment constraints, and instrumentation or load-generator overhead. Verify final state and business outcomes after stress, retries, or interruptions when data integrity matters.

## Automate the QA workflow

Build reproducible scenario definitions, fixtures, workload parameters, setup/reset procedures, and target configuration in the project's test conventions. Exercise normal entry points, representative inputs, and the required normal, boundary, concurrency, failure, recovery, and regression paths. Use controlled fixtures or mocks when isolating a component, and real service integration when validating end-to-end behavior.

Use the appropriate native runner for functional tests and a suitable load or measurement tool for performance. Automate thresholds and acceptance checks where possible. Capture unique run identifiers, tested revision, timestamps, target environment, workload parameters, tool versions, scenario outcomes, raw metrics or artifacts, and relevant logs or traces. Export structured results and process exit status for CI or follow-up checks. Distinguish skipped, blocked, interrupted, or invalid runs from complete successful verification.

Use `devops-reliability` for delivery workflow and telemetry configuration. Integrate appropriate checks into the existing CI workflow or provide reproducible local or scheduled commands. Make test targets explicit, protect credentials and sensitive test payloads, and use separate test data or recovery mechanisms where the workflow changes state.

## Choose testing and observability tools

Compare tool candidates based on the system protocol, workload model, platform, language, existing automation, measurement accuracy, required observability, ease of operation, and cost.

| Capability | Candidate approaches |
| --- | --- |
| Unit, component, integration, and contract tests | Existing language-native runners and framework test utilities, API or message-contract harnesses, supported container test fixtures and controlled dependency doubles |
| Browser and mobile E2E | Playwright, Cypress, native mobile test frameworks, or existing automation when they fit the user workflow and device coverage |
| Load and service performance | Grafana k6, Locust, JMeter, Gatling, ecosystem-native benchmarks, or specialized protocol-aware tools. Compare support for the workload, thresholds, distributed load generation, and evidence requirements. [k6 thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [Locust](https://docs.locust.io/en/stable/) |
| Data and AI verification | Native data-quality and model-evaluation tools, domain-specific fixtures, protocol-aware benchmarks, and repeatable reconciliation or evaluation suites |
| Software telemetry and profiling | Existing application metrics, native profilers, OpenTelemetry, Prometheus, platform-native observability, traces or structured logs and appropriate resource measurement |
| Test reporting and monitoring UI | Existing CI result view, Playwright HTML report, Allure Report, k6 result exporters or dashboards, Locust web UI, Grafana, or an existing managed test monitoring platform. [Playwright reporters](https://playwright.dev/docs/test-reporters) · [Allure](https://allurereport.org/docs/) · [k6 results output](https://grafana.com/docs/k6/latest/results-output/) · [Grafana dashboards](https://grafana.com/docs/grafana/latest/visualizations/dashboards/) |

Select only the components needed for the actual workflow. Prefer integrating an existing reporter or monitoring interface if it satisfies the business and engineering questions. Build a custom interface when the existing toolchain cannot represent the required test outcomes or monitoring workflow effectively.

## QA results dashboard

For a reusable automated testing or performance workflow, make results available through an accessible browser interface. Choose a built-in report, a served dashboard, or an integrated CI and telemetry view appropriate to the required live and historical visibility. Long-running tests may need live progress and metric updates, while shorter suites can use generated results with drill-down. Keep reports linked to the same source of truth and run identifiers as the automation.

Design the useful views around these questions:

- **Execution status:** Which scenario or suite is running, queued, completed, skipped, or failed? Show progress where the runner can determine it, run duration, timestamp, revision, environment, and workload configuration.
- **Quality outcome:** Which acceptance criteria passed or failed? Show test counts and denominators, failures by scenario or business requirement, threshold status, and links to relevant evidence.
- **Performance and resources:** Show relevant latency percentiles, successful throughput, error rate, concurrency or lag, CPU or memory, and domain-specific metrics with units, target or threshold, and time window. Use appropriate time-series views for live monitoring, and summary or distribution views for completed runs.
- **Comparison and diagnosis:** Compare representative runs using consistent conditions and display the baseline, regression or improvement, significant differences in workload or environment, and useful logs, traces, screenshots, or result artifacts. Label unavailable measurements and incomplete evidence. Protect secrets and private data in the interface and artifacts.

Keep the UI understandable and accessible, with meaningful labels and units, filters or search where useful, and threshold status visible through text or symbols in addition to colors. For custom UI, apply `frontend-engineering` and the domain's business flow. Use actual automation output as the source of results. Prevent an outdated dashboard from appearing to represent a currently running or completed test. Do not label generated sample metrics as measured results.

Verify that an authorized stakeholder can open the report or dashboard, select or identify a run, understand its outcome, inspect a relevant metric or failure, and reach supporting evidence. Check live updates when the implementation promises them. Provide the actual local URL, report path, CI artifact or approved hosted dashboard, together with the commands or instructions to generate and view results. Keep access within the authorized project or environment.

## Interpret and report

Explain the result in terms of the study case and agreed acceptance criteria. Report actual measurements with workload and environment conditions and compare to agreed thresholds or relevant baselines. Identify significant bottlenecks, functional failures, limitations, and uncovered risks with their evidence. Link the accessible results interface and raw evidence when available. Recommend the release or engineering decision supported by the verified findings and record any necessary follow-up validation.
