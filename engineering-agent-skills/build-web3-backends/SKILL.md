---
name: build-web3-backends
description: Design secure Web3 backends for transaction submission, signing, RPC integration, finality, retries, and reorg recovery.
---

# Build Web3 backends

Start with the business operation, supported networks and chain IDs, value at risk, allowed signers, and the point at which the product can tell users an operation succeeded. Trace the existing API, job queue, persistence, signing service, RPC provider and user-visible state before changing them. State the security and correctness requirements up front.

## Senior engineering ownership

- Agree with product, security and operations on the maximum value at risk, trusted custody boundary, finality policy, and who can pause and resume writes. Treat a change to those guarantees as a product and risk decision. Make unresolved risk and its owner visible before rollout.
- Own the consistency between chain observations, the internal ledger, and the customer status. For an ambiguous payout, prioritize reconciliation and preserve read-only status access. Define the evidence and decision owner needed before permitting a fresh payment. Give support a clear explanation of pending, settled, and recoverable states.
- Plan migrations for intents already in progress. Decide who owns nonce allocation during cutover, how old workers drain, and how the recovery plan preserves pending hashes and authorization. Gate rollout on reconciliation evidence and watch pending age, provider disagreement, and ledger drift. Assign an operator and a pause threshold when real funds are involved.

## Submission and reconciliation

- Treat the signer as a privileged service. Choose external signing or scoped managed custody to match the product. Never request or log seed phrases or private keys. Validate caller and tenant, network, sender, recipient, amount, and allowed transaction intent before signing or relaying. Keep privileged endpoints separate from read traffic where isolation warrants it. Use integer base units or exact decimals for value and fees.
- Model durable intent separately from broadcast attempts. Scope idempotency to the caller and operation, store a canonical request fingerprint, and reject conflicting reuse of the same key. Reserve or serialize nonce allocation per chain and signer when the service manages signing. Record replacements and their relationship to the original intent.
- Make submission and reconciliation safe across crashes and RPC timeouts. Persist the signed transaction hash before submission when possible. Protect any stored signed payload as a broadcastable credential until it is obsolete. When submission is ambiguous, reconcile by hash and canonical chain and account state. If rebroadcast is needed, reuse the exact signed bytes. For a policy-approved EVM fee replacement, keep the signer, chain, nonce, and payment intent, and track both hashes. Block a fresh-nonce attempt while an earlier attempt can still produce the economic effect. Before settling, verify canonical inclusion, execution success, the intended payment effect, and the required finality. Document chain-specific rules, including L2 settlement where relevant. [Ethereum JSON-RPC](https://ethereum.org/developers/docs/apis/json-rpc/)
- For chain consumers, record checkpoint block hashes, detect canonical-chain conflicts, and invalidate or replay derived state after a reorg. Apply projection updates and checkpoints atomically where possible. Define event identity and deduplication with chain, block context, and event position. For webhooks, keep a durable delivery record and scope replay protection and signing to the receiver.

## Operating choices

Use existing Node.js/TypeScript or Go libraries for the chain and verify compatibility with the network and provider. Keep durable intents and status in PostgreSQL or the existing authority. Where Redis caches RPC reads, include network and relevant block context in keys and define handling of mutable or finalized state. Give RPC reads deadlines and bounded retries, and apply separate retry rules to transaction submission. Verify that fallback providers agree on network and support the required methods and block semantics.

Prove the lifecycle in a local chain or authorized testnet with disposable keys and test funds. Exercise concurrent duplicate requests, timeout after broadcast, process restart, failed receipt, delayed finality, provider disagreement, and reorg recovery where applicable. Verify that each authorized intent creates at most one canonical payment and one business ledger entry, and that uncertainty remains visible until reconciliation. Report the environment, evidence and remaining risks. Explain to stakeholders when users see a pending versus settled transaction and what mechanism prevents duplicate business effects. Use the team's product requirements as the authority for network, custody, and finality decisions.
