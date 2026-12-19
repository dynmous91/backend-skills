---
name: engineering-orchestration
description: Coordinate complex engineering work across components, agents, or sessions. Use for task decomposition, authorized delegation, interface contracts, integration, progress tracking, decision records, and context compaction or handoffs.
---

# Engineering orchestration

Apply the collection's core methodology once, using the shared operating workflow in the active domain skill or `senior-problem-solving`. This companion controls coordination and continuity, not the product architecture or technical implementation. The user owns product decisions and the main agent owns the verified outcome. Follow the user's scope, approval rules, access restrictions and actual runtime capabilities. If delegation is unavailable or unauthorized, execute directly and use the same coordination principles as needed.

## Choose the execution strategy

- **Small or tightly coupled work:** use a single agent and the relevant domain skill; avoid separate tasks, trackers or orchestration documents.
- **Multi-stage work:** decompose by observable outcome, dependency or decision gate. Read [context management](references/context-management.md) for long-running work, likely interruptions, or handoffs even when no other agents are needed.
- **Independent components or substantial review:** delegate only if authorized, available and likely to improve quality or reduce the critical path. Select agents based on actual capabilities, data access, quality, cost, latency and task requirements; honor the user's routing preferences. Run dependent tasks in order; parallelize independent tasks and prevent overlapping writes.

## Task decomposition and ownership

Begin with the agreed objective, acceptance criteria, current system evidence, constraints and authorized scope. Divide the work into complete, independently verifiable outcomes rather than arbitrary file edits. Each consequential task has an owner, prerequisites, deliverable, permitted write boundary and completion evidence. Identify blocking decisions and dependencies; distinguish completed implementation from validated acceptance.

Use the smallest meaningful task graph. When work affects multiple components, designate an integration owner and define who settles interface changes. The orchestrator retains authoritative state and verifies claims; a delegate's report is evidence to check, not acceptance by itself.

## Delegate and coordinate

Brief each worker with:

- Objective, business motivation and relevant verified evidence.
- Owned scope, excluded work, accepted decisions and architectural patterns.
- Dependencies, shared contract revision and write location.
- Expected observable behavior, acceptance checks and reporting requirements.
- Limits on side effects, resources and retries.

Explorers are read-only and report file references, observations, uncertainty and viable options. Implementers choose idiomatic implementation details inside the brief. Reviewers check actual changes against requirements, existing behavior, security, data integrity and agreed patterns; distinguish new defects from pre-existing issues. Isolate concurrent modifications with separate worktrees or explicit non-overlapping ownership. No unauthorized pushes, merges, deployments or shared-environment changes.

Keep control with the orchestrator. Verify significant exploration claims, reconcile conflicting findings, validate changes and test evidence, integrate only compatible work, and report unresolved issues. When a task is blocked, identify the missing prerequisite or decision; do not repeatedly retry without new evidence.

## Contract management

Before independent implementation of interacting components, reuse or define one versioned shared contract within the approved project scope. Include only relevant dimensions:

- Interface, endpoint or event, payload schema, field semantics and invariants.
- Authentication, authorization and data sensitivity.
- Validation, errors, retries, timeouts, idempotency and compatibility.
- State ownership and ordering where applicable.
- Representative examples and contract acceptance checks.

Supply both sides the same contract revision. If one side requires a change, identify affected consumers and settle compatibility before changing it. Reconcile implementation with the agreed contract using producer/consumer checks, integration tests or a representative end-to-end exercise; do not infer compatibility from independent successful builds.

## Continuity and handoff

For work likely to outlive the immediate context, use [context management](references/context-management.md) for context isolation, decision persistence, progress state, outcome feedback, compression and resume checks. Keep task and decision records in existing authorized project artifacts or transient working context; no unnecessary project files or unrelated persistent memory.

## Quality gates and delivery

For substantial coordinated implementation, define completion by observable requirements, not by how many agents have finished. Apply only relevant gates:

1. **Scope and design:** decision-critical requirements, approved constraints and cross-component contracts are settled; apply the collection's authorization rules.
2. **Implementation:** inspect actual changes, integration compatibility and deviations from the agreed design; protect existing work.
3. **Verification:** review prioritized risks with suitable checks (correctness, data integrity, security, regressions and pattern fit). For a substantial change, use a separate evidence-driven review or authorized independent reviewer and retest resolved findings.
4. **Handoff:** state what is verified, failed or blocked, what remains a judgement call, and which release or acceptance decision belongs to the user or operator.

Finish with the actual task state, branches/revisions where applicable, check results, side effects, material decisions, pattern fit and any unresolved work. Explicitly identify unperformed checks. When manual acceptance testing is needed, provide a short list of user journeys with expected outcomes, the intended environment and remaining sign-off; do not enable flags, change shared environments or deploy without the required authorization.
