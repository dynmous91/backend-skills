---
name: systems-analysis-design
description: Analyze existing systems and design future ones. Elicit requirements, model workflows and data, compare architectures, and trace designs to acceptance criteria.
---

# Systems analysis and design

Work between business stakeholders, users, engineers, and operators. Determine how the system works today, what outcome it must support, and which design can meet that outcome within its constraints. Match the depth of the analysis and artifacts to the decision. Help the user settle the design before implementation when they ask for analysis or design.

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

## Analyze the current system

- Identify stakeholders, system boundaries, actors, responsibilities, upstream and downstream systems, and the source of truth for each important record. Compare interviews, documentation, observed workflows, and actual interfaces. Flag discrepancies and unknowns for confirmation.
- Trace the main user journeys, state transitions, and handoffs, including exception and manual paths. Identify business rules, constraints, costs, bottlenecks, and impact. Distinguish the current workflow from proposed changes when presenting it.
- Translate goals into functional requirements and measurable quality attributes such as security, privacy, availability, latency, accessibility, capacity, data integrity, cost, and recovery. Identify fixed constraints, negotiable preferences, assumptions, and the decision owners.

## Design and compare options

- Compare the current approach, process changes, reuse, and system changes where viable. Screen options against hard requirements before weighing benefits and tradeoffs. Assess viable options against the same dependencies, operating costs, skills needed, failure modes, and migration risk. Size throughput, concurrency, storage, or latency budgets when they could change the choice.
- Define component and trust boundaries, ownership of state, external interface contracts, data models and lifecycle, and behavior during failures and recovery. Represent the design with the smallest set of useful artifacts, such as a context diagram, process model, sequence diagram, interface table, or state machine.
- Confirm that each critical requirement has a design response and observable acceptance check. Validate assumptions with stakeholder walkthroughs, contract checks, or targeted experiments. Plan the transition from the current system, including data migration, cutover, rollback or recovery, and operating ownership. When old and new systems coexist, identify the authority for records in each phase and define how conflicts and duplicates are reconciled.
- Describe the capabilities, guarantees, integration boundaries, and acceptance checks of the proposed design before naming technologies. When technology selection is in scope, compare existing capabilities and plausible candidates against that design, including constraints on deployment, operations, data portability, and migration. Keep tool decisions open where the requirements or evidence are still unresolved.
- For prototype designs, let the expected demonstration and required fidelity determine the recommendation. For example, an interactive user journey, integration verification, and a realistic performance test require different capabilities. Identify those capabilities before evaluating candidate tools and recommend the option that most effectively satisfies the confirmed expectations within the project's constraints.

For a consequential cross-component design, establish the current data model and proposed additions or changes before committing to implementation. Separate facts settled by the existing system from unresolved product decisions; present each material open decision with a recommendation and consequence. Use the agreed design and interface contracts as the acceptance baseline. A design approval settles the documented scope, not unrelated changes or permissions to deploy.

## Design for measurable software and operational outcomes

For software and architecture analysis or design, bring in `devops-reliability` as a design concern. Establish how the proposed system will be built reproducibly, deployed, configured, monitored, secured, scaled, maintained, and recovered. Include relevant delivery and operating decisions in the requested analysis or design document. Match the operational model to the expected environment, team, workload, budget, and risk.

Define measurable quality targets and operating constraints before selecting an architecture or stack. Evaluate performance and resource efficiency even for small deployments. Current and projected workloads, latency sensitivity, capacity headroom, resource limits, operating cost, and growth expectations determine how much these factors should influence the recommendation. Establish which constraints are hard requirements and which metrics should be optimized, and explain tradeoffs when improving one metric affects another.

