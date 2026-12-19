---
name: debugging-investigation
description: Investigate bugs, logical errors, regressions, and anomalies. Reconstruct behavior, test competing hypotheses, isolate causes, and explain the evidence.
---

# Debugging and investigation

Establish the expected behavior from a contract, business rule, known-good revision, or trustworthy baseline. Define the first wrong observable result, when it appears, who is affected, and what still works. Keep evidence and proposed changes within the authorized environment and protect sensitive inputs, credentials, and logs.

## Shared operating workflow

Apply this collection-specific workflow when the user selects `engineering-agent-skills`, invokes a member skill, or adopts the collection for the current project. Keep the same workflow and companion-skill guidance across AI clients. Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs. When a companion skill applies, use the client's skill catalog to activate or read that skill first, honoring its access or consent flow. A client with file access may resolve an installed sibling `<skill-name>/SKILL.md` or locate the collection root and find the named skill under `core-methodology/`, `orchestration/`, or `domain-skills/`; read its relevant linked references. Apply the same instructions regardless of the client. If the companion skill is unavailable, tell the user and continue with the guidance accessible in the confirmed scope.

Use the canonical core methodology when available: activate `senior-problem-solving` through the client's skill catalog and read its `references/core-methodology.md` only once. With file access, resolve the collection root and use `core-methodology/senior-problem-solving/references/core-methodology.md`, or the installed sibling `senior-problem-solving/references/core-methodology.md`. If the reference is unavailable, apply this compact fallback and the domain guidance below:

1. Frame scope, requirements, constraints, risk and observable success criteria.
2. Explore read-only evidence before deciding; verify claims, cite relevant artifacts, separate assumptions and ask only consequential unresolved questions.
3. Assess established pattern fit (clean fit, no precedent, or conflict); compare viable options against requirements, recommend the best fit and explain tradeoffs.
4. Settle material decisions and acceptance criteria; prefer direct execution for small work and coordinate independent tasks only when delegation is authorized. Agree on shared contracts first when components interact.
5. Execute only authorized, scoped work; preserve existing changes, isolate concurrent modifications, respect environment and side-effect boundaries, and stop or escalate blocked work.
6. Verify actual artifacts and relevant normal, boundary, failure and regression behavior; use separate evidence-driven review for consequential changes and an independent reviewer when authorized and available.
7. Report results, verification evidence, decisions and deviations, pattern fit, side effects, outstanding risks and next actions. Retain necessary decisions and task state only in authorized project records.

For complex coordinated execution or long-running work that needs reliable handoffs, load the companion skill `engineering-orchestration` using the mechanism above. Use its relevant orchestration or context-management guidance; this does not authorize delegation, expand scope, or require a separate tracking artifact for small tasks.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When the confirmed work includes implementing operational monitoring for a server, application, or infrastructure, load `devops-reliability` and its server monitoring guidance. Select appropriate tools, including suitable open-source choices, and provide a reachable operational dashboard backed by real telemetry and relevant service and resource metrics. Define actionable alerts, access, and verification. Keep monitoring design proposals within the agreed scope for analysis or design only.

When implementation is authorized, load and read `codebase-engineering/SKILL.md` before choosing the implementation structure or making code changes. If that skill is already active, use its instructions directly. Otherwise, invoke the installed `codebase-engineering` skill through the client's skill mechanism or resolve the installed `codebase-engineering/SKILL.md` or the collection file `core-methodology/codebase-engineering/SKILL.md` using the companion-skill mechanism above. Read the relevant section of its `references/domain-patterns.md` for the study case. Apply the relevant domain, ecosystem conventions, common patterns, and agreed quality targets; use established code and contracts for existing projects and verify complete behavior through normal entry points. If the skill files are unavailable, tell the user and apply these principles within the accessible context.

When the confirmed scope includes a frontend, product interface, or feature-testing UI, load `frontend-engineering` and its relevant quality guidance using the companion-skill mechanism. Design the interface from the business requirements, user workflow, and actual backend or domain contracts. Verify the relevant feature through a clear, accessible, responsive UI when implementation and testing are authorized.

When the confirmed work includes QA, test automation, or software performance evaluation, load `software-qa` using the companion-skill mechanism. Derive scenarios, metrics, thresholds, workload, and evidence from the study case, analysis, design, and actual system contracts. For authorized reusable QA automation or performance testing workflows, provide a reachable results report or monitoring UI tied to real test outcomes, including live monitoring when active test execution requires it.

When the confirmed scope includes reusable defensive security monitoring, security assessment automation, or penetration-test reporting, load `defensive-cybersecurity` or `penetration-test-assurance` as appropriate. Provide an accessible, authorized monitoring or findings interface backed by actual security evidence, with relevant scope, coverage, risk, validation state, and remediation or retest status. Use live progress where the authorized workflow and tooling require it. Keep sensitive findings and evidence within approved access boundaries.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Investigation guidance

- **Establish evidence.** Collect exact versions, configuration, input shape, trace or job IDs, time range, and recent changes. Check clock alignment and event ordering when comparing distributed logs. Preserve the original evidence and distinguish the user's symptoms from downstream effects. Find a working control that is comparable by time, load, inputs, environment, or revision.
- **Choose an approach.** Trace a relevant end-to-end path and look for the first point where a required invariant breaks. Rank hypotheses by fit to the available evidence. Choose the smallest safe experiment that makes competing hypotheses predict different results, and change one factor at a time where feasible.
- **Verify.** Confirm the diagnosis with an independent signal or show why the evidence supports the mechanism. If implementing a fix, demonstrate the same failure case and a representative normal path before and after. For intermittent issues, repeat relevant conditions and state the observation window and remaining uncertainty.

For a long or interrupted investigation, retain a compact evidence ledger: hypothesis, predicted observation, checked revision/environment, result, and remaining uncertainty. Mark rejected or superseded hypotheses rather than restarting them blindly. Verify any delegated investigation against the original trace or reproduction before treating its explanation as established.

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
