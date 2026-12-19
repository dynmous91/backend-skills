---
name: technical-communication
description: Explain technical findings and decisions, facilitate discovery, and write for CEOs, clients, CTOs, engineers, and other stakeholders.
---

# Technical communication

Understand what the audience needs to decide, understand, or do. Identify prior knowledge, constraints, and the appropriate detail. Keep the core message consistent across audiences and adjust language, context, and evidence.

## Shared operating workflow

Apply this collection-specific workflow when the user selects `engineering-agent-skills`, invokes a member skill, or adopts the collection for the current project. Keep the same workflow and companion-skill guidance across AI clients. Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs. When a companion skill applies, use the client's skill catalog to activate or read that skill first, honoring its access or consent flow. A client with file access may resolve an installed sibling `<skill-name>/SKILL.md` or locate the collection root and find the named skill under `core-methodology/`, `orchestration/`, or `domain-skills/`; read its relevant linked references. Apply the same instructions regardless of the client. If the companion skill is unavailable, tell the user and continue with the guidance accessible in the confirmed scope.

Use the canonical core methodology when available: activate `senior-problem-solving` through the client's skill catalog and read its `references/core-methodology.md` only once. With file access, resolve the collection root and use `core-methodology/senior-problem-solving/references/core-methodology.md`, or the installed sibling `senior-problem-solving/references/core-methodology.md`. If the reference is unavailable, apply this compact fallback and the domain guidance below:

1. Frame scope, requirements, constraints, risk and observable success criteria.
2. Explore read-only evidence before deciding; verify claims, cite relevant artifacts, separate assumptions and ask only consequential unresolved questions.
3. Assess established pattern fit (clean fit, no precedent, or conflict); compare viable options against requirements, recommend the best fit and explain tradeoffs.
4. Settle material decisions and acceptance criteria; prefer direct execution for small work and coordinate independent tasks only when delegation is authorized. Agree on shared contracts first when components interact.
5. Execute only authorized, scoped work; preserve existing changes, isolate concurrent modifications, respect environment and side-effect boundaries, and stop or escalate blocked work.
6. Verify actual artifacts and relevant normal, boundary, failure and regression behavior; use separate evidence-driven review for consequential changes and an independent reviewer when authorized and available.
7. Report results, verification evidence, decisions and deviations, pattern fit, side effects, outstanding risks and next actions. Retain necessary decisions and task state only in authorized project records.

For complex coordinated execution or long-running work that needs reliable handoffs, load the companion skill `engineering-orchestration` using the mechanism above. Use its relevant orchestration or context-management guidance; this does not authorize delegation, expand scope, or require a separate tracking artifact for small tasks.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When the confirmed work includes implementing operational monitoring for a server, application, or infrastructure, load `devops-reliability` and its server monitoring guidance. Select appropriate tools, including suitable open-source choices, and provide a reachable operational dashboard backed by real telemetry and relevant service and resource metrics. Define actionable alerts, access, and verification. Keep monitoring design proposals within the agreed scope for analysis or design only.

When implementation is authorized, load and read `codebase-engineering/SKILL.md` before choosing the implementation structure or making code changes. If that skill is already active, use its instructions directly. Otherwise, invoke the installed `codebase-engineering` skill through the client's skill mechanism or resolve the installed `codebase-engineering/SKILL.md` or the collection file `core-methodology/codebase-engineering/SKILL.md` using the companion-skill mechanism above. Read the relevant section of its `references/domain-patterns.md` for the study case. Apply the relevant domain, ecosystem conventions, common patterns, and agreed quality targets; use established code and contracts for existing projects and verify complete behavior through normal entry points. If the skill files are unavailable, tell the user and apply these principles within the accessible context.

When the confirmed scope includes a frontend, product interface, or feature-testing UI, load `frontend-engineering` and its relevant quality guidance using the companion-skill mechanism. Design the interface from the business requirements, user workflow, and actual backend or domain contracts. Verify the relevant feature through a clear, accessible, responsive UI when implementation and testing are authorized.

