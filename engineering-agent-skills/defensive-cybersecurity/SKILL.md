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

## Handle potentially active incidents

Identify the affected scope and preserve authorized logs and timelines. Coordinate containment, credential rotation, and restoration with the responsible owner. Confirm security controls and service recovery before closing the incident. Communicate what is confirmed, what remains under investigation, user or business exposure, and the next approved step.
