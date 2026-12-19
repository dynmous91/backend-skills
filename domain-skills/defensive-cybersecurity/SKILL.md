---
name: defensive-cybersecurity
description: Design, implement, and assess defensive security controls for applications, cloud, infrastructure, software supply chains, and operations. Use for threat modeling, DevSecOps, security monitoring dashboards, security reviews, hardening, and incident triage.
---

# Defensive cybersecurity

Protect the confidentiality, integrity, and availability of the system within the authorized environment. Establish which code, configuration, infrastructure, logs, and data may be reviewed. Keep credentials, personal data, and security evidence scoped and redacted.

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

## Security monitoring and findings UI

For authorized reusable defensive security automation or operational security monitoring, provide an accessible security dashboard, findings interface, or generated browser-based report populated by actual security evidence. Define its purpose from the study case, assets, trust boundaries, applicable controls, security objectives, and the decisions its audience must make. Use [security dashboard patterns and tools](references/security-engineering.md#security-monitoring-dashboard) to select an existing security tool's native UI, integrated findings platform, or a compact purpose-built interface with `frontend-engineering` guidance.

- Display the relevant assets and environment, coverage and telemetry freshness, control status, confirmed versus unverified findings, risk and severity, affected components, remediation ownership and age, and applicable alerts or security trends. Provide filters and evidence drill-down where they support review; use live updates for active monitoring when appropriate. Display only authorized and appropriately redacted data.
- Connect the UI to structured real findings and telemetry. Keep finding identity, source, scope, confidence, timestamps, remediation and verification status traceable. Separate evidence-gathering progress from control compliance or finding confirmation. Verify the interface is reachable by intended users and reflects current results. Provide the actual report path, dashboard URL or approved access and run instructions. For analysis or design requests, describe the interface and its evidence model within the confirmed scope.

## Common concepts and choices

- **Identity and authorization.** Authentication establishes identity, while authorization grants a specific action on a resource. Role-based access suits stable job functions. Attribute- or relationship-based rules suit resource and tenant context that changes across requests. Choose the simplest policy that preserves required separation and can be tested and audited.
- **Data protection over its lifecycle.** Data minimization and retention limits reduce what can be exposed. Encryption protects data across defined boundaries and needs appropriate key ownership and access controls. Redaction or tokenization can protect data shown to systems and people that only need a subset or surrogate. Choose based on data sensitivity, access needs, and recovery requirements.
- **Layers of defense.** Prefer a preventive control at the boundary where the decision can be enforced. Add detection for residual risk and recovery controls for consequential failures. Compare remediation, compensating controls, and restriction or isolation using exposure, impact, operational effect, and the time needed for a permanent fix. [NIST Cybersecurity Framework 2.0](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)
- **Security evidence.** Use design review to check trust boundaries, code and configuration review to verify enforcement, and synthetic allow/deny cases to confirm expected behavior. Choose evidence that demonstrates the control at the relevant boundary and record what each check covers.

Define the required control and evidence before selecting security tooling. Compare built-in controls, safer configuration or code changes, and dedicated products against coverage, data access, alert quality, integration, and who can act on findings. Check whether the proposed tool would actually demonstrate or enforce the control in the authorized environment.

**Research when needed.** Check standards, vendor security advisories, and official remediation guidance for the specific control, product, and deployed version. Verify exposure using authorized inventory, configuration and safe control checks. Cite the advisory or requirement, identify remaining uncertainty, and focus findings on defenses and remediation.

## Handle potentially active incidents

Identify the affected scope and preserve authorized logs and timelines. Coordinate containment, credential rotation, and restoration with the responsible owner. Confirm security controls and service recovery before closing the incident. Communicate what is confirmed, what remains under investigation, user or business exposure, and the next approved step.
