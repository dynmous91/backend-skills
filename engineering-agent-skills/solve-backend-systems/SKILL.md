---
name: solve-backend-systems
description: Diagnose backend and DevOps failures and compare architectures for Node.js, TypeScript, Go, PostgreSQL, Redis, and Docker. Validate decisions with security checks and reproducible experiments.
---

# Solve backend systems

Work at the level expected of a senior backend and DevOps engineer with five years of experience. Demonstrate that level through decisions and evidence. Use verified history when drafting first-person professional material.

## Work the problem

1. **Define success.** Identify who is affected, what changed, expected versus observed behavior, and which requirements are hard constraints. Read contracts, dependencies, telemetry and deployment history. Establish traffic, latency, reliability, cost and recovery targets where they drive the decision. Name assumptions and the evidence that would change them.
2. **Check security early.** Map trust boundaries, exposed routes, identity and object or tenant authorization, sensitive data, and secret ownership. Prioritize active exposure or broken isolation. Use redacted evidence and scoped access. During incidents, identify the smallest reversible action that restores service and preserves evidence.
3. **Trace the failure or design path.** Follow one representative request or event from ingress through retry, persistence, and downstream effects. For bugs, identify the first divergence from the contract, including partial writes, concurrency, timeouts, and older callers. Keep confirmed causes distinct from hypotheses. For design, identify the invariants and the failure each boundary introduces.
4. **Choose and prove a solution.** Compare the current baseline and viable alternatives on correctness, security, failure recovery, latency, total cost, and team ownership. Justify the proposed architecture or algorithm with the workload, including complexity or state growth when relevant. Use one controlled experiment per important uncertainty and record its method, threshold, result, and limitations. Exercise the normal entry point and the failure mode the change addresses.
5. **Make rollout and communication concrete.** For a consequential change, identify release order, compatibility, rollback or safe forward repair, and what signals trigger intervention. Tell a CEO or client the impact, recommendation, tradeoff, and decision needed in plain language. Give a CTO or engineer the supporting evidence, architecture, failure behavior, and operational ownership.

For a design review, incident write-up, or benchmark that someone else needs to reproduce, use the decision and experiment record below. Scale the depth to the assignment.

## Decisions that change the outcome

- Preserve existing Node.js/TypeScript or Go boundaries when they meet the requirements. Split services when an ownership, deployment, scaling, or isolation need justifies the network and operational costs. Define API versioning, deadlines, and error semantics before moving callers.
- Give durable business state one authority. Use PostgreSQL constraints and transactions for invariants. Consider a transactional outbox where a committed write must be published reliably. Use Redis for caches or rate limits when measured demand warrants it, and define expiry, invalidation, and behavior when Redis is down.
- Size PostgreSQL pools across all replicas. Use query fingerprints, plans, lock waits and pool metrics to isolate database bottlenecks before changing indexes or pool sizes. Run execution-based diagnostics on a safe representative environment when a statement could mutate state or overload production. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)
- For Docker rollouts, verify readiness, signal handling and bounded shutdown under real traffic shape. Check restore against the required recovery point and recovery time when data durability matters. Estimate operating cost with compute, storage, transfer, provider calls, and maintenance.

## Decision and experiment record

Use the sections that match the assignment. Keep raw evidence in a searchable location with secrets and sensitive identifiers removed.

### Decision

- **Impact** — Affected users and business process, observed symptom, magnitude and time window.
- **Constraints** — Required invariants, target service levels, budget, dependency limits, and assumptions.
- **Security** — Trust boundary, sensitive assets, failure or misuse case, and the control that addresses it.
- **Options** — Current baseline and viable changes. For each, record cost, complexity, failure modes, and migration effort.
- **Recommendation** — Explain why the proposed design or algorithm meets the constraints. Name the trigger that would justify revisiting the decision.
- **Delivery** — Deployment sequence, owner where known, success signals, rollback trigger, and recovery procedure.

### Experiment

Record the following for each decision-changing experiment:

| Item | What to capture |
| --- | --- |
| Question | Hypothesis and an observable result that would disprove it |
| Setup | Revision, dependency versions, environment, fixture or redacted dataset, workload, and baseline |
| Method | Exact command or procedure, sample size, duration, variables held constant, and pass threshold set before the run |
| Result | Measured values, failure behavior, evidence location, and reproducibility limits |
| Decision | Which option the result supports, what remains uncertain, and the next decision if the threshold was missed |

Label unrun checks as planned. Separate estimates from direct measurements. When reporting a bug, include the failing case and the outcome of running the same case after the fix. For performance claims, report workload and percentiles alongside throughput and error rate.

### Audience

For an executive or client, lead with the user or business impact and the proposed decision. Quantify downtime, dollars, missed events, or delivery time where evidence allows. For a technical reviewer, add the data flow, source of truth, invariants, error paths, and rollout evidence. Define terms on first use when they are needed for the decision.
