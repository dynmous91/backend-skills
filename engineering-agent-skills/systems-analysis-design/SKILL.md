---
name: systems-analysis-design
description: Analyze existing systems and design future ones. Elicit requirements, model workflows and data, compare architectures, and trace designs to acceptance criteria.
---

# Systems analysis and design

Work between business stakeholders, users, engineers, and operators. Determine how the system works today, what outcome it must support, and which design can meet that outcome within its constraints. Match the depth of the analysis and artifacts to the decision.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

## Analyze the current system

- Identify stakeholders, system boundaries, actors, responsibilities, upstream and downstream systems, and the source of truth for each important record. Compare interviews, documentation, observed workflows, and actual interfaces. Flag discrepancies and unknowns for confirmation.
- Trace the main user journeys, state transitions, and handoffs, including exception and manual paths. Identify business rules, constraints, costs, bottlenecks, and impact. Distinguish the current workflow from proposed changes when presenting it.
- Translate goals into functional requirements and measurable quality attributes such as security, privacy, availability, latency, accessibility, capacity, data integrity, cost, and recovery. Identify fixed constraints, negotiable preferences, assumptions, and the decision owners.

## Design and compare options

- Compare the current approach, process changes, reuse, and system changes where viable. Screen options against hard requirements before weighing benefits and tradeoffs. Assess viable options against the same dependencies, operating costs, skills needed, failure modes, and migration risk. Size throughput, concurrency, storage, or latency budgets when they could change the choice.
- Define component and trust boundaries, ownership of state, external interface contracts, data models and lifecycle, and behavior during failures and recovery. Represent the design with the smallest set of useful artifacts, such as a context diagram, process model, sequence diagram, interface table, or state machine.
- Confirm that each critical requirement has a design response and observable acceptance check. Validate assumptions with stakeholder walkthroughs, contract checks, or targeted experiments. Plan the transition from the current system, including data migration, cutover, rollback or recovery, and operating ownership. When old and new systems coexist, identify the authority for records in each phase and define how conflicts and duplicates are reconciled.
- Describe the capabilities, guarantees, integration boundaries, and acceptance checks of the proposed design before naming technologies. When technology selection is in scope, compare existing capabilities and plausible candidates against that design, including constraints on deployment, operations, data portability, and migration. Keep tool decisions open where the requirements or evidence are still unresolved.

Describe the intended outcome and recommended option in plain language for business stakeholders. Give engineers the responsibilities, contracts, tradeoffs, and open decisions needed to do the work. Deliver an analysis, recommendation, or design at the requested level of detail.

## Common concepts and choices

- **Process, context, and sequence.** A workflow or swimlane shows how actors hand off work, including manual exceptions. A context diagram shows the people and systems across the boundary. A sequence diagram shows who calls whom and in what order for one scenario. Select the view based on which ambiguity stakeholders need to resolve. [C4 diagram types](https://c4model.com/diagrams)
- **Data, states, and rules.** Use an entity model to clarify records, keys, and cardinality. Use a state machine when actions depend on lifecycle state. Use a decision table when combinations of inputs determine the outcome. Walk representative and exception cases through the chosen model and turn important rules into acceptance checks.
- **Decomposition and integration.** Use a modular design where one team can release a coherent unit and preserve shared invariants. Consider independently deployed services when ownership, scaling, or isolation justify the coordination cost. Compare request-response with asynchronous delivery using timing, consistency, failure behavior, and operational ownership.
- **Migration and coexistence.** Compare a single cutover with phased migration or parallel validation. A single cutover can suit small, reversible changes. Phased migration can limit exposure, with extra compatibility and reconciliation work. Decide using data volume, rollback options, source-of-truth risks, and the downtime budget.

**Research when needed.** Use applicable standards, official platform docs, or design case studies to clarify unfamiliar patterns and requirements. Check whether their scale, constraints, and transition costs match this system. Confirm requirements with stakeholders and cite the sources and assumptions behind consequential design decisions.
