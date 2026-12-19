# Engineering lifecycle quick reference

Use this note to select the right engineering skills for a project, feature, experiment, or production system. Start with the current phase and your desired outcome. Use the relevant skills from the collection and agree on the scope before moving into a new phase.

## Development through maintenance

| Phase | What to achieve | Skills and useful outputs |
| --- | --- | --- |
| 1. Discovery | Understand the business problem, users, constraints, and success criteria. | `senior-problem-solving`, `technical-communication` — problem and requirements |
| 2. Analysis | Understand the current system, data, requirements, risks, and feasibility. | `systems-analysis-design` — `ANALYSIS.md` |
| 3. Design | Choose an architecture, contracts, technologies, quality targets, deployment and security controls. | `systems-analysis-design`, `devops-reliability`, `defensive-cybersecurity` and domain skills — `DESIGN.md` and relevant decisions |
| 4. Development | Implement a simple, robust solution suited to the study case. | `codebase-engineering` and relevant backend, frontend, data, AI, Rust, or Web3 skills — working code and configuration |
| 5. QA and security | Verify business behavior, performance, resource use, resilience, security and acceptance criteria. | `software-qa`, `defensive-cybersecurity`, `penetration-test-assurance` as applicable — automation, results UI, findings and retests |
| 6. Release | Build, configure, deploy and verify an authorized release. | `devops-reliability` — CI/CD, deployment configuration, release evidence |
| 7. Operations | Monitor service health, performance, capacity, security events and incidents. | `devops-reliability`, `defensive-cybersecurity`, `debugging-investigation` — dashboards, alerts, runbooks |
| 8. Maintenance | Fix defects, update dependencies, patch vulnerabilities, optimize bottlenecks, and review recovery and operating costs. | Relevant domain, QA, DevOps and security skills — verified changes and updated documentation |

Use `project-documentation` throughout execution to maintain the README and reproducible instructions. Return to discovery, analysis or design whenever a new requirement, incident, measurement or risk warrants a change.

## Execution strategy

Use the shared operating workflow once across the selected skills. For an existing system, explore its code and contracts before settling design choices; classify material changes as clean fit, no established pattern, or pattern conflict. Resolve consequential decisions with the user under the applicable scope and approval rules.

- **Focused work:** handle directly with evidence and relevant checks.
- **Complex independent work:** when delegation is authorized and available, coordinate read-only explorers, scoped implementers and independent reviewers. Agree on cross-component contracts before parallel implementation and isolate concurrent writes.
- **Continuity:** for longer tasks or handoffs, apply [engineering orchestration](orchestration/engineering-orchestration/SKILL.md) and its context-management protocol. Track accepted decisions, task state, source revisions and verification evidence in existing authorized records; resume by checking that those records are current.
- **Delivery:** verify actual behavior against acceptance criteria, report checks and side effects, distinguish unresolved risks, and keep decisions in existing authorized project records. Use manual acceptance testing when real user or environment validation is needed.

## Security and engineering metrics throughout the cycle

- **Design:** Threat model, trust boundaries, functional requirements, performance budgets, service objectives and acceptance criteria.
- **Build and verify:** Business correctness, secure code and configuration, latency, throughput, data quality, resource consumption, and relevant automated security checks.
- **Release and operate:** Deployment speed and reliability, service availability, error rates, saturation, detection and recovery time, and actual operating cost.
- **Maintain:** Confirmed vulnerabilities and remediation age, quality and performance regressions, dependency updates, recovery verification, and operational improvement.

Choose measurable targets from the business requirements, study case, architecture, expected workload, and risk. Review actual results against those targets. Use accessible results and monitoring interfaces where the QA, security or operational workflow calls for them.

## Easy-to-use prompt pattern

Copy and fill in the relevant lines:

```text
Use engineering-agent-skills.
Project or study case: [business problem and context]
Current phase: [discovery / analysis / design / development / QA / security / release / operations / maintenance]
Objective: [what I want to achieve]
Expected outcome: [deliverable and success criteria]
Constraints: [existing stack, environment, budget, workload, or other requirements]
```

Examples:

- “Use engineering-agent-skills. Analyze and design an order-processing service. Establish the business requirements, architecture, security, and performance targets.”
- “Use engineering-agent-skills. Implement the approved design for this backend and provide a simple feature-testing UI.”
- “Use engineering-agent-skills. Verify the system against its design using automated QA, performance tests, and an accessible results dashboard.”
- “Use engineering-agent-skills. Review this deployment, set up server monitoring, and verify the approved release.”
- “Use engineering-agent-skills. Investigate this production issue and verify the fix, security implications, and regression coverage.”

For a focused task, specify the phase and objective. For a complete product build, agree on the relevant phases, deliverables, metrics, and deployment authorization. Use `senior-problem-solving` as the collection's entry point when a task crosses domains, or invoke the specialist skill directly.
