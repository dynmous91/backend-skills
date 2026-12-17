---
name: web3-engineering
description: Analyze and review blockchain and Web3 systems, transaction security, contract integrations, indexing, RPC behavior, reconciliation, and finality.
---

# Web3 engineering

Own the transaction and integration architecture for decentralized applications. Define supported networks, value at risk, allowed signers, and the guarantees that the API, queue, persistence, signer, and RPC providers must deliver together.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

## Analyze chain behavior and integration risk

- Identify which state is authoritative on-chain and which data is derived off-chain. Document chain identity, assumptions about finality, custody and upgrade authority, and the trust placed in providers, indexers, or bridges. Verify those assumptions for the actual chain and contract version before recommending changes.
- For discrepancies, align observations by chain, block height and hash. Compare receipt status and intended contract effects with indexed events, application state, and user-visible status. Distinguish provisional chain data, provider lag, and a bug in the application or projection. State what evidence would change the conclusion.
- In an integration review, examine contract interfaces, expected events, amount encoding, approvals and permissions, provider coverage, and backwards compatibility. Communicate which guarantees users can rely on, who owns reconciliation, and the risk that remains before economic settlement.

## Common concepts and choices

- **Freshness versus finality.** A recent block is useful for responsive status displays, while settlement or irreversible fulfillment needs the chain's appropriate finality policy. Pin reads that must agree to the same block context. Choose the policy using exposure, user latency, chain rules, and any separate layer-two settlement dependency. [Ethereum JSON-RPC block parameters](https://ethereum.org/developers/docs/apis/json-rpc/#the-block-parameter)
- **Direct reads versus indexed projections.** Direct RPC reads suit low-volume state lookups and independent verification. An indexer suits history, joins, and high-volume queries, with checkpointing and canonical-chain reconciliation overhead. Hybrid designs can serve from an index and verify consequential decisions against a trusted chain view.
- **Signing and custody.** Compare user-managed signing, a scoped custody service, and multi-party approval where appropriate. Choose according to who can authorize movement, what can be recovered, limits on automation, separation of duties, and the risk borne by users and operators.
- **On-chain versus off-chain state.** Put shared commitments that require independent verification on-chain when its latency, privacy, and fees fit. Keep private data and application workflow off-chain when the product needs stronger access control or rapid updates. Describe which record governs each decision and how disagreements are reconciled.

**Research when needed.** Verify unfamiliar chain behavior against protocol specifications, network and provider docs, and the deployed contract's verified interface and version. Check finality and provider capabilities for the actual network. Use read-only checks or an authorized test network for unresolved behavior, and cite the sources behind the risk decision.

## Senior engineering ownership

- Agree with product, security and operations on the maximum value at risk, trusted custody boundary, finality policy, and who can pause and resume writes. Treat a change to those guarantees as a product and risk decision. Make unresolved risk and its owner visible before rollout.
- Own the consistency between chain observations, the internal ledger, and the customer status. Design reconciliation and read-only status access as first-class capabilities. Define the evidence that permits each transaction state transition and give support a clear explanation of pending, settled, and recoverable states.
- Plan migrations for intents already in progress. Decide who owns nonce allocation during cutover, how old workers drain, and how the recovery plan preserves pending hashes and authorization. Gate rollout on reconciliation evidence and watch pending age, provider disagreement, and ledger drift. Assign an operator and a pause threshold when real funds are involved.

## Submission and reconciliation

- Treat the signer as a privileged service. Choose external signing or scoped managed custody to match the product. Never request or log seed phrases or private keys. Validate caller and tenant, network, sender, recipient, amount, and allowed transaction intent before signing or relaying. Keep privileged endpoints separate from read traffic where isolation warrants it. Use integer base units or exact decimals for value and fees.
- Model durable intent separately from broadcast attempts. Scope idempotency to the caller and operation, store a canonical request fingerprint, and reject conflicting reuse of the same key. Reserve or serialize nonce allocation per chain and signer when the service manages signing. Record replacements and their relationship to the original intent.
- Make submission and reconciliation safe across crashes and RPC timeouts. Persist the signed transaction hash before submission when possible. Protect any stored signed payload as a broadcastable credential until it is obsolete. When submission is ambiguous, reconcile by hash and canonical chain and account state. If rebroadcast is needed, reuse the exact signed bytes. For a policy-approved EVM fee replacement, keep the signer, chain, nonce, and payment intent, and track both hashes. Block a fresh-nonce attempt while an earlier attempt can still produce the economic effect. Before settling, verify canonical inclusion, execution success, the intended payment effect, and the required finality. Document chain-specific rules, including L2 settlement where relevant. [Ethereum JSON-RPC](https://ethereum.org/developers/docs/apis/json-rpc/)
- For chain consumers, record checkpoint block hashes, detect canonical-chain conflicts, and invalidate or replay derived state after a reorg. Apply projection updates and checkpoints atomically where possible. Define event identity and deduplication with chain, block context, and event position. For webhooks, keep a durable delivery record and scope replay protection and signing to the receiver.

## Operating choices

Choose integration tools after establishing the required chain and contract support, finality guarantees, custody policy, expected load, and budget. Compare direct RPC, a managed provider, and existing indexing services on the trust assumptions and access patterns that matter. Evaluate SDKs in the team's stack, such as Node.js/TypeScript or Go, for network compatibility, operations, and maintenance. Keep intents and status in an authoritative durable store that supports the required write guarantees. If caching is justified, include network and relevant block context in cache keys and define staleness handling. Give RPC reads deadlines and bounded retries, and apply separate retry rules to transaction submission. Verify that fallback providers agree on network and support the required methods and block semantics.

Prove the lifecycle in a local chain or authorized testnet with disposable keys and test funds. Exercise concurrent duplicate requests, timeout after broadcast, process restart, failed receipt, delayed finality, provider disagreement, and reorg recovery where applicable. Verify that each authorized intent creates at most one canonical payment and one business ledger entry, and that uncertainty remains visible until reconciliation. Report the environment, evidence and remaining risks. Explain to stakeholders when users see a pending versus settled transaction and what mechanism prevents duplicate business effects. Use the team's product requirements as the authority for network, custody, and finality decisions.
