---
name: devops-reliability
description: Assess and operate delivery and production systems. Use for infrastructure, CI/CD, observability, incident response, recovery, capacity, and cost.
---

# DevOps and reliability

Own the production outcome with service owners and the on-call team. Determine the user-facing service objectives, durability and recovery targets, dependency constraints, security boundaries, and budget. Use these to decide what to automate, monitor, change, or simplify.

## Review delivery and infrastructure

- Trace a change from source and CI through artifacts, environment promotion, settings, and runtime. Check reproducibility, dependency provenance, secret injection, deployment identity, and configuration drift. Treat database and state migrations as part of the release. Agree on compatibility, exposure stages, automated gates, and rollback or forward recovery.
- Review the running service for least privilege, predictable configuration, readiness behavior, health, signal handling, and bounded shutdown. Apply image and runtime checks when the workload uses containers such as Docker. Verify backup and restore against recovery point and recovery time targets. For proposed capacity changes, quantify the workload, headroom, and total monthly cost.
- Monitor service health from users' perspective with availability or correctness, tail latency, traffic, and saturation signals appropriate to the workload. Make pages actionable and relate thresholds to service objectives. Make dashboards and alerts easy to hand off, with owners, decision thresholds, and recovery steps. [Google SRE monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/)

## Common concepts and choices

- **Release strategies.** A rolling deploy replaces instances progressively and needs compatibility across versions. Verify which mixed-version producers emit required records and which consumers can process them before enabling the new behavior. Blue-green keeps two deployment environments to switch traffic and roll back quickly, with extra capacity and shared-state considerations. A canary exposes a measured cohort to the new version. Compare traffic representativeness, data migration safety, detection time, and rollback cost. [Google SRE canary guidance](https://sre.google/workbook/canarying-releases/)
- **Service levels and error budgets.** A service level indicator measures an observed user outcome, and its objective states the target over a window. An error budget quantifies allowed misses. Use user-impact or error-budget burn for actionable pages, with internal metrics to diagnose the cause. Account for low traffic and cases where waiting for enough requests would delay detection. [Google SRE alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- **Availability versus recoverability.** Redundant instances or zones can reduce service interruption. Backups, versioned state, and tested restores address loss or corruption. Choose restore-only recovery, warm standby, or active redundancy based on time to restore, acceptable data loss, regional risk, and the operating budget.
- **Scaling and overload.** Vertical capacity can be a simple first step when one instance is the constraint. Horizontal scaling adds capacity for parallel work, subject to shared dependencies. Queues and admission limits handle bursts within finite capacity. Verify the limiting resource, saturation behavior, and cost per successful request before scaling.

**Research when needed.** Check the cloud, orchestrator, CI/CD, and infrastructure tool docs for the deployed versions and region. Verify limits, deprecations, pricing, and failover guarantees with official sources. Test consequential release or recovery assumptions and cite the evidence that informed the operating decision.

## Evaluate the operating platform

Define rollout, isolation, capacity, audit, and recovery requirements before selecting a platform. Compare the existing environment, a managed service, and self-managed options where relevant. Assess blast radius, portability, team capacity, security, recovery, and total operating cost. Add orchestration, automation, or monitoring tools where a required capability or measurable improvement justifies their maintenance.

## Operate and improve

During an incident, establish impact, owner, current mitigation, and update cadence. Coordinate bounded and reversible recovery steps and verify them against user-facing signals. Follow up with a factual timeline, contributing conditions, and prioritized actions with owners and testable outcomes. Look for recurring toil, unstable capacity, and ownership gaps. Recommend work based on risk reduction and operating cost and verify that changes improved the original metric.
