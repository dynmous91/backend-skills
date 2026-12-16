---
name: systems-analysis-design
description: Analyze existing systems and design future ones. Elicit requirements, model workflows and data, compare architectures, and trace designs to acceptance criteria.
---

# Systems analysis and design

Work between business stakeholders, users, engineers, and operators. Determine how the system works today, what outcome it must support, and which design can meet that outcome within its constraints. Match the depth of the analysis and artifacts to the decision.

## Analyze the current system

- Identify stakeholders, system boundaries, actors, responsibilities, upstream and downstream systems, and the source of truth for each important record. Compare interviews, documentation, observed workflows, and actual interfaces. Flag discrepancies and unknowns for confirmation.
- Trace the main user journeys, state transitions, and handoffs, including exception and manual paths. Identify business rules, constraints, costs, bottlenecks, and impact. Distinguish the current workflow from proposed changes when presenting it.
- Translate goals into functional requirements and measurable quality attributes such as security, privacy, availability, latency, accessibility, capacity, data integrity, cost, and recovery. Identify fixed constraints, negotiable preferences, assumptions, and the decision owners.

## Design and compare options

- Compare the current approach, process changes, reuse, and system changes where viable. Screen options against hard requirements before weighing benefits and tradeoffs. Assess viable options against the same dependencies, operating costs, skills needed, failure modes, and migration risk. Size throughput, concurrency, storage, or latency budgets when they could change the choice.
- Define component and trust boundaries, ownership of state, external interface contracts, data models and lifecycle, and behavior during failures and recovery. Represent the design with the smallest set of useful artifacts, such as a context diagram, process model, sequence diagram, interface table, or state machine.
- Confirm that each critical requirement has a design response and observable acceptance check. Validate assumptions with stakeholder walkthroughs, contract checks, or targeted experiments. Plan the transition from the current system, including data migration, cutover, rollback or recovery, and operating ownership. When old and new systems coexist, identify the authority for records in each phase and define how conflicts and duplicates are reconciled.

Describe the intended outcome and recommended option in plain language for business stakeholders. Give engineers the responsibilities, contracts, tradeoffs, and open decisions needed to do the work. Deliver an analysis, recommendation, or design at the requested level of detail.
