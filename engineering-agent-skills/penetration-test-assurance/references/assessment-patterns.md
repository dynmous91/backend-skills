# Authorized assessment patterns and tools

Select methods based on the system owner's assurance objectives, explicitly authorized targets and techniques, expected impact, available test environment, and assessment boundaries. Use the least disruptive method that can establish meaningful evidence. Reserve higher-impact testing for an engagement whose rules explicitly permit it and whose safeguards cover the risk.

## Common assessment workflow

1. **Scope and rules of engagement.** Establish authorized assets, environments, test identities, allowed testing techniques, rate or impact limits, excluded operations, data handling, the time window, emergency contacts, and pause conditions. Resolve third-party ownership and authorization where applicable.
2. **Architecture and asset inventory.** Use approved inventories, routes or API specifications, network/service records, configurations, and architecture documents to establish coverage and important trust boundaries. Identify missing information and validate scope before active discovery.
3. **Test design.** Map material threats and controls to the assessment criteria. Use a mixture of review, authorized observations, automated checking, and controlled verification. Select representative accounts, permissions, inputs, and environmental conditions.
4. **Evidence and findings.** Confirm applicability, document the observed behavior and impact, and record the target version and configuration, scope, conditions, tool or technique, confidence, and relevant coverage limitations. Escalate material incidents or unexpected effects using agreed contacts and pause rules.
5. **Remediation and retesting.** Agree on root-cause fixes or compensating controls, owners, priorities, and closure criteria. Verify the affected control on the relevant version, include regression checks, and preserve a record of remaining risk and retest results.

Use established methods and reference versions applicable to the engagement. [OWASP Web Security Testing Guide](https://owasp.org/projects/web-security-testing-guide) covers web testing scenarios; [OWASP ASVS](https://asvs.owasp.org/) provides application verification requirements; [OWASP API Security](https://api-security.owasp.org/) describes API risk areas; [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks) supports platform configuration review.

## Select assessment methods and tools

Tool selection depends on the authorized environment and the question to be answered. Determine which checks are passive or read-only, which send active requests, which require credentials, and what data the tool stores. Review tool versions, scope settings, supported protocols, rules, and reporting or evidence needs before use. Prefer approved test environments and synthetic data for active validation. Avoid redundant tools with the same coverage.

| Assessment area | Candidate tools and evidence |
| --- | --- |
| Web applications and APIs | Burp Suite, ZAP, HTTP clients, existing API contract and security test harnesses. Use approved identities and routes to evaluate authentication, authorization, session lifetime, input and response contracts, business logic, and security configuration. [Burp Suite](https://portswigger.net/burp/documentation) · [ZAP](https://www.zaproxy.org/docs/) |
| Approved network and service inventory | Existing asset records, cloud inventory, approved Nmap service discovery, or an existing scanner. Compare observed exposure and configuration to the authorized inventory using suitable impact limits. [Nmap](https://nmap.org/book/man.html) |
| Network and TLS configuration | Platform audit tools, approved packet captures or Wireshark, TLS inspection such as OpenSSL or testssl.sh, and configuration review. Check protocol settings, access policy, and certificate or service identity in the authorized environment. |
| Vulnerability and dependency assessment | Approved scanner such as Tenable Nessus or Greenbone/OpenVAS where appropriate, plus OSV-Scanner, Trivy, or existing SCA. Confirm component versions, reachability, affected configuration, and actual risk using available evidence. |
| Cloud, IAM, containers, and IaC | Cloud-native inventory and audit services, Prowler, Checkov, Trivy, approved Kubernetes security checks. Assess permissions, exposure, workload isolation, sensitive configuration, deployment and artifact trust, and available evidence. [Prowler](https://docs.prowler.com/introduction) · [Trivy](https://trivy.dev/) |
| Source and artifact review | Semgrep, CodeQL, language-specific analysis, dependency and secret scanning, and manual review. Trace findings to implemented controls and deployed versions. Coordinate access and evidence sensitivity. |
| Specialized systems | For mobile, AI, data platforms, smart contracts, or industrial systems, select protocol-, platform-, or language-specific review tools and qualified expertise based on the assessment's permitted methods and critical trust boundaries. |

Use automated checks to identify areas for review and document coverage. Corroborate findings with authorized observations, configuration, or representative functional evidence. Coordinate assessor-led intrusive confirmation and retests where the assurance objective requires them.

## Risk and coverage records

Maintain a compact test coverage matrix for the confirmed assessment:

| Asset or workflow | Security requirement or threat | Method and authorized environment | Expected control | Result, evidence, confidence | Status or coverage gap |
| --- | --- | --- | --- | --- | --- |

For findings, use a consistent structure containing title, affected asset or version, scope, requirement, validated condition, impact, severity rationale, evidence references, remediation, owner, and retest status. Capture the minimum evidence necessary to reproduce the issue within the authorized setting.

Use a recognized severity method where helpful, such as CVSS with its vector and assumptions. For published vulnerabilities, EPSS or known-exploited catalogs may inform prioritization alongside actual system exposure, attack prerequisites, data sensitivity, business impact, compensating controls, and remediation effort. Keep technical severity and the organization's remediation priority explicit. [CVSS](https://www.first.org/cvss/) · [EPSS](https://www.first.org/epss/).

Useful assurance metrics include coverage of critical workflows and control requirements, confirmed findings by business impact, unresolved exposure, time to remediation, and retest closure rate. Record excluded, unavailable, or inconclusive controls and the revision or environment tested. A report should communicate the residual risk and the evidence that supports it.
