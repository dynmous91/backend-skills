# Engineering Agent Skills

Each skill consists of a named folder containing `SKILL.md` and any supporting references. Install the engineering collection together as sibling skill folders to make cross-skill loading available. Share the entire folder for an individual skill so it can read its references when needed. The files use the [Agent Skills format](https://agentskills.io/specification) and contain workflow instructions and optional source links.

Apply the concepts and decision criteria to the problem first. Evaluate named tools as candidates when the task calls for a technology decision or the existing environment already uses them.

The 16 core and domain skills contain the same [operating workflow](senior-problem-solving/SKILL.md#shared-operating-workflow) so it works independently. When updating the shared behavior in this collection, apply the same change to every copy. The orchestration companion adds optional depth without running the shared workflow again. The workflow follows evidence-led discovery, architectural pattern fit, scoped decisions, contract-first coordination, implementation, independent verification, and evidence-based reporting. It scales from a single agent to coordinated specialists only when delegation is authorized and worthwhile.

Start with [senior problem solving](senior-problem-solving/SKILL.md) when you want one skill to draw on the relevant domains. It includes a domain guide and can be used independently. Use the specialists below for additional depth or focused assignments.

## Collection architecture

The collection separates the reusable method, coordination of complex work, and domain-specific engineering expertise.

| Layer | Responsibility | Entry point |
| --- | --- | --- |
| Core methodology | Problem framing, evidence gathering, pattern analysis, decisions, execution and verification | [Senior problem solving](senior-problem-solving/SKILL.md#shared-operating-workflow) |
| Orchestration | Task decomposition, authorized delegation, shared contracts and integration | [Engineering orchestration](engineering-orchestration/SKILL.md) |
| Context and knowledge management (orchestration) | Context isolation, decision persistence, progress tracking, feedback loops and context compression | [Context management protocol](engineering-orchestration/references/context-management.md) |
| Domain skills | Software, AI, data, security, operations, quality and communication expertise | Choose the relevant specialists below |

The core methodology applies once per task. Domain skills provide the technical criteria. Load orchestration when coordinating independent work or retaining continuity across a substantial multi-stage task; it also supports single-agent work and never grants permission to delegate or mutate external systems.

The [engineering lifecycle quick reference](LIFECYCLE.md) maps development and maintenance phases to the skills and provides a reusable prompt pattern.

- For requirements and architecture, use [systems analysis and design](systems-analysis-design/SKILL.md). For bugs or unexplained behavior, use [debugging and investigation](debugging-investigation/SKILL.md).
- For building or improving a codebase, use [codebase engineering](codebase-engineering/SKILL.md) with the relevant domain skill. It guides architecture patterns, idiomatic project structure, implementation, and verification based on the study case.
- For quality, robustness, and release readiness, use [software QA](software-qa/SKILL.md). For authorized assessment scope, findings, remediation and control verification, use [penetration test assurance](penetration-test-assurance/SKILL.md).
- For domain expertise, use [AI engineering](ai-engineering/SKILL.md), [data engineering](data-engineering/SKILL.md), [backend engineering](backend-engineering/SKILL.md), [Rust engineering](rust-engineering/SKILL.md), [Web3 engineering](web3-engineering/SKILL.md), [defensive cybersecurity](defensive-cybersecurity/SKILL.md), or [DevOps and reliability](devops-reliability/SKILL.md).
- For clear user journeys and functional UIs that represent business requirements and verify backend features, use [frontend engineering](frontend-engineering/SKILL.md) together with the applicable business and service domain skills.
- For stakeholder discussions, explanations, and presentations, use [technical communication](technical-communication/SKILL.md).
- For project and experiment READMEs, use [project documentation](project-documentation/SKILL.md). It covers execution, architecture, results, and reproducibility.

## Five engineering principles

The collection adopts the useful engineering practices behind a CTO-style orchestration workflow without forcing a CTO role or multi-agent execution on routine work.

| Area | What the collection implements |
| --- | --- |
| Skill architecture | Explicit role, responsibilities, shared stages, decision rules, scope guardrails, evidence-based output, and capability-based routing when needed. |
| Engineering methodology | Explore before acting, verify claims, assess pattern fit, compare alternatives against shared criteria, and recommend a justified approach. |
| Multi-agent orchestration | Optional complexity-based decomposition, scoped explorer/implementer/reviewer briefs, independent work isolation, contract-first coordination and accountable integration. |
| Quality assurance and governance | Acceptance criteria, authorization gates, compatibility and contract checks, independent verification, risk-based review, side-effect reporting, and user acceptance testing when required. |
| Context and knowledge management | Context isolation, decision persistence, progress tracking, outcome feedback, and evidence-preserving compression and resume. |

These are operating principles, not mandatory output sections. A straightforward request uses only the relevant guidance; a cross-system project applies the shared workflow, relevant domain skills and orchestration depth appropriate to its scope.

## Engineering artifact patterns

Standalone analysis and design assignments start with user confirmation of scope, deliverable, depth, and location. Full documents are the default for the requested phase. Select the additional patterns relevant to the confirmed scope and reuse existing project documentation when possible.

| Pattern | Skill |
| --- | --- |
| System analysis and design documents, engineering concerns, and ADRs | [Systems analysis and design](systems-analysis-design/SKILL.md#preferred-analysis-and-design-artifacts) |
| Experiment design | [Senior problem solving](senior-problem-solving/SKILL.md#experiment-design-pattern) |
| Root cause analysis | [Debugging and investigation](debugging-investigation/SKILL.md#root-cause-analysis-rca-pattern) |
| Threat modeling | [Defensive cybersecurity](defensive-cybersecurity/SKILL.md#threat-modeling-pattern) |
| Security monitoring and findings UI | [Defensive cybersecurity](defensive-cybersecurity/SKILL.md#security-monitoring-and-findings-ui) |
| Penetration-test results and assessment UI | [Penetration test assurance](penetration-test-assurance/SKILL.md#penetration-test-results-and-assessment-ui) |
| Test design | [Software QA](software-qa/SKILL.md#test-design-pattern) |
| Automated performance testing and accessible QA results monitoring | [Software QA](software-qa/SKILL.md#automated-performance-and-software-quality-metrics) |
| Operational runbook | [DevOps and reliability](devops-reliability/SKILL.md#operational-runbook-pattern) |
| Server monitoring dashboards and open-source observability | [DevOps and reliability](devops-reliability/SKILL.md#server-monitoring-and-operational-dashboards) |
| Project README | [Project documentation](project-documentation/SKILL.md#preferred-readme-structure) |

## Use in a project or another agent

All clients use the same skill folders and reference files when you select this engineering collection or one of its skills for your task. Install the collection only in projects where you intend to use it.

### Project-scoped installation

For local development on macOS or Linux, run the installer from the repository root and specify the receiving project:

```sh
./engineering-agent-skills/install.sh /path/to/project
```

The installer links all named skill directories from the collection into the selected project's `.agents/skills/` and `.claude/skills/`. Keep the collection checkout available. Both clients read the same linked files. Existing skill folders with different sources are preserved and reported. To distribute the collection with a project, copy the named skill folders, including their reference files, into the project skill directories.

### Activate the collection

| Client | Location and activation |
| --- | --- |
| Codex | Project `.agents/skills/`. Invoke `$senior-problem-solving` or `$skill-name`. [Codex skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) |
| Claude Code | Project `.claude/skills/`. Invoke `/senior-problem-solving` or `/skill-name`. [Claude Code skills](https://code.claude.com/docs/en/skills#choose-where-skills-load) |
| Gemini CLI | Project `.agents/skills/` is a supported shared location. Use `/skills list` to confirm discovery and ask Gemini to use `senior-problem-solving`. Approve the skill activation in its UI when prompted. [Gemini CLI skills](https://geminicli.com/docs/cli/skills/) |
| Other Agent Skills-compatible clients | Install the same collection in the client's documented skill directory and invoke the appropriate skill. [Agent Skills format](https://agentskills.io/specification) |
| Chat or cloud clients | Upload or provide the relevant skill folders, references, and named companion skills through the client's supported mechanism. If there is no skill loader, attach the corresponding Markdown files and ask the model to apply them. Local file links are available to local clients. |

For implementation tasks, verify that the client can discover and activate `codebase-engineering`, the domain skill, and `project-documentation`. The skill folder contains `SKILL.md` and its `references/domain-patterns.md`. Restart or refresh the client after installing new skills if needed.

For project-specific variants, copy the folder and edit its Markdown. If the original and variant will be installed together, give the variant a distinct folder name and update the frontmatter `name` to match.
