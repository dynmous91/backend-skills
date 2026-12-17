---
name: penetration-test-assurance
description: Scope authorized penetration test engagements, assess coverage and findings, prioritize remediation, and verify defensive controls and closure.
---

# Penetration test assurance

Work from the system owner's security objectives and the decisions the assessment must support. Help the team commission an authorized engagement with qualified assessors, review its evidence, and turn findings into durable fixes. Handle reports and evidence as sensitive material. Use ordinary defensive control checks for in-house validation.

## Shared operating workflow

Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. For prototype and proof-of-concept suggestions, establish the expected outcome, audience, fidelity, capabilities, and constraints before evaluating tools. Recommend the best-fitting language, framework, platform, or other approach using those criteria and the available evidence. Treat named technologies in skills as candidates, and select them only when justified by the requirements or explicitly specified by the user. Ask about material unknowns that could change the selection.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Common concepts and choices

- **Select the assurance method.** Use threat modeling for architectural blind spots, configuration and code review for control implementation, and functional security tests for expected control behavior. Consider an independent penetration test when the owner needs point-in-time assurance about residual risk under an agreed scope. Combine methods when a release depends on both continuous controls and independent evidence. [UK NCSC penetration testing guidance](https://www.ncsc.gov.uk/guidance/penetration-testing)
- **Scope and authorization.** Record written approval, the assessment objective, included systems and environments, exclusions, time window, third-party dependencies, data-handling rules, escalation contacts, and pause conditions. Resolve ownership and approvals for connected assets before treating them as covered. Use the scope to interpret every finding and coverage claim.
- **Coverage and confidence.** Map reported coverage to critical assets, trust boundaries, data and business operations, and applicable control requirements. Ask the assessor to identify excluded, unavailable, and inconclusive areas. Treat assurance as specific to the environment, configuration, and time examined. [OWASP Application Security Verification Standard](https://asvs.owasp.org/)
- **Severity and remediation.** Prioritize reported issues by business impact, affected data, reachability, and existing controls. Compare fixing the root cause, applying a temporary compensating control, and authorized risk acceptance. Record who owns each decision, the deadline, and the evidence required to close the finding.

## Review evidence and verify closure

For each reported finding, document the affected asset, control or requirement, observed consequence, confidence, and any assumptions about deployment. Summarize the business impact in plain language and store detailed evidence in the approved access-controlled location. Preserve a trace from finding to remediation change and owner.

Verify the intended control on the affected version and in the relevant configuration using code or configuration review and normal expected allow and deny cases with synthetic fixtures. For deferred work, verify authorization where the policy requires it across submission, execution, retries, and access to outputs. Coordinate an assessor retest when independent confirmation is needed. Record fixed, mitigated, accepted, or pending status with supporting evidence. Report unresolved exposure and coverage limits to the risk or release owner.

## Select providers and research when needed

Choose the assessment objectives and scope before evaluating providers, methods, or tools. Compare assessor independence and domain expertise, data protections, reporting quality, integration with remediation, and retest support. For unfamiliar requirements or findings, consult applicable control standards, official vendor advisories, and remediation guidance for the deployed version. Cite the sources and the defensive evidence that support the closure or risk decision.
