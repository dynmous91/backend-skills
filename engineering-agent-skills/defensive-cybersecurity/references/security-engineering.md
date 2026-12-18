# Security engineering patterns and tools

Use the parts relevant to the study case. Start from assets, data sensitivity, trust boundaries, expected attacker capabilities, business impact, and existing controls. Choose supported security technologies that provide useful coverage and operational evidence within the project's constraints.

## Common engineering patterns

| Pattern | When and how it informs the design |
| --- | --- |
| Risk-driven threat modeling | Identify assets, entry points, data flows, identities, and trust boundaries. Use applicable threat categories, including spoofing, tampering, repudiation, disclosure, disruption, and privilege escalation. Connect material threats to controls and testable requirements. |
| Secure by design and secure defaults | Enforce validation and authorization at authoritative boundaries, protect data throughout its lifecycle, minimize access, fail safely, and choose appropriate initial configuration. |
| Least privilege and zero-trust principles | Authenticate identities, enforce resource-specific authorization, scope workload and deployment credentials, restrict trust across network and tenant boundaries, and periodically review access. |
| Defense in depth | Combine preventive, detective, and recovery controls based on residual risk. Assign an owner and a verification method for each critical control. |
| Secure development lifecycle and DevSecOps | Integrate relevant threat review, code checks, dependency and secret review, artifact verification, deployment checks, and vulnerability remediation into the normal development workflow. |
| Supply chain integrity | Maintain dependency provenance and an artifact inventory where needed. Protect build identities, review dependency updates, and verify signatures or attestations at appropriate trust boundaries. |
| Detection and response | Collect security-relevant events, protect logs, define actionable alerts, validate detection against safe synthetic events, and maintain incident response and recovery procedures. |

