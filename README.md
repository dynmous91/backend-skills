# backend-skills

Reusable Agent Skills for senior technical and business work. The collection covers investigation, systems analysis, design, review, operations, and professional communication. Each skill has a `SKILL.md` in its own folder, with optional supporting references.

Start with [senior problem solving](engineering-agent-skills/core-methodology/senior-problem-solving/SKILL.md) for one entry point across the collection. It identifies which domains matter to the request, applies their relevant checks, and brings the findings together in one answer. Use the specialist skills directly when a task calls for deeper work in that domain.

Use the [engineering lifecycle quick reference](engineering-agent-skills/LIFECYCLE.md) to choose the development phase and formulate a request, from discovery through maintenance and continuous security.

Each skill explains common real-world concepts, compares viable approaches, and gives criteria for choosing among them. When a relevant concept or implementation detail falls outside the skill, use its research guidance to check primary sources, confirm applicability, and document the evidence behind the recommendation.

Start with the problem, existing context, and requirements. Compare approaches and the capabilities they need before evaluating specific tools. Named technologies illustrate candidates or existing stacks. When a tool choice is in scope, weigh evidence, compatibility, operational ownership, cost, and migration tradeoffs.

Sixteen core and domain skills use the centralized [operating workflow](engineering-agent-skills/core-methodology/senior-problem-solving/SKILL.md#shared-operating-workflow). They frame the request, establish evidence, choose an approach, verify the work, and report the result. Domain sections supply specialized concepts and checks; the orchestration companion adds task coordination and context continuity when needed.

For standalone analysis or design requests, the skills ask the user to confirm scope and deliverables before proceeding. Full [analysis and design documents](engineering-agent-skills/core-methodology/systems-analysis-design/SKILL.md#preferred-analysis-and-design-artifacts) are the default within the confirmed scope. Use additional experiment, investigation, security, test design, operational, or documentation patterns when the requested work calls for them.

| Skill | Use it for |
| --- | --- |
| [Engineering orchestration](engineering-agent-skills/orchestration/engineering-orchestration/SKILL.md) | Complex coordination, contracts, independent verification and context continuity |
| [Senior problem solving](engineering-agent-skills/core-methodology/senior-problem-solving/SKILL.md) | Computer science, data analysis, and business decisions |
| [Systems analysis and design](engineering-agent-skills/core-methodology/systems-analysis-design/SKILL.md) | Requirements, current workflows, architecture, data flow, and acceptance criteria |
| [Codebase engineering](engineering-agent-skills/core-methodology/codebase-engineering/SKILL.md) | Simple, robust implementation and idiomatic project structure adapted to the study case and domain |
| [Debugging and investigation](engineering-agent-skills/core-methodology/debugging-investigation/SKILL.md) | Reproduction, competing hypotheses, causal evidence, and regression verification |
| [Software QA](engineering-agent-skills/core-methodology/software-qa/SKILL.md) | Requirements-driven test automation, performance and quality metrics, accessible test reports and monitoring dashboards, release readiness |
| [AI engineering](engineering-agent-skills/domain-skills/ai-engineering/SKILL.md) | Model behavior, evaluation, LLM workflows, data quality, and operations |
| [Data engineering](engineering-agent-skills/domain-skills/data-engineering/SKILL.md) | Python, SQL, Airflow, Airbyte, CDC, warehouses, and data quality |
| [Backend engineering](engineering-agent-skills/domain-skills/backend-engineering/SKILL.md) | Node.js, TypeScript, Go (Golang), APIs, PostgreSQL, Redis, and distributed services |
| [Frontend engineering](engineering-agent-skills/domain-skills/frontend-engineering/SKILL.md) | Business-oriented UI, backend-integrated feature testing, accessible and responsive UX, and user-facing quality |
| [Rust engineering](engineering-agent-skills/domain-skills/rust-engineering/SKILL.md) | Ownership, concurrency, async systems, streaming, and performance |
| [Web3 engineering](engineering-agent-skills/domain-skills/web3-engineering/SKILL.md) | Blockchain integrations, transaction safety, RPC, indexing, and finality |
| [Defensive cybersecurity](engineering-agent-skills/domain-skills/defensive-cybersecurity/SKILL.md) | Threat modeling, secure design, DevSecOps, security monitoring dashboards, controls, and incident triage |
| [Penetration test assurance](engineering-agent-skills/domain-skills/penetration-test-assurance/SKILL.md) | Authorized assessment methods and tools, accessible findings reports and dashboards, coverage, risk, remediation, and retesting |
| [DevOps and reliability](engineering-agent-skills/domain-skills/devops-reliability/SKILL.md) | Infrastructure and configuration, CI/CD, server monitoring dashboards, open-source observability, capacity, and recovery |
| [Technical communication](engineering-agent-skills/core-methodology/technical-communication/SKILL.md) | Discovery, explanations, feedback, and executive or client presentations |
| [Project documentation](engineering-agent-skills/core-methodology/project-documentation/SKILL.md) | Product-oriented and reproducible READMEs for projects, experiments, automation, and executed engineering work |

Install all seventeen skills together in a project where you intend to use the collection. Run `./engineering-agent-skills/install.sh /path/to/project` to link the same skills for Codex, Claude Code, Gemini CLI, and compatible clients on macOS or Linux. See the [installation and reuse guide](engineering-agent-skills/README.md) for activation and cloud or chat clients.

[Browse the skill folders](engineering-agent-skills/) and share them as source files.
