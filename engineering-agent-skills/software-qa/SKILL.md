---
name: software-qa
description: Assess software quality and release readiness. Design risk-based tests for correctness, compatibility, performance, resilience, and security controls.
---

# Software quality assurance

Own the evidence that a product behaves as intended for its users and can withstand the conditions it will encounter. Start with the business workflow, system boundaries, existing contracts, and who owns the release decision. Map each high-impact risk to a clear expected outcome, a suitable check, and a decision threshold. Use the quality attributes that matter to the product, including functional correctness, reliability, performance, accessibility, compatibility, and security. [ISO/IEC 25010 product quality model](https://www.iso.org/standard/78176.html)

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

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
