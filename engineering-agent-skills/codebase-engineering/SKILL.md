---
name: codebase-engineering
description: Build and improve robust, simple, maintainable codebases using idiomatic architecture and implementation patterns suited to the study case, technology, workload, and operating requirements.
---

# Codebase engineering

Deliver working software whose structure reflects the actual problem domain and whose quality can be demonstrated using relevant checks. Prefer the simplest conventional architecture that satisfies the requirements, including operational quality and expected growth.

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
| Frontend or mobile | User journeys, feature components, navigation, state, accessibility, network boundaries | Use the ecosystem's conventions |
| Infrastructure, automation, or CLI | Reproducible configuration, execution entry points, dependency management, idempotency and recovery | `devops-reliability` |

## Select common patterns by purpose

- Start with cohesive modules around business capabilities, workflow stages, or domain responsibilities. Use an ecosystem's conventional folder and package layout. Introduce layers when they separate meaningful responsibilities and keep dependencies flowing toward stable business rules or contracts. A small tool can have a small entry point and a few functions.
- Use layered or feature-based architecture for services with distinct transport, business rules, and persistence. Use ports and adapters when external integrations genuinely vary or need isolated testing. Consider a modular monolith when independent deployments would add coordination without benefit; separate processes when scaling, isolation, runtime, or ownership requires it.
- Use explicit data contracts and composable pipeline stages for data processing. Use event-driven patterns, durable outbox processing, or independent workers only when the workflow needs their guarantees. Match retries, acknowledgment, idempotency, and consistency to the actual behavior of the dependencies.
- Prefer ordinary language constructs and standard library or framework capabilities. Extract cohesive functions and types when they improve comprehension or enforce invariants. Keep interfaces close to their consumers and abstractions justified by real variation or dependency boundaries. Favor explicit control flow, meaningful names, typed or validated contracts, and clear error handling.
- Use existing implementation patterns and production contracts when extending a codebase. Simplify an established design incrementally where the benefit is evidenced. Preserve backward compatibility, data integrity, and behavior expected by existing callers.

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
