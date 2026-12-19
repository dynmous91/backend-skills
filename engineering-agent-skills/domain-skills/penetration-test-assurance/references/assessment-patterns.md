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

## Assessment results interface

Provide a usable report viewer or assessment dashboard for an authorized reusable testing or reporting workflow. Start from the engagement objectives, scope, business risk, and requirement traceability. Use a compact overview and details for assessors, security engineers, and remediation owners as their access permits.

| View | Useful information |
| --- | --- |
| Engagement overview | Assessment name, authorized scope, target version and environment, time window, assessment status, and summary of risk and coverage |
| Test coverage and execution | Planned, running, completed, failed, blocked, excluded, or inconclusive scenarios; actual runner progress and last update when available; requirement or asset mapping |
| Findings and evidence | Risk, severity, confidence, validation status, affected asset or workflow, observed consequence, evidence references, and recommended fix |
| Remediation and retest | Assigned owners, fix status, remediation age, due date, retest evidence, resolved or accepted risk, and remaining exceptions |
| Summary and export | Counts with denominators, relevant trends and coverage gaps, residual risk, and access-controlled reporting or export appropriate to the audience |

Use the selected assessor's evidence or authorized tooling as the source of truth. Preserve engagement, target, test-run and finding identifiers. Display scope and evidence limitations and distinguish unvalidated scanner output from verified findings. For active assessments, expose current execution and progress only if the tooling provides that data. Respect the agreed pause conditions and restrict any authorized run controls to the configured assessment scope and authenticated roles.

Choose reporting interfaces that fit the assessment and workflow. Common candidates include:

| Tool | Suitable UI purpose |
| --- | --- |
| [ZAP reports](https://www.zaproxy.org/docs/desktop/addons/report-generation/) or approved web testing tool UI | Browse authorized web assessment results and relevant supporting evidence |
| [Greenbone/OpenVAS web interface](https://docs.greenbone.net/GSM-Manual/gos-24.10/en/web-interface.html) | Track authorized vulnerability assessment tasks and results when the relevant edition supports the required workflow |
| [DefectDojo](https://docs.defectdojo.com/) | Consolidate compatible assessment findings, manage triage and remediation, and track retest evidence |
| [Dradis Community Edition](https://dradis.com/ce/) | Organize authorized assessment evidence and collaborative pentest reporting where its community features meet the requirements |
| Existing approved reporting or small custom UI | Present the exact scope, coverage, finding, and retest model that the study case requires |

Confirm current edition, report formats, integration, data handling, and access requirements. A report can be generated locally or served through an approved project interface. Use `frontend-engineering` for custom layouts and `software-qa` for evidence traceability and UI verification.

Keep sensitive targets, evidence, credentials, and exploitable details available only to the authorized audience. Redact and restrict reports or exports according to the engagement rules. Verify the interface is reachable, the visible findings correspond to the actual assessment output, progress and coverage are accurate, filters and access restrictions function, and remediation or retest changes are reflected. Provide the approved report location or access and execution instructions.