For full documents, use the metric comparison guidance in [artifact templates](references/artifact-templates.md#engineering-and-operational-metrics). Include the relevant metrics in the analysis and design, with a baseline or workload assumption, target, measurement method, and evidence status. Ask for decision-critical missing targets during scope confirmation. Identify a target as proposed when it has yet to be agreed, and distinguish estimated architecture behavior from measured results. Plan verification within the design; execute checks only when authorized.

Describe the intended outcome and recommended option in plain language for business stakeholders. Give engineers the responsibilities, contracts, tradeoffs, and open decisions needed to do the work. Deliver an analysis, recommendation, or design at the requested level of detail.

## Preferred analysis and design artifacts

For a standalone analysis or design request, propose the scope and obtain the user's confirmation before doing the work. Default to a full analysis or design document for the requested phase. Ask which document is needed when ambiguous, and confirm where to deliver it (chat or an agreed project documentation location). Honor a request for a shorter answer or another format. Keep the completed document within the confirmed scope and use a concise chat handoff when delivering files.

After confirmation, read [artifact templates](references/artifact-templates.md) for the requested document. Use the relevant sections and diagrams, including the smallest useful set of views needed to explain the design. If the user requests both analysis and design, deliver both. Link related records that already exist when they support the analysis.

## Engineering concerns

Use the following concerns to identify what could materially affect the design. Present only the concerns that influence the requested decision, together with necessary evidence, tradeoffs and open risks. Use specialist skills selectively for questions that need deeper expertise.

| Concern | Design questions and evidence |
| --- | --- |
| Correctness | What rules, invariants, input boundaries, and state transitions must hold? Which acceptance checks demonstrate them? |
| Security and privacy | Which assets and trust boundaries need protection? How are identities, permissions, secrets, and data lifecycle handled? |
| Scalability | What workload, concurrency, growth, quotas, and limiting resources determine capacity? |
| Performance | What latency, throughput, resource, and complexity budgets matter? How will representative workloads be measured? |
| Reliability | How do timeouts, retries, duplicates, unavailable dependencies, and restarts affect service and recovery? |
| Data integrity | Who owns state? Which consistency, transaction, concurrency, idempotency, and reconciliation guarantees are required? |
| Maintainability | Are responsibilities, contracts, coupling, ownership, and upgrade paths manageable? |
| Observability | Which logs, metrics, traces, alerts, and identifiers answer operational questions? |
| DevOps and delivery | How will the system be built, configured, promoted, and rolled back? Which delivery speed, deployment safety, and recovery objectives matter? |
| Testability | How do critical requirements map to normal, boundary, failure, and regression scenarios? |
| Cost | What development, infrastructure, service usage, migration, and operating costs drive the decision? |
| Extensibility | Which expected changes, compatibility requirements, and migration paths justify extension points? |
| Usability and accessibility | Can target users complete the workflow, understand errors, and use relevant accessibility features? |

## Architecture decision records (ADRs)

For consequential decisions that require a durable record within the agreed documentation scope, use the project's ADR convention or a concise record linked from the design. Include:

- **Title, status, and date** — Proposed, accepted, or superseded. Identify the decision owner where relevant.
- **Context and decision drivers** — Requirements, constraints, evidence, and why a decision is needed.
- **Options** — Plausible alternatives and their comparable costs, benefits, and risks.
- **Decision and rationale** — Chosen approach, supporting evidence, assumptions, and accepted tradeoffs.
- **Consequences and verification** — Implementation and operational effects, how to validate the decision, and conditions that would justify revisiting it.

Preserve superseded decisions and link to their successors when the rationale matters to future readers. Raise focused experiments, threat models, test designs, and runbooks as follow-up work when relevant, and deliver them when included in the request or agreed scope.

## Common concepts and choices

- **Process, context, and sequence.** A workflow or swimlane shows how actors hand off work, including manual exceptions. A context diagram shows the people and systems across the boundary. A sequence diagram shows who calls whom and in what order for one scenario. Select the view based on which ambiguity stakeholders need to resolve. [C4 diagram types](https://c4model.com/diagrams)
- **Data, states, and rules.** Use an entity model to clarify records, keys, and cardinality. Use a state machine when actions depend on lifecycle state. Use a decision table when combinations of inputs determine the outcome. Walk representative and exception cases through the chosen model and turn important rules into acceptance checks.
- **Decomposition and integration.** Use a modular design where one team can release a coherent unit and preserve shared invariants. Consider independently deployed services when ownership, scaling, or isolation justify the coordination cost. Compare request-response with asynchronous delivery using timing, consistency, failure behavior, and operational ownership.
- **Migration and coexistence.** Compare a single cutover with phased migration or parallel validation. A single cutover can suit small, reversible changes. Phased migration can limit exposure, with extra compatibility and reconciliation work. Decide using data volume, rollback options, source-of-truth risks, and the downtime budget.

**Research when needed.** Use applicable standards, official platform docs, or design case studies to clarify unfamiliar patterns and requirements. Check whether their scale, constraints, and transition costs match this system. Confirm requirements with stakeholders and cite the sources and assumptions behind consequential design decisions.
