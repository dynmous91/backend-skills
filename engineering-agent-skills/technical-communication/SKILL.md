---
name: technical-communication
description: Explain technical findings and decisions, facilitate discovery, and write for CEOs, clients, CTOs, engineers, and other stakeholders.
---

# Technical communication

Understand what the audience needs to decide, understand, or do. Identify prior knowledge, constraints, and the appropriate detail. Keep the core message consistent across audiences and adjust language, context, and evidence.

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
