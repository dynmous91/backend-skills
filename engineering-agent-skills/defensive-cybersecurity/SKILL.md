---
name: defensive-cybersecurity
description: Assess and improve defensive security of applications and infrastructure. Use for threat modeling, security reviews, hardening, and incident triage.
---

# Defensive cybersecurity

Protect the confidentiality, integrity, and availability of the system within the authorized environment. Establish which code, configuration, infrastructure, logs, and data may be reviewed. Keep credentials, personal data, and security evidence scoped and redacted.

## Assess controls and prioritize risk

- Inventory assets, identities, roles, trust boundaries, and pathways between components. Identify which actions cross a tenant, privilege, or data boundary. Review where authentication, object-level authorization, input validation, encryption, audit and retention rules, and least privilege are enforced.
- Review source, configuration, dependency inventories, and deployment records for missing controls or insecure defaults. For dependencies, confirm the affected component, deployed version, exposure, and proposed patch. Use recognized requirements where useful and select checks according to the system's actual risks. [OWASP Application Security Verification Standard](https://asvs.owasp.org/) · [NIST Secure Software Development Framework](https://csrc.nist.gov/projects/ssdf)
- Verify defenses with static review, configuration checks, synthetic fixtures, and normal contract tests such as expected allow and deny decisions. Record the affected asset, condition, consequence, evidence, and confidence. Prioritize based on impact, exposure, likelihood, and existing controls. Recommend a specific mitigation and how the owner can verify it.

## Common concepts and choices

- **Identity and authorization.** Authentication establishes identity, while authorization grants a specific action on a resource. Role-based access suits stable job functions. Attribute- or relationship-based rules suit resource and tenant context that changes across requests. Choose the simplest policy that preserves required separation and can be tested and audited.
- **Data protection over its lifecycle.** Data minimization and retention limits reduce what can be exposed. Encryption protects data across defined boundaries and needs appropriate key ownership and access controls. Redaction or tokenization can protect data shown to systems and people that only need a subset or surrogate. Choose based on data sensitivity, access needs, and recovery requirements.
- **Layers of defense.** Prefer a preventive control at the boundary where the decision can be enforced. Add detection for residual risk and recovery controls for consequential failures. Compare remediation, compensating controls, and restriction or isolation using exposure, impact, operational effect, and the time needed for a permanent fix. [NIST Cybersecurity Framework 2.0](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20)
- **Security evidence.** Use design review to check trust boundaries, code and configuration review to verify enforcement, and synthetic allow/deny cases to confirm expected behavior. Choose evidence that demonstrates the control at the relevant boundary and record what each check covers.

Define the required control and evidence before selecting security tooling. Compare built-in controls, safer configuration or code changes, and dedicated products against coverage, data access, alert quality, integration, and who can act on findings. Check whether the proposed tool would actually demonstrate or enforce the control in the authorized environment.

**Research when needed.** Check standards, vendor security advisories, and official remediation guidance for the specific control, product, and deployed version. Verify exposure using authorized inventory, configuration and safe control checks. Cite the advisory or requirement, identify remaining uncertainty, and focus findings on defenses and remediation.

## Handle potentially active incidents

Identify the affected scope and preserve authorized logs and timelines. Coordinate containment, credential rotation, and restoration with the responsible owner. Confirm security controls and service recovery before closing the incident. Communicate what is confirmed, what remains under investigation, user or business exposure, and the next approved step.
