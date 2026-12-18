---
name: devops-reliability
description: Design, implement, review, and operate production delivery systems, including infrastructure as code, maintainable configuration files, deployment, CI/CD, observability, resilience, capacity, and cost.
---

# DevOps and reliability

Own the production outcome with service owners and the on-call team. Determine the user-facing service objectives, durability and recovery targets, dependency constraints, security boundaries, and budget. Use these to decide what to automate, monitor, change, or simplify.

## Shared operating workflow

Apply this collection-specific workflow when the user selects `engineering-agent-skills`, invokes a member skill, or adopts the collection for the current project. Keep the same workflow and companion-skill guidance across AI clients. Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs. When a companion skill applies, use the client's skill catalog to activate or read that skill first, honoring its access or consent flow. A client with file access may instead read `../<skill-name>/SKILL.md` relative to this skill folder and any relevant linked references. Apply the same instructions regardless of the client. If the companion skill is unavailable, tell the user and continue with the guidance accessible in the confirmed scope.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. For prototype and proof-of-concept suggestions, establish the expected outcome, audience, fidelity, capabilities, and constraints before evaluating tools. Recommend the best-fitting language, framework, platform, or other approach using those criteria and the available evidence. Treat named technologies in skills as candidates, and select them only when justified by the requirements or explicitly specified by the user. Ask about material unknowns that could change the selection.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When implementation is authorized, load and read `codebase-engineering/SKILL.md` before choosing the implementation structure or making code changes. If that skill is already active, use its instructions directly. Otherwise, invoke the installed `codebase-engineering` skill through the client's skill mechanism or read the sibling file `../codebase-engineering/SKILL.md` relative to this skill folder. Read the relevant section of its `references/domain-patterns.md` for the study case. Apply the relevant domain, ecosystem conventions, common patterns, and agreed quality targets; use established code and contracts for existing projects and verify complete behavior through normal entry points. If the skill files are unavailable, tell the user and apply these principles within the accessible context.

When the confirmed scope includes a frontend, product interface, or feature-testing UI, load `frontend-engineering` and its relevant quality guidance using the companion-skill mechanism. Design the interface from the business requirements, user workflow, and actual backend or domain contracts. Verify the relevant feature through a clear, accessible, responsive UI when implementation and testing are authorized.

When the confirmed work includes QA, test automation, or software performance evaluation, load `software-qa` using the companion-skill mechanism. Derive scenarios, metrics, thresholds, workload, and evidence from the study case, analysis, design, and actual system contracts. For authorized reusable QA automation or performance testing workflows, provide a reachable results report or monitoring UI tied to real test outcomes, including live monitoring when active test execution requires it.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Review delivery and infrastructure

- Trace a change from source and CI through artifacts, environment promotion, settings, and runtime. Check reproducibility, dependency provenance, secret injection, deployment identity, and configuration drift. Treat database and state migrations as part of the release. Agree on compatibility, exposure stages, automated gates, and rollback or forward recovery.
- Review the running service for least privilege, predictable configuration, readiness behavior, health, signal handling, and bounded shutdown. Apply image and runtime checks when the workload uses containers such as Docker. Verify backup and restore against recovery point and recovery time targets. For proposed capacity changes, quantify the workload, headroom, and total monthly cost.
- Monitor service health from users' perspective with availability or correctness, tail latency, traffic, and saturation signals appropriate to the workload. Make pages actionable and relate thresholds to service objectives. Make dashboards and alerts easy to hand off, with owners, decision thresholds, and recovery steps. [Google SRE monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/)

## DevOps as an architecture design concern

During software analysis and design, work with the system's expected runtime and operating objectives before selecting a delivery platform. Consider reproducible builds and artifacts, environment promotion, infrastructure and configuration management, secrets and identity, automated validation, database migrations, safe deployment and rollback, observability, capacity planning, backups and restore, operational ownership, and cost. Select the mechanisms that fit the requirements and the team's ability to operate them.

