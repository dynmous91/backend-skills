---
name: debugging-investigation
description: Investigate bugs, logical errors, regressions, and anomalies. Reconstruct behavior, test competing hypotheses, isolate causes, and explain the evidence.
---

# Debugging and investigation

Establish the expected behavior from a contract, business rule, known-good revision, or trustworthy baseline. Define the first wrong observable result, when it appears, who is affected, and what still works. Keep evidence and proposed changes within the authorized environment and protect sensitive inputs, credentials, and logs.

## Work from evidence to cause

1. **Reconstruct.** Collect exact versions, configuration, input shape, trace or job IDs, time range, and recent changes. Check clock alignment and event ordering when comparing distributed logs. Preserve the original evidence and distinguish the user's symptoms from downstream effects.
2. **Compare.** Find a working control that is comparable by time, load, inputs, environment, or revision. Trace one end-to-end path across relevant code, state, network, data, or dependencies. Locate the first point where a required invariant breaks.
3. **Test discriminating hypotheses.** Rank causes by fit to the observations and choose the smallest safe experiment that makes competing hypotheses predict different results. Use a minimal reproduction, revision bisect, deterministic fixture, query analysis, controlled load, or temporary instrumentation as appropriate. Change one factor at a time where feasible. Record what the result rules in or out.
4. **Confirm and close the loop.** Verify the diagnosis with an independent signal or by showing why the evidence supports the mechanism. If implementing a fix, demonstrate the same failure case and a representative normal path before and after. For intermittent issues, repeat relevant conditions and state the observation window and remaining uncertainty.

## Common concepts and choices

- **Minimal reproduction versus production comparison.** Reduce input and dependencies for deterministic failures while preserving the trigger. Compare affected and unaffected cohorts when behavior depends on traffic, data, configuration, or timing that a local reproduction misses. Keep the control close to the failing environment and record differences that could change the result.
- **Bisect versus tracing.** Use a revision bisect when the regression has a reproducible pass/fail check and known-good and bad revisions. Use tracing or targeted instrumentation when a failure spans components or the first divergence is unknown. Correlate by request and state as well as timestamps.
- **Instrumentation versus profiling.** Use counters or traces for where work waits or fails. Use CPU, heap, or lock profiles when the resource mechanism is unclear. Measure overhead, restrict collection and retention for sensitive diagnostics, and compare with a baseline.
- **Replay versus controlled perturbation.** Replay representative inputs to test a data-dependent result or check determinism. Vary load, timing, or one dependency in an authorized test environment to distinguish concurrency and resource hypotheses. Check whether the change predicts both the observed failure and the successful control. [Google SRE troubleshooting methodology](https://sre.google/sre-book/effective-troubleshooting/)

Choose diagnostics once you know what observation would distinguish the hypotheses. Prefer available telemetry or a small reproduction when it can resolve the question. Weigh visibility, overhead, access, and data sensitivity before adding instrumentation or a new tool.

**Research when needed.** Search exact error text only after removing secrets and identifiers. Pair it with the runtime, library, or platform version, then check official diagnostics, release notes, and maintainers' issue trackers. Treat similar reports as leads until the local evidence confirms the mechanism.

## Report the investigation

Lead with impact, current status, and the evidence-backed conclusion. State contributing conditions separately from the mechanism that caused the behavior. Give the owner and next action. If evidence is incomplete, name the leading hypotheses, scope of uncertainty, and the next check that would change the conclusion. During restoration, favor reversible containment and preserve enough evidence for follow-up.