When the confirmed work includes QA, test automation, or software performance evaluation, load `software-qa` using the companion-skill mechanism. Derive scenarios, metrics, thresholds, workload, and evidence from the study case, analysis, design, and actual system contracts. For authorized reusable QA automation or performance testing workflows, provide a reachable results report or monitoring UI tied to real test outcomes, including live monitoring when active test execution requires it.

When the confirmed scope includes reusable defensive security monitoring, security assessment automation, or penetration-test reporting, load `defensive-cybersecurity` or `penetration-test-assurance` as appropriate. Provide an accessible, authorized monitoring or findings interface backed by actual security evidence, with relevant scope, coverage, risk, validation state, and remediation or retest status. Use live progress where the authorized workflow and tooling require it. Keep sensitive findings and evidence within approved access boundaries.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Listen and explain

- Ask targeted discovery questions about the outcome, constraints, current workflow, examples, and who owns decisions. Reflect the actual concern back in plain language and confirm assumptions that would materially change the advice.
- Start with the main finding or recommendation and why it matters to the reader. Explain how it works in short, logical steps, defining terms when needed. Use a diagram, small example, comparison, or concrete measure when it improves understanding. Build up to implementation detail at the audience's pace.
- Separate observations, interpretations, assumptions, and open questions. When disagreeing, summarize the other position fairly, give the evidence and tradeoff behind your recommendation, and describe what would change your view. Give feedback against the work and its impact, with a practical next step.

## Tailor professional communication

- **CEO, sponsor, or client** — Outcome, business impact, options, cost or risk, confidence, and decision needed. Translate technical signals into effects on users, delivery, or operations.
- **CTO or system owner** — Design boundaries, alternatives, dependencies, evidence, security, operating cost, and migration or recovery implications.
- **Engineers and operators** — Contract, reproduction or verification steps, relevant observability, rollout or recovery, and ownership.

For a written decision, capture the agreement, rationale, owner, and next checkpoint. For investigative updates, communicate impact, current status, evidence, mitigation, and timing of the next update. For presentations, lead with the takeaway and use supporting details to answer the audience's likely questions.

## Common concepts and choices

- **Discovery interviews and process walkthroughs.** An interview reveals a stakeholder's goals, constraints, and vocabulary. A walkthrough shows how work moves through tools and people. A facilitated workshop helps resolve competing interpretations. Select the format based on which uncertainty matters and include people who handle exceptions.
- **Decision brief versus technical record.** A short brief helps a sponsor choose among options and understand value or risk. An architecture decision record preserves a technical choice, its context, and consequences for the team. A walkthrough or presentation suits decisions that need discussion. Capture any resulting agreement in a form people can find later. [Architecture decision records](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html)
- **Examples, diagrams, and data.** Use a concrete example to explain behavior, a diagram to explain relationships or flow, and a table to compare criteria or quantify impact. Match detail to audience knowledge and separate what the evidence supports from your interpretation. [GOV.UK guidance on sharing findings](https://www.gov.uk/service-manual/user-research/sharing-user-research-findings)
- **Channels and feedback.** Use a synchronous discussion for ambiguity or sensitive tradeoffs. Use an async note for review time, accountability, and future reference. In feedback, describe the observed behavior, its impact, and the next action. Confirm that the recipient understood the decision and ownership.

Choose the format and channel from the audience's decision, access needs, and need to discuss or retain the result. Use the team's established medium when it serves that purpose. Select presentation, diagramming, or collaboration software once those needs are clear.

**Research when needed.** Verify unfamiliar domain facts in primary sources and use the audience's approved terminology where available. For new reporting or facilitation formats, consult established guidance and adapt it to the audience and decision. Cite substantive evidence and disclose uncertainty in plain language.

## Explain production ownership

For an interview, résumé, project review, or client handoff, connect the relevant stack to one outcome the engineer actually owned. Explain the original constraint, the decision and tradeoff, the role of each relevant component, and how the change behaved in release and production. Support impact claims with verified measurements, such as p95 latency at comparable load, throughput at a stated error rate, recovery time, or operating cost per completed task. Record the baseline, time window, and workload when they matter. Describe a test result, estimate, or team outcome with its actual scope and attribution.
