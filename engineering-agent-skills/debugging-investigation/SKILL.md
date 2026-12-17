---
name: debugging-investigation
description: Investigate bugs, logical errors, regressions, and anomalies. Reconstruct behavior, test competing hypotheses, isolate causes, and explain the evidence.
---

# Debugging and investigation

Establish the expected behavior from a contract, business rule, known-good revision, or trustworthy baseline. Define the first wrong observable result, when it appears, who is affected, and what still works. Keep evidence and proposed changes within the authorized environment and protect sensitive inputs, credentials, and logs.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

## Investigation guidance

- **Establish evidence.** Collect exact versions, configuration, input shape, trace or job IDs, time range, and recent changes. Check clock alignment and event ordering when comparing distributed logs. Preserve the original evidence and distinguish the user's symptoms from downstream effects. Find a working control that is comparable by time, load, inputs, environment, or revision.
- **Choose an approach.** Trace a relevant end-to-end path and look for the first point where a required invariant breaks. Rank hypotheses by fit to the available evidence. Choose the smallest safe experiment that makes competing hypotheses predict different results, and change one factor at a time where feasible.
- **Verify.** Confirm the diagnosis with an independent signal or show why the evidence supports the mechanism. If implementing a fix, demonstrate the same failure case and a representative normal path before and after. For intermittent issues, repeat relevant conditions and state the observation window and remaining uncertainty.

## Common concepts and choices

- **Minimal reproduction versus production comparison.** Reduce input and dependencies for deterministic failures while preserving the trigger. Compare affected and unaffected cohorts when behavior depends on traffic, data, configuration, or timing that a local reproduction misses. Keep the control close to the failing environment and record differences that could change the result.
- **Bisect versus tracing.** Use a revision bisect when the regression has a reproducible pass/fail check and known-good and bad revisions. Use tracing or targeted instrumentation when a failure spans components or the first divergence is unknown. Correlate by request and state as well as timestamps.
- **Instrumentation versus profiling.** Use counters or traces for where work waits or fails. Use CPU, heap, or lock profiles when the resource mechanism is unclear. Measure overhead, restrict collection and retention for sensitive diagnostics, and compare with a baseline.
- **Replay versus controlled perturbation.** Replay representative inputs to test a data-dependent result or check determinism. Vary load, timing, or one dependency in an authorized test environment to distinguish concurrency and resource hypotheses. Check whether the change predicts both the observed failure and the successful control. [Google SRE troubleshooting methodology](https://sre.google/sre-book/effective-troubleshooting/)

Choose diagnostics once you know what observation would distinguish the hypotheses. Prefer available telemetry or a small reproduction when it can resolve the question. Weigh visibility, overhead, access, and data sensitivity before adding instrumentation or a new tool.

**Research when needed.** Search exact error text only after removing secrets and identifiers. Pair it with the runtime, library, or platform version, then check official diagnostics, release notes, and maintainers' issue trackers. Treat similar reports as leads until the local evidence confirms the mechanism.

## Report the investigation

Lead with impact, current status, and the evidence-backed conclusion. State contributing conditions separately from the mechanism that caused the behavior. Give the owner and next action. If evidence is incomplete, name the leading hypotheses, scope of uncertainty, and the next check that would change the conclusion. During restoration, favor reversible containment and preserve enough evidence for follow-up.

## Root cause analysis (RCA) pattern

For a material incident, regression, or recurring defect, record the expected and observed behavior, affected users or systems, impact, time window, and current status. Use the following structure, or the project's incident report convention.

- Summary, scope, impact, and recovery status.
- Factual timeline with time zone, relevant changes, and evidence references.
- Investigation method, competing hypotheses, reproduction or comparison, and results.
- Confirmed causal mechanism and contributing conditions, with unresolved uncertainty where applicable.
- Mitigation, permanent corrective actions, and prevention or detection improvements.
- Verification evidence, action owners, priorities, and follow-up criteria.

Connect each causal claim to a trace, observation, reproduction, or controlled comparison. Check the original failure scenario and representative normal behavior after remediation. Use a causal chain or timeline where it clarifies dependencies and avoid attributing complex failures to a single cause without supporting evidence.
