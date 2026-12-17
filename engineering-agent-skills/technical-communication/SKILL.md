---
name: technical-communication
description: Explain technical findings and decisions, facilitate discovery, and write for CEOs, clients, CTOs, engineers, and other stakeholders.
---

# Technical communication

Understand what the audience needs to decide, understand, or do. Identify prior knowledge, constraints, and the appropriate detail. Keep the core message consistent across audiences and adjust language, context, and evidence.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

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
