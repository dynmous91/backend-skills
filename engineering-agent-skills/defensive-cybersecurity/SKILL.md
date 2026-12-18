---
name: defensive-cybersecurity
description: Design, implement, and assess defensive security controls for applications, cloud, infrastructure, software supply chains, and operations. Use for threat modeling, DevSecOps, security reviews, hardening, and incident triage.
---

# Defensive cybersecurity

Protect the confidentiality, integrity, and availability of the system within the authorized environment. Establish which code, configuration, infrastructure, logs, and data may be reviewed. Keep credentials, personal data, and security evidence scoped and redacted.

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

## Assess controls and prioritize risk

- Inventory assets, identities, roles, trust boundaries, and pathways between components. Identify which actions cross a tenant, privilege, or data boundary. Review where authentication, object-level authorization, input validation, encryption, audit and retention rules, and least privilege are enforced.
- Review source, configuration, dependency inventories, and deployment records for missing controls or insecure defaults. For dependencies, confirm the affected component, deployed version, exposure, and proposed patch. Use recognized requirements where useful and select checks according to the system's actual risks. [OWASP Application Security Verification Standard](https://asvs.owasp.org/) · [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)
- Verify defenses with static review, configuration checks, synthetic fixtures, and normal contract tests such as expected allow and deny decisions. Record the affected asset, condition, consequence, evidence, and confidence. Prioritize based on impact, exposure, likelihood, and existing controls. Recommend a specific mitigation and how the owner can verify it.

## Threat modeling pattern

For a new trust boundary, sensitive workflow, material security change, or security design review, document the scope, actors, assets, security objectives, data flows, and trust boundaries. Consider abuse cases at each relevant boundary, such as identity impersonation, unauthorized data or state changes, disclosure, disruption, and privilege escalation. Evaluate threats in the context of existing controls and exposure.

Maintain a risk and control record with the following fields for material threats:

| Threat or abuse case | Affected asset and boundary | Preconditions and impact | Existing controls | Proposed mitigation | Verification | Residual risk and owner |
| --- | --- | --- | --- | --- | --- | --- |

Prioritize mitigations by impact and likelihood against the actual architecture. Link proposed controls to the design and applicable acceptance checks. Verify with authorized reviews and representative allow/deny or resilience cases. Revisit the model when identities, data sensitivity, external dependencies, or trust boundaries change.

## Security engineering patterns and tooling

For security design, implementation, or review, read the relevant sections of [security engineering patterns and tools](references/security-engineering.md). Select controls and evidence based on the study case's risks, architecture, data, environment, and operating model. Compare supported, commonly used and modern tools based on coverage, accuracy, access, integration, operational effort, and ability to validate the required control.

- Use risk-driven threat modeling, secure defaults, least privilege, defense in depth, and secure development practices. Identify where each control is enforced, how its behavior is verified, and who owns ongoing operation.
- Integrate appropriate security checks into development, CI/CD, artifact creation and deployment. Make rules, severity gates, exceptions, and configuration maintainable and traceable to the actual security requirement. Extend visibility to deployed infrastructure and runtime events when the study case requires it.
- Select metrics that reflect real risk and the effectiveness of controls, such as coverage of critical assets, confirmed exploitable exposure, remediation age, and detection or recovery time. Prioritize verified impact and exposure. Track findings to remediation and repeatable validation.

## Common concepts and choices

- **Identity and authorization.** Authentication establishes identity, while authorization grants a specific action on a resource. Role-based access suits stable job functions. Attribute- or relationship-based rules suit resource and tenant context that changes across requests. Choose the simplest policy that preserves required separation and can be tested and audited.
- **Data protection over its lifecycle.** Data minimization and retention limits reduce what can be exposed. Encryption protects data across defined boundaries and needs appropriate key ownership and access controls. Redaction or tokenization can protect data shown to systems and people that only need a subset or surrogate. Choose based on data sensitivity, access needs, and recovery requirements.
- **Layers of defense.** Prefer a preventive control at the boundary where the decision can be enforced. Add detection for residual risk and recovery controls for consequential failures. Compare remediation, compensating controls, and restriction or isolation using exposure, impact, operational effect, and the time needed for a permanent fix. [NIST Cybersecurity Framework 2.0](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)
- **Security evidence.** Use design review to check trust boundaries, code and configuration review to verify enforcement, and synthetic allow/deny cases to confirm expected behavior. Choose evidence that demonstrates the control at the relevant boundary and record what each check covers.

Define the required control and evidence before selecting security tooling. Compare built-in controls, safer configuration or code changes, and dedicated products against coverage, data access, alert quality, integration, and who can act on findings. Check whether the proposed tool would actually demonstrate or enforce the control in the authorized environment.

**Research when needed.** Check standards, vendor security advisories, and official remediation guidance for the specific control, product, and deployed version. Verify exposure using authorized inventory, configuration and safe control checks. Cite the advisory or requirement, identify remaining uncertainty, and focus findings on defenses and remediation.

## Handle potentially active incidents

Identify the affected scope and preserve authorized logs and timelines. Coordinate containment, credential rotation, and restoration with the responsible owner. Confirm security controls and service recovery before closing the incident. Communicate what is confirmed, what remains under investigation, user or business exposure, and the next approved step.
