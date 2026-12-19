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
| Test reporting and monitoring UI | Allure Report 3, Playwright Reports Server, Playwright HTML report and UI Mode, existing CI result views, k6 dashboards or exporters, Locust web UI, Grafana, or an existing managed platform. [Playwright reporters](https://playwright.dev/docs/test-reporters) · [Allure](https://allurereport.org/docs/) · [k6 results output](https://grafana.com/docs/k6/latest/results-output/) · [Grafana dashboards](https://grafana.com/docs/grafana/latest/visualizations/dashboards/) |

Select only the components needed for the actual workflow. Integrate established tools and their supported reporters, adapters, plugins, and dashboards before considering bespoke UI development.

## Integrate existing QA reporting platforms

| Tool | Prefer when | Integration boundary |
| --- | --- | --- |
| [Allure Report 3](https://allurereport.org/docs/v3/) | Rich, understandable test documentation and results across supported languages and frameworks | Use the native framework adapter, generate HTML reports, and persist supported history. Configure descriptions, labels, steps, links, parameters, and attachments; verify the installed adapter exposes the required fields. |
| [Playwright Reports Server](https://github.com/CyborgTests/playwright-reports-server) | Self-hosted, centralized Playwright report storage, merged runs, historical analytics, and flaky-test investigation | Publish supported Playwright reports through the documented upload workflow. Preserve the native report details and verify which metadata is visible or searchable in the server. Do not assume it runs tests itself. |
| [Playwright UI Mode](https://playwright.dev/docs/test-ui-mode) and [HTML reporter](https://playwright.dev/docs/test-reporters) | Interactive execution, filtering and debugging, or a lightweight per-run report | Use UI Mode for run/debug and the HTML report for results and trace drill-down. Use persisted artifacts or an additional reporting platform when cross-run analytics are needed. |
| k6, Locust, Grafana and existing observability tools | Load testing, application telemetry, resource monitoring, or domain-specific metrics that a test reporter does not collect | Correlate the measured values and dashboards with the same run ID and environment; link evidence rather than inventing metrics or duplicating instrumentation. |

Allure Report 3 is the preferred general-purpose reporting candidate, not a mandated test runner or language. Playwright Reports Server is a complementary candidate for Playwright projects with shared historical reporting needs. Choose one or combine complementary tools only when their benefits justify operating them. Avoid adding a new frontend application, database, or reporting API just to reproduce established functionality. If the available integrations cannot satisfy an essential requirement, identify the gap, compare supported extensions or other platforms, and request approval before custom UI work.

### Self-service QA execution

Treat the CTO and authorized QA stakeholders as operators, not just report readers. The dashboard workflow must support selecting, starting and rerunning existing automated tests without editing code, using a terminal, or requesting an agent to run them. Prefer a single UI with native execution controls or supported integration. Allure Report 3 and Playwright Reports Server are reporting candidates; do not treat report viewing or uploading as test execution. Use an established execution UI or CI system where an existing reporter lacks run controls, link it directly from the reporting dashboard using supported configuration, and link the resulting run back to its report. If the tool cannot provide same-dashboard execution and the workflow needs a separate linked console, explain the tradeoff and confirm that fallback with the user before implementation. Do not build a new frontend or execution engine without explicit approval.

| User capability | Acceptance criterion |
| --- | --- |
| Select tests | Browse meaningful test/suite names and descriptions; select supported suites, individual tests, tags or scope (e.g. smoke, regression, integration, E2E, performance). |
| Configure and launch | Choose from approved environments, revisions and bounded workload parameters where applicable. Show the target and scope before starting a predefined job. |
| Monitor | Display the assigned run ID, queued/running/completed/failed/cancelled status, progress and logs where available; link to the active CI job or runner when needed. No fictional progress. |
| Control and rerun | Allow rerunning the same suite or failed tests where the runner supports it, and cancel an active run where supported and safe. Clearly label unsupported actions. |
| Review results | Automatically publish a report even for failed tests, including the selected scope, actual test metadata, measured metrics, evidence and run history. Navigate directly between execution and matching results. |

For tool selection, prefer the project's existing execution platform. Examples: [Playwright UI Mode](https://playwright.dev/docs/test-ui-mode) for interactive browser-test execution, [GitHub Actions manual workflows](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) for predefined CI jobs using `workflow_dispatch`, or open-source [Jenkins parameterized pipelines](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/#handling-parameters) for self-hosted, multi-language test execution. Other established CI or test orchestrators are valid when they provide the same capabilities. Integrate native runners and reporters instead of binding this pattern to a particular language.

Use role-based access or equivalent runner authorization: distinguish viewer, authorized test operator, and administrator. Never expose arbitrary shell commands, unrestricted targets, credentials, or unsafe workload inputs through the UI. Restrict environments and parameters, apply timeouts and concurrency limits, isolate test data, and record who initiated a run, its configuration and timestamps. Execute only within approved environments and obtain separate authorization for production, destructive, fault-injection or significant load tests. Read-only access must not imply permission to execute.

Verify the full workflow using an authorized representative test: open the dashboard, choose a known suite, launch it via its browser control, observe the actual run, open the correctly correlated report and rerun from the UI. Verify that unauthorized users cannot launch jobs, failures remain visible, and publication errors or interrupted runs are not mistaken for passing tests. If cancellation or failed-test-only reruns are advertised, test them. Record the dashboard URL, required permissions, how to launch and rerun, and any feature limitations.

### Document what every test verifies

Use meaningful test titles and maintain stable test-case identifiers in versioned test definitions or linked specifications. Attach metadata through the runner's native API, supported reporter configuration, or a linked specification; make the following information accessible from a test result:

| Metadata | Required context |
| --- | --- |
| Identity and traceability | Stable test-case ID, business requirement or risk reference, feature/module, meaningful test title |
| Objective and scope | What is being verified, why it matters, test level (unit, integration, contract, E2E, performance, etc.), scenario type and risk/severity |
| Preconditions and inputs | Relevant setup, fixture or workload, target environment, safe parameters |
| Scenario and acceptance | Business-oriented steps, expected outcome and applicable measurable threshold |
| Execution and evidence | Actual observed outcome, status, duration, retry/attempt context, error details and relevant screenshot, trace, log, metric or artifact |
| Run context | Unique run ID, timestamp, revision/branch, environment, relevant tool versions, configuration and workload |

Use explicit tags, labels, annotations, links, and named steps instead of relying on filenames or vague test names. Register static metadata before setup or early failure where the adapter permits it. Keep sensitive inputs and artifacts redacted. Use [Allure Playwright metadata and steps](https://allurereport.org/docs/playwright-reference/) or [Playwright annotations](https://playwright.dev/docs/test-annotations) where appropriate; use equivalent mechanisms in other ecosystems. Verify the displayed detail, not just the presence of metadata in source code.

For example, a test titled `CHECKOUT-014 | Duplicate payment request creates only one order` links the idempotency requirement, defines a repeated submission with the same key, expects one persisted order and one payment, and reports the actual assertions and relevant sanitized evidence. This is an illustrative test specification, not a measured result.

### Make execution and evidence reproducible

- Use version-pinned supported packages or images, official adapters and upload instructions; avoid building a separate execution engine. Provide a repeatable browser-based execution entry point and documented local/CI commands for maintenance and troubleshooting. For browser tests, offer the existing runner's interactive UI when useful (e.g. `npx playwright test --ui`).
- For Allure 3, configure the native adapter to produce isolated run results, then generate/open the report according to the [Allure 3 generation guide](https://allurereport.org/docs/v3/generate-report/). Preserve history across runs using the supported [Allure 3 history configuration](https://allurereport.org/docs/how-it-works-history-files/); do not mix stale raw results into a new run. For Playwright, use the [Allure adapter](https://allurereport.org/docs/playwright/) and/or the native reporter required by the reports server. Verify version compatibility before installation.
- For a shared Playwright Reports Server, follow the repository's deployment and upload documentation. Persist report storage, configure authentication before exposing the service, and define retention. Publish the run even when tests fail so evidence remains available; preserve the original test exit status and signal publication failures separately.
- Record tool choices, setup, test execution/filtering, report URL or path, history configuration, access controls, metric definitions, and any reporting limitations in the project README. Keep execution permission separate from read-only report access.

## QA results dashboard

For a reusable automated testing or performance workflow, make results available through an accessible browser interface. Choose a built-in report, a served dashboard, or an integrated CI and telemetry view appropriate to the required live and historical visibility. Long-running tests may need live progress and metric updates, while shorter suites can use generated results with drill-down. Keep reports linked to the same source of truth and run identifiers as the automation.

Design the useful views around these questions:

- **Execution status:** Which scenario or suite is running, queued, completed, skipped, or failed? Show progress where the runner can determine it, run duration, timestamp, revision, environment, and workload configuration.
- **Quality outcome:** Which acceptance criteria passed or failed? Show planned, executed, passed, failed, skipped, blocked/not run and invalid tests as applicable; distinguish retries from unique tests. Report pass rate with its denominator, first-attempt success, retry/flaky behavior using a documented definition and observation window, failure categories, duration, and requirement coverage where a mapped requirement set exists. Keep code coverage separate from requirement coverage. Provide filters and drill-down by feature, requirement, severity, status, and run where supported.
- **Performance and resources:** Show relevant latency percentiles, successful throughput, error rate, concurrency or lag, CPU or memory, and domain-specific metrics with units, target or threshold, and time window. Use appropriate time-series views for live monitoring, and summary or distribution views for completed runs.
- **Comparison and diagnosis:** Compare representative runs using consistent conditions and display the baseline, regression or improvement, significant differences in workload or environment, and useful logs, traces, screenshots, or result artifacts. Label unavailable measurements and incomplete evidence. Protect secrets and private data in the interface and artifacts.

Use the selected platform’s configuration and native UI to expose meaningful labels, units, filters, and readable threshold status. Cover all metrics applicable to the agreed quality objectives, not every possible metric: if a metric is unavailable in the reporter, integrate a measured source or linked artifact, or document it as not measured. Use actual automation output as the source of results. Prevent an outdated dashboard from appearing to represent a currently running or completed test. Do not label generated sample metrics as measured results.

Verify with representative real runs (including a failure and a second comparable run when historical or failure analytics are in scope) that an authorized stakeholder can open the UI, identify the run and revision, understand what a test verifies and its expected/actual result, inspect a metric or failure, and reach supporting evidence. Cross-check counts, thresholds, and history against raw results; verify test failures remain visible and affect the execution exit status. Verify browser-based execution and rerun against the self-service execution contract above; check live updates only when the implementation promises them. Provide the actual local URL, report path, CI artifact or approved hosted dashboard, together with the commands or instructions to generate and view results. Keep access within the authorized project or environment.

## Interpret and report

Explain the result in terms of the study case and agreed acceptance criteria. Report actual measurements with workload and environment conditions and compare to agreed thresholds or relevant baselines. Identify significant bottlenecks, functional failures, limitations, and uncovered risks with their evidence. Link the accessible results interface and raw evidence when available. Recommend the release or engineering decision supported by the verified findings and record any necessary follow-up validation.
