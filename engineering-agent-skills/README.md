# Engineering Agent Skills

Each skill consists of a named folder containing one self-contained `SKILL.md`. Share the folder or link directly to its Markdown file. The files use the [Agent Skills format](https://agentskills.io/specification) and contain workflow instructions and optional source links.

| Skill | Use it for |
| --- | --- |
| [Senior backend and DevOps practice](solve-backend-systems/SKILL.md) | Domain expertise, technical ownership, architecture, delivery, and stakeholder communication |
| [Build Web3 backends](build-web3-backends/SKILL.md) | Transaction safety, RPC integration, reconciliation, and finality |
| [Build data pipelines](build-data-pipelines/SKILL.md) | Airflow, Airbyte, Python ETL, CDC, warehouse transformations, and data marts |
| [Integrate homelab AI](integrate-homelab-ai/SKILL.md) | LiteLLM, LangChain, model routing, privacy, and evaluation |
| [Build Rust streaming APIs](build-rust-streaming-apis/SKILL.md) | Streaming protocols, backpressure, benchmarking, and infrastructure cost |

## Use in a project or another agent

- **Codex** — Copy the desired skill folder into `.agents/skills/` in the receiving repo and invoke it with `$skill-name`. [Codex skill locations](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)
- **Claude Code** — Copy the folder into the receiving repo's `.claude/skills/` and invoke it with `/skill-name`. [Claude Code skill locations](https://code.claude.com/docs/en/skills#choose-where-skills-load)
- **Claude Chat or Cowork** — Paste the Markdown into the conversation and ask Claude to follow it for the current task.
- **Other agents** — Use the client's documented skill directory. If the client has no skill loader, attach or paste the Markdown and ask the agent to apply it to your task.

For project-specific variants, copy the folder and edit its Markdown. If the original and variant will be installed together, give the variant a distinct folder name and update the frontmatter `name` to match.
