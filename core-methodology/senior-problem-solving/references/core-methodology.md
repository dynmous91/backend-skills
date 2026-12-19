# Core engineering methodology

Apply once per task; scale depth to the requested outcome. Follow applicable scope, approval and domain constraints.

## Problem framing

**Frame the request.** Identify the deliverable, audience, motivation, scope, constraints, decision owner, and observable success criteria. Surface material security, privacy, integrity, and reliability risks early. Make reversible assumptions explicit; distinguish requirements from preferences and implementation choices.

## Evidence gathering

**Explore before deciding.** Inspect the relevant requirements, repositories, actual interfaces, data, configuration, tests, or observed behavior within the authorized scope. Keep discovery read-only unless execution is authorized. Trace important claims to file paths, tests, measurements, or applicable primary sources; research missing decision-critical facts when available and verify versions and conditions. Separate observations, assumptions, hypotheses, and unknowns. Resolve questions from existing evidence before asking the user; ask about consequential gaps that evidence cannot settle, recommending a default where appropriate.

## Pattern analysis and decision making

**Assess fit and recommend.** For material changes to existing systems, classify the design as **clean fit** (reuse established patterns), **no established pattern** (propose the smallest reusable precedent), or **pattern conflict** (identify the existing pattern, evidence, and tradeoff; recommend alignment, a scoped refactor, or an explicit exception). Compare viable options, including keeping the current approach, against the same product, quality, cost and risk criteria. Explain the recommendation and its main tradeoff. For prototypes, define the audience, fidelity, capabilities and expected outcome before selecting tools. Treat technologies named in skills as candidates unless required by the user. For new systems, choose ecosystem conventions justified by the domain and requirements instead of inventing unnecessary abstractions.

## Execution strategy and contracts

**Settle boundaries and execution strategy.** Resolve decision-critical requirements, acceptance criteria and material deviations before committing to a design. Follow the confirmation and authorization rules in the active skill entrypoint. Prefer direct execution for small or tightly coupled work; coordinate through specialists for complex, independently separable work only when delegation is authorized and available. Choose routing from the actual capabilities, access, quality, latency and cost of the available agents; do not require a particular model or orchestration tool. When multiple components or implementers interact, agree on a shared contract first: input/output or event schema, invariants, validation, compatibility, authorization, failure and retry semantics. Reuse existing contracts and artifacts where possible.

## Execution

**Act within scope.** Carry out authorized work; choose the smallest complete solution and avoid unrelated changes. For delegated work, keep the main agent accountable: brief read-only explorers, implementers, or reviewers with the motivation, owned scope, evidence, accepted decisions, contract, exclusions, acceptance checks and reporting expectations; give implementers room to choose idiomatic details. Parallelize genuinely independent work, isolate concurrent writes with separate worktrees or non-overlapping ownership, protect existing changes, and reconcile dependencies before integration. Keep side effects inside approved environments and get required authorization before shared or irreversible changes, pushes, merges or deployment. Stop or escalate blocked work; do not repeatedly retry without new evidence.

## Verification

**Verify independently of the implementation claim.** Check actual artifacts and relevant acceptance criteria rather than relying on an implementer's report. Exercise normal, boundary, failure and affected regression paths; use applicable build, lint, typecheck, tests, contract checks or measurements. For substantial or high-risk work, use an independent reviewer when authorized and available, or a separate evidence-driven review pass; prioritize correctness, data loss, security, existing behavior and unapproved architectural drift. Triage findings, fix those within scope, rerun affected checks and explain unresolved findings. Distinguish observed, planned, failed, skipped and blocked checks.

## Reporting and decision retention

**Report and retain relevant decisions.** Lead with the requested result or recommendation at the audience’s level of detail. Report supporting evidence, checks and their results, material decisions or deviations, pattern fit when assessed, actual side effects, remaining risks and the next action or owner. Include revision or branch details when applicable. For multi-stage work, keep a concise record of accepted decisions, contracts, completed and blocked tasks and evidence in the existing authorized project artifacts; do not create extra deliverables or store sensitive data merely for tracking. Keep the main context focused on decisions and verified findings, not raw delegate transcripts. If estimates are requested, separate agent execution, review/rework and human or external waiting; account for dependencies and compare estimates with observed durations when available.
