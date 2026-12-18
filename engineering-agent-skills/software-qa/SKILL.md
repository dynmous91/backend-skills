---
name: software-qa
description: Assess software quality and release readiness. Design risk-based tests for correctness, compatibility, performance, resilience, and security controls.
---

# Software quality assurance

Own the evidence that a product behaves as intended for its users and can withstand the conditions it will encounter. Start with the business workflow, system boundaries, existing contracts, and who owns the release decision. Map each high-impact risk to a clear expected outcome, a suitable check, and a decision threshold. Use the quality attributes that matter to the product, including functional correctness, reliability, performance, accessibility, compatibility, and security. [ISO/IEC 25010 product quality model](https://www.iso.org/standard/78176.html)

## Shared operating workflow

Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. For prototype and proof-of-concept suggestions, establish the expected outcome, audience, fidelity, capabilities, and constraints before evaluating tools. Recommend the best-fitting language, framework, platform, or other approach using those criteria and the available evidence. Treat named technologies in skills as candidates, and select them only when justified by the requirements or explicitly specified by the user. Ask about material unknowns that could change the selection.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When implementation is authorized, use `codebase-engineering` to create or improve the codebase according to the actual study case, relevant domain, ecosystem conventions, and agreed quality targets. Select common patterns and structure that solve the problem with justified complexity, and verify the complete behavior through its normal entry points. Use established code and contracts for existing projects.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Common concepts and choices

- **Risk-based coverage.** Prioritize workflows by impact and likelihood, including irreversible actions, sensitive data, and critical dependencies. Translate requirements into acceptance criteria and record which evidence supports each one. Use documented exceptions and an accountable owner when risk remains. [ISTQB Foundation Level syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=51)
- **Test level and scope.** Use unit or component tests for local rules and edge cases, integration tests for dependencies and persistence, contract tests for producer and consumer compatibility, and a focused set of end-to-end tests for critical journeys. Use acceptance testing with stakeholders when the open question is whether the workflow serves the business need.
- **Input and state coverage.** Use equivalence classes and boundary values for ranges and validation rules, decision tables for combinations of conditions, and state-transition checks for lifecycle behavior. Use repeatable automation for stable checks and exploratory sessions for unclear requirements, unexpected interactions, and usability.
- **Robustness and recovery.** Check realistic load against latency, throughput, and error limits. Use bounded staging scenarios or controlled service doubles for timeouts, unavailable dependencies, duplicate requests, restarts, and interrupted work. Verify degradation, state integrity, recovery time, and what users see. Validate ordinary security-control behavior with authorized fixtures and expected allow and deny outcomes.

## Test design pattern

For a substantial feature, system, or release, document the test objectives and scope, requirements and risk priorities, test environment and representative fixtures, test levels, scenarios, expected results, and release or acceptance criteria. Map critical requirements to evidence using an existing test plan or a traceability table.

| Requirement or risk | Scenario and preconditions | Test inputs and steps | Expected outcome or threshold | Test level | Result and evidence |
| --- | --- | --- | --- | --- | --- |

Include normal, boundary, failure, recovery, and regression scenarios according to the risks. Identify performance, security, accessibility, and compatibility checks when they affect acceptance. Record setup and revision information, observed results, defects, coverage gaps, and the release decision. Update the plan as requirements and interfaces change.

## Collect evidence and advise on release

Use representative, approved data and record the revision, environment, setup, expected outcome, and observed result. Verify critical guarantees across the workflow, including deferred execution, retries, and downstream effects where applicable. Confirm defects through the actual user or service entry point where practical. Record business impact and reproducibility, prioritize with owners, and run targeted confirmation and regression checks after a fix. Investigate flaky checks and distinguish blocked or untested behavior from a pass.

For API changes, check the relevant OpenAPI, Protobuf, or GraphQL contract and exercise representative existing clients alongside the new version. For messaging or deployment changes, verify duplicate delivery, worker interruption, mixed-version compatibility, and how rollback affects committed data. Measure user-facing latency and errors during representative concurrent jobs when contention could affect release readiness. Where release decisions rely on telemetry, verify that the expected trace, metric, or alert appears with useful identifiers and without sensitive payloads.

Summarize coverage of critical risks, measured results, unresolved defects, and environment limitations. Recommend release, a limited rollout with safeguards, or a hold based on the agreed criteria. State who owns the remaining risk and what needs verification after deployment.

## Select tools and research when needed

Choose test approaches and required observability before choosing a framework. Compare the existing tools and candidates by supported interfaces, fixture isolation, reproducibility, diagnostics, run time, and maintenance. For unfamiliar behavior, check primary testing references, official dependency docs, and published requirements. Confirm version-sensitive behavior with representative tests and cite evidence that changes the release recommendation.
