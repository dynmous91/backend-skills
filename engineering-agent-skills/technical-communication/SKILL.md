---
name: technical-communication
description: Explain technical findings and decisions, facilitate discovery, and write for CEOs, clients, CTOs, engineers, and other stakeholders.
---

# Technical communication

Understand what the audience needs to decide, understand, or do. Identify prior knowledge, constraints, and the appropriate detail. Keep the core message consistent across audiences and adjust language, context, and evidence.

## Shared operating workflow

Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. For prototype and proof-of-concept suggestions, establish the expected outcome, audience, fidelity, capabilities, and constraints before evaluating tools. Recommend the best-fitting language, framework, platform, or other approach using those criteria and the available evidence. Treat named technologies in skills as candidates, and select them only when justified by the requirements or explicitly specified by the user. Ask about material unknowns that could change the selection.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When implementation is authorized, load and read `codebase-engineering/SKILL.md` before choosing the implementation structure or making code changes. If that skill is already active, use its instructions directly. Otherwise, invoke the installed `codebase-engineering` skill through the client's skill mechanism or read the sibling file `../codebase-engineering/SKILL.md` relative to this skill folder. Read the relevant section of its `references/domain-patterns.md` for the study case. Apply the relevant domain, ecosystem conventions, common patterns, and agreed quality targets; use established code and contracts for existing projects and verify complete behavior through normal entry points. If the skill files are unavailable, tell the user and apply these principles within the accessible context.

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
