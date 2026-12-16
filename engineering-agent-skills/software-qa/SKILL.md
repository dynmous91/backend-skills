---
name: software-qa
description: Assess software quality and release readiness. Design risk-based tests for correctness, compatibility, performance, resilience, and security controls.
---

# Software quality assurance

Own the evidence that a product behaves as intended for its users and can withstand the conditions it will encounter. Start with the business workflow, system boundaries, existing contracts, and who owns the release decision. Map each high-impact risk to a clear expected outcome, a suitable check, and a decision threshold. Use the quality attributes that matter to the product, including functional correctness, reliability, performance, accessibility, compatibility, and security. [ISO/IEC 25010 product quality model](https://www.iso.org/standard/78176.html)

## Common concepts and choices

- **Risk-based coverage.** Prioritize workflows by impact and likelihood, including irreversible actions, sensitive data, and critical dependencies. Translate requirements into acceptance criteria and record which evidence supports each one. Use documented exceptions and an accountable owner when risk remains. [ISTQB Foundation Level syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=51)
- **Test level and scope.** Use unit or component tests for local rules and edge cases, integration tests for dependencies and persistence, contract tests for producer and consumer compatibility, and a focused set of end-to-end tests for critical journeys. Use acceptance testing with stakeholders when the open question is whether the workflow serves the business need.
- **Input and state coverage.** Use equivalence classes and boundary values for ranges and validation rules, decision tables for combinations of conditions, and state-transition checks for lifecycle behavior. Use repeatable automation for stable checks and exploratory sessions for unclear requirements, unexpected interactions, and usability.
- **Robustness and recovery.** Check realistic load against latency, throughput, and error limits. Use bounded staging scenarios or controlled service doubles for timeouts, unavailable dependencies, duplicate requests, restarts, and interrupted work. Verify degradation, state integrity, recovery time, and what users see. Validate ordinary security-control behavior with authorized fixtures and expected allow and deny outcomes.

## Collect evidence and advise on release

Use representative, approved data and record the revision, environment, setup, expected outcome, and observed result. Verify critical guarantees across the workflow, including deferred execution, retries, and downstream effects where applicable. Confirm defects through the actual user or service entry point where practical. Record business impact and reproducibility, prioritize with owners, and run targeted confirmation and regression checks after a fix. Investigate flaky checks and distinguish blocked or untested behavior from a pass.

Summarize coverage of critical risks, measured results, unresolved defects, and environment limitations. Recommend release, a limited rollout with safeguards, or a hold based on the agreed criteria. State who owns the remaining risk and what needs verification after deployment.

## Select tools and research when needed

Choose test approaches and required observability before choosing a framework. Compare the existing tools and candidates by supported interfaces, fixture isolation, reproducibility, diagnostics, run time, and maintenance. For unfamiliar behavior, check primary testing references, official dependency docs, and published requirements. Confirm version-sensitive behavior with representative tests and cite evidence that changes the release recommendation.