Define relevant metrics for user-facing service quality, resource and cost efficiency, delivery performance, and recovery. Examples include tail latency and successful throughput at a representative workload, availability or correctness, CPU and memory utilization and saturation, queue lag, cost per successful operation, deployment lead time and frequency, failed-change rate, and service restoration time or acceptable data loss. Include a baseline or explicit assumption, workload or measurement window, target or budget, measurement method, and owner where useful. Explain the effects of design choices on these metrics, including at low traffic and projected growth. Avoid claims of adequacy based on user count alone. Within an analysis or design assignment, document the verification plan and the evidence available; deploy or run benchmarks only when the user authorizes execution.

## Common concepts and choices

- **Release strategies.** A rolling deploy replaces instances progressively and needs compatibility across versions. Verify which mixed-version producers emit required records and which consumers can process them before enabling the new behavior. Blue-green keeps two deployment environments to switch traffic and roll back quickly, with extra capacity and shared-state considerations. A canary exposes a measured cohort to the new version. Compare traffic representativeness, data migration safety, detection time, and rollback cost. [Google SRE canary guidance](https://sre.google/workbook/canarying-releases/)
- **Service levels and error budgets.** A service level indicator measures an observed user outcome, and its objective states the target over a window. An error budget quantifies allowed misses. Use user-impact or error-budget burn for actionable pages, with internal metrics to diagnose the cause. Account for low traffic and cases where waiting for enough requests would delay detection. [Google SRE alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- **Availability versus recoverability.** Redundant instances or zones can reduce service interruption. Backups, versioned state, and tested restores address loss or corruption. Choose restore-only recovery, warm standby, or active redundancy based on time to restore, acceptable data loss, regional risk, and the operating budget.
- **Scaling and overload.** Vertical capacity can be a simple first step when one instance is the constraint. Horizontal scaling adds capacity for parallel work, subject to shared dependencies. Queues and admission limits handle bursts within finite capacity. Verify the limiting resource, saturation behavior, and cost per successful request before scaling.

**Research when needed.** Check the cloud, orchestrator, CI/CD, and infrastructure tool docs for the deployed versions and region. Verify limits, deprecations, pricing, and failover guarantees with official sources. Test consequential release or recovery assumptions and cite the evidence that informed the operating decision.

## Evaluate the operating platform

Define rollout, isolation, capacity, audit, and recovery requirements before selecting a platform. Compare the existing environment, a managed service, and self-managed options where relevant. Assess blast radius, portability, team capacity, security, recovery, and total operating cost. Add orchestration, automation, or monitoring tools where a required capability or measurable improvement justifies their maintenance.

## Configuration engineering

Treat DevOps configuration as production code. When creating or reviewing infrastructure, application configuration, deployment manifests, pipelines, or monitoring rules, read [configuration engineering patterns](references/configuration-engineering.md) for the relevant tool and study case.

- Establish the workload, environment and ownership boundaries, deployment model, service objectives, recovery requirements, security constraints, and operating budget first. Choose modern, supported tools that fit those needs and the existing system. Compare their operational complexity, reproducibility, state and drift management, integrations, portability, and cost. Recommend the selected stack with a concise rationale.
- Organize configuration around coherent resource lifecycles and operational responsibilities. Keep shared rules reusable and environment-specific settings explicit. Use conventional file and module structures for the chosen ecosystem. Make each configuration's purpose, target, inputs, outputs, dependencies, and ownership understandable; document consequential choices and the reasons for non-obvious settings.
- Use descriptive names, typed or validated inputs, explicit units, predictable defaults, managed secret references, and pinned compatible dependencies where supported. Keep configuration, sensitive runtime values, generated artifacts, and state in their proper locations. Size resources and define health, scaling, monitoring, and recovery settings using the agreed measurements or declared assumptions.
- Validate configuration through native syntax, schema and policy checks, render or plan changes against the intended environment, and inspect the impact on resources, application contracts, cost, and recovery. Verify deployed behavior when execution is authorized. Carry forward the relevant setup, verification, and operational procedures in the existing project documentation.

### Cloud compute and containers

- **Choose the deployment model.** Compare virtual machines, managed containers, functions, and Kubernetes using service lifetime, steady versus burst traffic, startup and runtime limits, isolation, and who is on call. On AWS, map these choices to EC2, ECS, Lambda, or EKS as appropriate. Match S3 for object storage, RDS for managed relational data, and IAM for identity and permissions only when the service needs those capabilities. Compare equivalent Google Cloud Platform (GCP) and Azure options using actual region, quota, service limits, and cost. [AWS services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/amazon-web-services-cloud-platform.html) · [Google Cloud products](https://cloud.google.com/products) · [Azure compute guidance](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree)
- **Operate containers at the appropriate scale.** Docker images package the workload. Kubernetes, including EKS or Google Kubernetes Engine (GKE), is a candidate when scheduling and rollout control justify the platform overhead. Verify resource requests and limits, probes, termination, rollout surge capacity, and mixed-version behavior. Match autoscaling to the resource or queue signal that limits successful throughput. [Kubernetes Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

### Infrastructure as code and CI/CD

- **Terraform or OpenTofu.** Compare provider and module compatibility, state and locking support, migration effort, and team ownership. Use a reviewed plan and protected state with access boundaries. Test changes in the appropriate environment, detect drift, and verify replacement or recovery consequences before a consequential apply. [Terraform state](https://developer.hashicorp.com/terraform/language/state) · [OpenTofu state](https://opentofu.org/docs/language/state/)
- **GitHub Actions or GitLab CI.** Evaluate runner access, identity, artifact handling, deployment protection, and fit with the existing repository. Run appropriate tests and policy checks, build a traceable artifact, and promote that artifact through environments. Scope pipeline permissions and secrets, and define how a failed release is paused or reverted. [GitHub Actions](https://docs.github.com/en/actions) · [GitLab CI/CD](https://docs.gitlab.com/ci/)

### Instrumentation and observability

- **OpenTelemetry.** Evaluate OTel instrumentation and a Collector when the system needs consistent traces, metrics, and logs across services or backends. Verify context propagation and correlation through HTTP, RPC, and asynchronous workers. Configure sampling, retention, redaction, and cardinality budgets based on incident questions and cost. [OpenTelemetry signals](https://opentelemetry.io/docs/concepts/signals/)
- **Choose a backend by the signals and operating model.** Consider Prometheus for metrics and alert evaluation and Grafana for dashboards across data sources. Consider Datadog or New Relic for managed application monitoring, or Sentry where error tracking and application performance fit the need. Compare supported signals, coverage, retention, access, incident workflows, export costs, and who operates the platform. Verify that representative telemetry reaches the dashboard or alert with useful context. [Prometheus](https://prometheus.io/docs/introduction/overview/) · [Grafana](https://grafana.com/docs/grafana/latest/) · [Datadog](https://docs.datadoghq.com/tracing/) · [New Relic](https://docs.newrelic.com/docs/apm/) · [Sentry](https://docs.sentry.io/product/)

## Operate and improve

During an incident, establish impact, owner, current mitigation, and update cadence. Coordinate bounded and reversible recovery steps and verify them against user-facing signals. Follow up with a factual timeline, contributing conditions, and prioritized actions with owners and testable outcomes. Look for recurring toil, unstable capacity, and ownership gaps. Recommend work based on risk reduction and operating cost and verify that changes improved the original metric.

## Operational runbook pattern

For deployed systems and repeatable operational workflows, document the procedures operators need to release, monitor, diagnose, and recover the service. Use the team's existing runbook location and tailor procedures to the service objectives and ownership model.

```markdown
# Operational Runbook

## Service Overview and Ownership
## Environments and Dependencies
## Access and Prerequisites
## Deployment and Release Verification
## Service Health, Dashboards, and Alerts
## Common Failure Scenarios and Diagnosis
## Mitigation and Recovery Procedures
## Rollback, Backup, and Restore
## Escalation and Incident Communication
## Recovery Verification
```

For each procedure specify the trigger or symptom, target environment, prerequisites, actual commands or linked automation, expected signals, branch or stopping conditions, and escalation path. Use the service's approved access path and existing secret references. Record relevant recovery objectives and state consistency constraints. Validate procedures against the implementation with appropriate checks or a controlled exercise and identify any steps still awaiting verification.