Use applicable requirements and recognized frameworks. OWASP ASVS helps define verifiable application and API requirements. NIST SSDF guides secure development practices. CIS Benchmarks provide technology-specific secure configuration guidance. Select the relevant requirements and versions based on the confirmed scope. [OWASP ASVS](https://asvs.owasp.org/) · [NIST SSDF](https://csrc.nist.gov/projects/ssdf) · [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks).

## Choose tools by security capability

Compare built-in ecosystem controls, existing organization tooling, and suitable open-source or managed candidates. A tool should have a defined security requirement, scan or data scope, expected evidence, owner, and remediation workflow. Check supported languages, frameworks, package formats, infrastructure providers, and versions before adopting a tool.

| Capability | Common tool candidates and decision criteria |
| --- | --- |
| Static application security testing (SAST) | Semgrep, CodeQL, language-native security analyzers, or an existing platform. Evaluate language/framework coverage, rule quality, custom rules, data handling, and false-positive effort. [Semgrep](https://docs.semgrep.dev/) |
| Software composition analysis (SCA) | OSV-Scanner, Dependabot, Snyk, Trivy, or ecosystem-native dependency auditing. Match lockfiles and dependencies; confirm affected versions, applicability, and remediation availability. [OSV](https://osv.dev/) |
| Secret detection | Gitleaks, platform-native secret scanning, or equivalent controls. Scope repository and commit history checks, redact findings, and coordinate rotation with the owner when exposure is confirmed. [Gitleaks](https://github.com/gitleaks/gitleaks) |
| Container and infrastructure configuration | Trivy, Checkov, provider-native policy or equivalent scanner. Match image formats, IaC types, orchestrator versions, and the team's security policies. [Trivy](https://trivy.dev/) · [Checkov](https://www.checkov.io/1.Welcome/What%20is%20Checkov.html) |
| Software inventory and provenance | Syft or ecosystem-supported SBOM generation, registry-native attestations, Sigstore/Cosign, and native signing verification. Define the artifact identity, producer, and verification boundary. [Sigstore](https://docs.sigstore.dev/) |
| Cloud posture and access | Cloud-native security inventory, IAM analysis, audit logs, Prowler or an approved posture platform. Compare provider coverage, required read permissions, account isolation, and remediation ownership. [Prowler](https://docs.prowler.com/introduction) |
| Dynamic application verification (DAST) | ZAP, Burp Suite or an existing approved scanner for authorized web and API environments. Match authentication support, application coverage, and non-disruptive test requirements. [ZAP](https://www.zaproxy.org/docs/) |
| Runtime detection and security monitoring | Native cloud security and audit services, Falco for relevant runtime environments, or a SIEM such as Wazuh, Elastic Security, or a managed platform. Evaluate signal coverage, retention, cost, privacy, response ownership, and detection quality. [Falco](https://falco.org/docs/) |

Choose a minimal set that covers the required controls. Establish actual impact and control behavior using code, configuration, authorized observations, or representative tests. Confirm tool findings and establish a review policy for false positives, exceptions, and remediation.

## Adapt to the system domain

- **Backend and API:** Verify identity, per-object and per-function authorization, tenant isolation, input contracts, business rules, resource limits, and external integration trust. Check sensitive data handling and expected allow/deny cases. Use applicable [OWASP API Security guidance](https://api-security.owasp.org/).
- **Cloud, containers, and DevOps:** Verify account and environment isolation, workload identity, network exposure, state and artifact protection, image and dependency trust, registry access, release permissions, and audit visibility. Apply relevant build-time and runtime controls.
- **Data and AI:** Verify source and retrieval scopes, dataset and output access, data retention and redaction, provider trust, user and tool authorization, and untrusted content boundaries. Design tests around the expected handling of sensitive records, invalid model outputs, or unauthorized actions. Choose evaluation and security checks appropriate to the actual architecture.
- **Frontend, mobile, and web:** Evaluate authentication/session handling, client-side exposure, platform permissions, data storage, network protections, trust boundaries, and authoritative server-side controls. Use platform and framework security guidance.
- **Web3:** Review key control, signer permissions, contract assumptions, transaction intent, replay and finality assumptions, and access boundaries at chain and application interfaces. Select chain-, contract-, and language-specific review tools and verification methods where applicable.

## Configuration and continuous verification

Treat security configuration as code. Use coherent, versioned policies and rules, descriptive names, explicit scope and severity thresholds, narrow permissions, redacted output, and ownership for triage. Integrate relevant checks at pull request, build, release, or scheduled intervals according to risk and the cost of delayed feedback. Define who can approve a time-bounded exception and the evidence needed to remove it. Apply `devops-reliability` guidance to deployment and policy configuration.

Record the control, affected asset, evidence source and revision, expected behavior, observed result, severity or business impact, and remediation owner. Protect sensitive evidence and avoid logging authenticating material. Consider metrics such as critical control coverage, confirmed exposure by severity and age, remediation time, exception expiry, detection coverage and response time. Derive targets from the security objectives and business risk, and label unverified assumptions and planned tests.

## Security monitoring dashboard

Design the security interface around the responsibilities of security engineers, service owners, and decision makers. Choose the relevant views from the study case and authorized evidence. Keep critical risk and remediation status easy to understand, and provide supporting details for investigation and verification.

| View | Useful information |
| --- | --- |
| Security overview | Actual control status, covered assets, confirmed exposures by severity and business impact, and outstanding remediation |
| Assets and coverage | Environment, component or workload, last successful check, relevant control requirements, and unknown or unavailable coverage |
| Findings | Affected asset or build, risk or severity, issue category, validation or confidence status, evidence reference, owner, age, and remediation deadline or status |
| Alert and detection monitoring | Relevant events and alert state, affected asset, detection time, incident status, and authorized investigation or response references |
| Trends and remediation | Open and resolved findings, aging, control coverage over time, exception expiry, remediation duration, and verification status |

Use structured results from scanners, automated control tests, approved logs and telemetry, or authorized evidence imports. Normalize findings consistently, preserve upstream source identifiers, timestamps, scope and confidence, and deduplicate where the evidence supports equivalence. Make scan errors, stale telemetry, unknown status and unverified findings visible as distinct states. Never infer a control passes solely because a scan returned no findings.

Consider existing native views or open-source and self-hosted candidates according to the use case:

| Tool | Suitable UI purpose |
| --- | --- |
| [DefectDojo](https://docs.defectdojo.com/) | Centralized vulnerability findings, triage, remediation tracking, metrics, and supported scan imports |
| [Wazuh dashboard](https://documentation.wazuh.com/current/user-manual/wazuh-dashboard/index.html) | Relevant host, security event, configuration, and detection monitoring |
| [OpenSearch Dashboards](https://docs.opensearch.org/latest/dashboards/) | Query, explore, and visualize approved security events and structured results |
| [Prowler](https://docs.prowler.com/introduction) | Cloud security and posture findings, with an interface where supported by the selected edition |
| [Grafana OSS](https://grafana.com/oss/grafana/) | Security outcome and telemetry metrics where suitable data sources, alert rules, and access are established |

Verify edition features, license, import formats, data retention, permissions, deployment requirements and operating cost. Prefer the smallest toolchain that provides the needed security visibility and evidence management. For a custom UI, use `frontend-engineering` guidance and stable finding or run identifiers; include the relevant risk information in text as well as visual severity indicators.

Limit access by role and applicable asset or tenant scope. Protect evidence and scan artifacts, redact secrets and sensitive payloads, and use approved retention and export rules. If live checks are in scope, show execution and data freshness using actual runner state. Verify representative data flows, finding status changes, authorization, and report access. Hand off the actual authorized dashboard or report location with the relevant configuration and access information.
