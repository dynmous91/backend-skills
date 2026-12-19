# Context and knowledge management

Use this protocol when a task has substantial state, interdependent components, multiple delegated roles, an interruption, or a handoff. Prefer existing task trackers, design documents, ADRs and test reports over new files. Do not persist secrets, personal data, unrelated chat transcripts or speculative claims. Use session-local summaries if the user has not authorized durable storage.

## 1. Context isolation

The main agent retains the **control context**: user intent, scope and approvals, accepted decisions, critical contracts, task dependencies, verified evidence and remaining risks. Workers receive only the relevant **execution context**: scoped brief, applicable evidence, contract revision, expected output and limits. Preserve detailed exploration and logs at their authorized source; pass concise findings and references to the orchestrator. Isolation reduces token overhead and also protects access boundaries, but does not override permissions.

## 2. Decision persistence

For an important product or architectural decision, use the existing project decision record or approved documentation. Capture:

- Decision ID, status (proposed, accepted, superseded), owner and source of approval.
- The question, alternatives, chosen option, rationale and tradeoff.
- Scope, assumptions and relevant evidence or revision references.
- Affected contracts, tasks, acceptance criteria and conditions for revisiting.

Do not treat a proposal, model inference or delegate suggestion as accepted. When a decision changes, supersede the prior record and notify dependent tasks. On resumption, verify against the user's latest instructions and current repository or project state rather than re-asking settled questions or following stale decisions.

## 3. Progress tracking

Track only tasks worth coordinating. Use the project's tracker when it exists, or a compact working-state table. An example schema:

| Task | Owner | Dependencies | State | Deliverable / revision | Acceptance evidence | Next action / blocker |
| --- | --- | --- | --- | --- | --- | --- |
| API-01 | Implementer | DEC-01 | Pending | API contract v2 | Contract tests required | Await design approval |

Use a status appropriate to the project: pending, ready, running, blocked, awaiting review, verified, failed or cancelled. Mark work **verified** only when acceptance evidence supports it. Record blockers and completion evidence as they occur; avoid polling or claiming progress without changes. Check dependencies before starting dependent tasks. Reconcile the tracker with actual artifacts and test results before reporting delivery.

## 4. Feedback loops

At meaningful milestones, compare expected and observed outcomes: acceptance evidence, defect/rework categories, verification gaps, cost and duration when measured. For parallel execution, distinguish the elapsed critical path from total agent work and human or external waiting time. If the project tracks estimates, record estimate, actual, conditions, variance and its likely cause. Use repeated, comparable evidence to adjust future decomposition, estimates, routing or check coverage; do not turn a single unusual result into a universal rule. Persist lessons only where authorized and useful, and clearly separate measurements from assumptions. A feedback record improves subsequent decisions; it does not imply model retraining or automatic memory.

## 5. Context compression and resume

Create a checkpoint before a meaningful handoff, likely context limit, interruption, or after a significant decision or completed milestone. Compress raw detail into a compact factual record with:

- Objective, agreed scope, exclusions and decision owners.
- Repository or artifact identity and current revision, environment and permissions.
- Accepted decisions with provenance and superseded choices.
- Relevant contract versions, invariants, and task dependencies.
- Tasks and their status; changed artifacts, verification results and links or file references.
- Unresolved problems, assumptions, blockers, environment side effects, and the next action.

Do not remove critical qualifiers, failure evidence, approval constraints or links to supporting detail. Keep facts, conjectures, and unverified reports separate. On resume, read current user instructions and authoritative artifacts; verify revisions and task state, reconcile conflicts, and recheck changed evidence before continuing. A checkpoint never extends authorization. If the evidence behind a consequential finding is unavailable, label it unverified and reconstruct only within permitted scope.

## Handoff invariant

A new agent or resumed session should be able to answer: what was requested, what was approved, what is already done, how it was verified, what still matters, and what it may do next. If not, preserve the missing evidence or identify the gap before continuing.
