# Engineering Agent Skills

Each skill consists of a named folder containing `SKILL.md` and any supporting references. Install the engineering collection together as sibling skill folders to make cross-skill loading available. Share the entire folder for an individual skill so it can read its references when needed. The files use the [Agent Skills format](https://agentskills.io/specification) and contain workflow instructions and optional source links.

Apply the concepts and decision criteria to the problem first. Evaluate named tools as candidates when the task calls for a technology decision or the existing environment already uses them.

Every skill contains the same [operating workflow](senior-problem-solving/SKILL.md#shared-operating-workflow) so it works independently. When updating the shared behavior in this collection, apply the same change to every copy.

Start with [senior problem solving](senior-problem-solving/SKILL.md) when you want one skill to draw on the relevant domains. It includes a domain guide and can be used independently. Use the specialists below for additional depth or focused assignments.

- For requirements and architecture, use [systems analysis and design](systems-analysis-design/SKILL.md). For bugs or unexplained behavior, use [debugging and investigation](debugging-investigation/SKILL.md).
- For building or improving a codebase, use [codebase engineering](codebase-engineering/SKILL.md) with the relevant domain skill. It guides architecture patterns, idiomatic project structure, implementation, and verification based on the study case.
- For quality, robustness, and release readiness, use [software QA](software-qa/SKILL.md). For authorized assessment scope, findings, remediation and control verification, use [penetration test assurance](penetration-test-assurance/SKILL.md).
- For domain expertise, use [AI engineering](ai-engineering/SKILL.md), [data engineering](data-engineering/SKILL.md), [backend engineering](backend-engineering/SKILL.md), [Rust engineering](rust-engineering/SKILL.md), [Web3 engineering](web3-engineering/SKILL.md), [defensive cybersecurity](defensive-cybersecurity/SKILL.md), or [DevOps and reliability](devops-reliability/SKILL.md).
- For stakeholder discussions, explanations, and presentations, use [technical communication](technical-communication/SKILL.md).
- For project and experiment READMEs, use [project documentation](project-documentation/SKILL.md). It covers execution, architecture, results, and reproducibility.

## Engineering artifact patterns

Standalone analysis and design assignments start with user confirmation of scope, deliverable, depth, and location. Full documents are the default for the requested phase. Select the additional patterns relevant to the confirmed scope and reuse existing project documentation when possible.

| Pattern | Skill |
| --- | --- |
| System analysis and design documents, engineering concerns, and ADRs | [Systems analysis and design](systems-analysis-design/SKILL.md#preferred-analysis-and-design-artifacts) |
| Experiment design | [Senior problem solving](senior-problem-solving/SKILL.md#experiment-design-pattern) |
| Root cause analysis | [Debugging and investigation](debugging-investigation/SKILL.md#root-cause-analysis-rca-pattern) |
| Threat modeling | [Defensive cybersecurity](defensive-cybersecurity/SKILL.md#threat-modeling-pattern) |
| Test design | [Software QA](software-qa/SKILL.md#test-design-pattern) |
| Operational runbook | [DevOps and reliability](devops-reliability/SKILL.md#operational-runbook-pattern) |
| Project README | [Project documentation](project-documentation/SKILL.md#preferred-readme-structure) |

## Use in a project or another agent

- **Codex** — Copy all of the named skill folders into `.agents/skills/` in the receiving repo, or install them together in your user skill directory. Invoke `$senior-problem-solving` as the entry point or `$skill-name` for a focused task. [Codex skill locations](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
- **Claude Code** — Copy all of the named skill folders into the receiving repo's `.claude/skills/` or your user skill directory. Verify that `codebase-engineering/SKILL.md` and its `references/domain-patterns.md` are present alongside the other skills. Invoke `/senior-problem-solving` as the entry point or `/skill-name` for a focused task. [Claude Code skill locations](https://code.claude.com/docs/en/skills#choose-where-skills-load)
- **Claude Chat or Cowork** — Provide the relevant skill files and their references, or install the skills together if the client supports it. For implementation work, include `codebase-engineering` as well as the relevant domain skill.
- **Other agents** — Use the client's documented skill directory. If the client has no skill loader, attach or paste the Markdown and ask the agent to apply it to your task.

For project-specific variants, copy the folder and edit its Markdown. If the original and variant will be installed together, give the variant a distinct folder name and update the frontmatter `name` to match.
