---
name: codebase-engineering
description: Build and improve robust, simple, maintainable codebases using idiomatic architecture and implementation patterns suited to the study case, technology, workload, and operating requirements.
---

# Codebase engineering

Deliver working software whose structure reflects the actual problem domain and whose quality can be demonstrated using relevant checks. Prefer the simplest conventional architecture that satisfies the requirements, including operational quality and expected growth.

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

## Identify the project domain

Read the study case, requirements, agreed architecture, and existing repository before choosing a structure. Identify the deliverable, normal entry point, actors or data consumers, core workflow, runtime and deployment needs, expected workload, state ownership, and acceptance criteria. For a new codebase, choose the most suitable ecosystem based on those expectations and its established conventions. Ask about material unknowns that could change the design.

Use the domain and existing conventions to select patterns. For examples and domain-specific invariants, read the relevant section of [domain patterns and study cases](references/domain-patterns.md). Combine domains when warranted by the actual project. Use available specialist skills for decisions requiring deeper expertise.

| Project domain | Codebase focus | Optional specialist |
| --- | --- | --- |
| Backend service | Business capabilities, request contracts, persistence, transactions, external integrations | `backend-engineering` |
| Data pipeline or warehouse | Data contracts, ingestion, deterministic transformations, data quality, orchestration, replay | `data-engineering` |
| AI or ML system | Data and model inputs, inference, tools, evaluations, versioning, cost and latency | `ai-engineering` |
| Concurrent or streaming system | Ownership, event contracts, bounded work, ordering, recovery, resource lifetimes | `rust-engineering` when applicable |
| Web3 system | RPC and chain adapters, transaction state, signing boundaries, finality, reconciliation | `web3-engineering` |
| Frontend or mobile | Business-oriented user journeys, feature-testing UI, backend contracts, navigation, state, accessibility and responsiveness | `frontend-engineering` |
| Infrastructure, automation, or CLI | Reproducible configuration, execution entry points, dependency management, idempotency and recovery | `devops-reliability` |

## Select common patterns by purpose

- Start with cohesive modules around business capabilities, workflow stages, or domain responsibilities. Use an ecosystem's conventional folder and package layout. Introduce layers when they separate meaningful responsibilities and keep dependencies flowing toward stable business rules or contracts. A small tool can have a small entry point and a few functions.
- Use layered or feature-based architecture for services with distinct transport, business rules, and persistence. Use ports and adapters when external integrations genuinely vary or need isolated testing. Consider a modular monolith when independent deployments would add coordination without benefit; separate processes when scaling, isolation, runtime, or ownership requires it.
- Use explicit data contracts and composable pipeline stages for data processing. Use event-driven patterns, durable outbox processing, or independent workers only when the workflow needs their guarantees. Match retries, acknowledgment, idempotency, and consistency to the actual behavior of the dependencies.
- Prefer ordinary language constructs and standard library or framework capabilities. Extract cohesive functions and types when they improve comprehension or enforce invariants. Keep interfaces close to their consumers and abstractions justified by real variation or dependency boundaries. Favor explicit control flow, meaningful names, typed or validated contracts, and clear error handling.
- Use existing implementation patterns and production contracts when extending a codebase. Simplify an established design incrementally where the benefit is evidenced. Preserve backward compatibility, data integrity, and behavior expected by existing callers.

### Assess pattern fit against the repository

For a material extension, locate a comparable existing feature and its entry point, module boundary, contracts and tests. Record the specific files that establish the pattern. If the feature fits, reuse those conventions; if no analogue exists, propose the smallest precedent future features can reuse. If a design conflicts with an established convention, compare adapting the design, refactoring the affected boundary, and a contained exception. Review the final diff against the chosen pattern and approved deviations rather than enforcing speculative conventions.

## Implement the study case

1. Inspect the repository's manifests, entry points, tests, conventions, and existing domain modules. Establish how the requested feature is expected to run. Start a new project only when the assignment requires it.
2. Identify the smallest complete workflow that meets the acceptance criteria, including normal execution, external boundaries, required persistence or outputs, and the important failure cases. Implement it through the real entry point and then complete the rest of the requested behavior.
3. Keep configuration and secrets outside source values, make dependency versions and execution reproducible, and handle predictable errors at their appropriate boundaries. Use explicit contracts, resource bounds, and safe recovery at points where work can fail, repeat, or run concurrently. Apply appropriate validation, authorization, and data protection.
4. Verify the completed functionality with the project's normal build, checks, and executable entry points. Exercise representative inputs, relevant failure or retry paths, and existing behavior affected by the change. Add focused tests when needed for the requested guarantees. Where performance, throughput, data quality, reliability, or operating cost matters, measure representative conditions when authorized and record the evidence.
5. Provide the necessary local execution instructions, configuration, and results in the project's README using `project-documentation`. Apply relevant `devops-reliability` and `software-qa` guidance to the actual delivery and operating needs. Keep the final handoff focused on the requested codebase, key decisions, verification, and material limitations.

## Review codebase quality

- **Correctness and robustness:** Business rules, contracts, state transitions, error paths, compatibility, concurrency, retry safety, and state after interrupted work are appropriate for the study case.
- **Simplicity and maintainability:** Modules express coherent responsibilities, names explain intent, relevant logic is reusable, dependencies have a purpose, and abstractions are easy to trace. Every file or dependency supports the requested behavior, runtime, testing, delivery, or documentation.
- **Domain conventions:** File organization, entry points, package names, API or schema contracts, migration or data workflows, and test locations follow the selected ecosystem and the study case's needs.
- **Operational quality:** Use the relevant measured or proposed targets, including performance, resource efficiency, reliability, security, deployment repeatability, observability, recovery, and cost. A successful build alone establishes compilation or packaging, while functional checks establish behavior and representative measurements establish operational quality.

For analysis or design only, deliver the confirmed design and explain the relevant implementation patterns. Build or change the codebase when implementation is authorized.
