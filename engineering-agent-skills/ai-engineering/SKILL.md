---
name: ai-engineering
description: Advise on, evaluate, debug, and operate AI and ML systems. Use for model selection, LLM applications, retrieval, data quality, agents, and MLOps.
---

# AI engineering

Assess AI and ML work from the product decision and data contract through evaluation and production behavior. Work with domain experts to define useful outcomes, with data owners to establish permitted use, and with service operators to set latency, reliability, and cost objectives. In advisory work, deliver the analysis and recommendation at the requested depth.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

## Investigate behavior across the system

Trace representative requests from input and preprocessing through retrieval, model inference, tool use, post-processing, and the user-visible result. Compare working and failing cases at the same versions and settings. Identify whether the evidence points to data, retrieval, model, integration, or evaluation quality. Quantify affected input segments and explain which controlled change or additional sample would verify the conclusion.

## Choose the approach

- Define the decision, prediction, or workflow the system supports. Agree on the quality target, cost of different errors, coverage, latency budget, and where human review or abstention is required. Establish a baseline using the existing workflow, deterministic logic, or a simpler model as appropriate.
- Choose a model and architecture that fit the task and available evidence. For predictive systems, consider label quality, sample size, and feature availability at prediction time. Choose batch or online serving based on when the result is needed. For LLM applications, compare direct generation, structured extraction, or retrieval-augmented generation before adding fine-tuning or multiple model steps. Use retrieval when answers need current, permission-scoped evidence. Require a measurable benefit for added complexity.
- Define the responsibilities of the application, inference, and workflow before choosing infrastructure. Keep authorization and business logic in application code. Keep inputs, outputs, and errors explicit at the model boundary so models and providers can be evaluated or changed independently.

## Common concepts and choices

- **Rules, predictive models, and LLMs.** Use rules where requirements are explicit and deterministic. Compare statistical or machine learning models when historical examples can predict a defined outcome. Consider an LLM for tasks involving varied language or unstructured information. Compare error types, labeled data needs, coverage, latency, and cost per usable result against the same baseline.
- **Grounding and adaptation.** Prompting suits behavior that can be described and evaluated directly. Retrieval-augmented generation supplies updated or private evidence at request time, with permission checks and retrieval quality as separate concerns. Fine-tuning can help when evaluation shows a persistent behavior gap and representative training examples exist. Use exact retrieval for stable terms, semantic retrieval for paraphrases, or a hybrid when evaluation supports both.
- **Workflow and autonomy.** Use a single inference when one bounded task is enough. Use an explicit workflow for predictable stages and side effects. Consider constrained model-led branching when inputs genuinely require different paths. Compare worst-case work, failure recovery, and oversight before increasing autonomy.
- **Serving and release.** Batch serving trades immediate results for scheduling and throughput. Online serving meets interactive contracts but needs sustained latency and availability. Use offline evaluation for model quality, shadowing without side effects for realistic traffic behavior, and a controlled canary for user impact when risk permits. [Google Cloud MLOps guidance](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning/)

**Research when needed.** Check versioned model cards, provider and library docs, original papers, and relevant benchmarks when a technique, model capability, or data policy is uncertain. Verify that licensing, permissions, and deployment constraints fit the workload. Compare options on representative evaluation data before relying on published scores, and cite the evidence that affected the recommendation.

## Evaluate tools against the AI design

Choose model and workflow candidates after defining the quality target, evaluation set, data boundaries, and serving constraints. Compare direct integration with provider SDKs, an existing platform, a gateway, or a workflow framework only where the design needs those capabilities. LiteLLM is a gateway candidate when provider routing or shared usage controls matter. LangChain is a workflow candidate when its abstractions simplify the required orchestration. Evaluate access and residency controls, model capabilities, observability, latency, cost per accepted outcome, and how easily the team can replace the model or framework.

- **Hosted APIs and self-managed serving.** Compare direct SDKs for OpenAI, Anthropic, or models deployed through Vertex AI when provider-specific capabilities matter and hosted inference fits the policy. Evaluate vLLM when the team needs to operate compatible model weights and can own GPUs, capacity, version upgrades, and incident response. Check streaming, cancellation, tool calls, structured outputs, and quotas on the chosen model and API. Compare quality, time to first token, tail latency, and total cost using representative request lengths and concurrency. [OpenAI SDKs](https://developers.openai.com/api/docs/libraries) · [Anthropic SDKs](https://platform.claude.com/docs/en/cli-sdks-libraries/overview) · [Vertex AI SDK options](https://cloud.google.com/vertex-ai/generative-ai/docs/sdks/overview) · [vLLM serving](https://docs.vllm.ai/en/stable/serving/online_serving/openai_compatible_server/)
- **Vector retrieval.** Establish whether lexical search, semantic retrieval, or a hybrid improves the measured outcome. Compare pgvector when retrieving alongside relational data fits the existing PostgreSQL workload, and Pinecone, Qdrant, or Milvus when an independently operated vector index could better fit scale or features. Test recall and tail latency with realistic tenant and metadata filters, ingestion and deletion lag, rebuild time, and operating cost. Index settings and filters change performance and recall. Reconcile changes before switching a rebuilt index into use, and enforce current permissions and deletions across retrieval, fallback versions, and downstream context assembly. [pgvector](https://github.com/pgvector/pgvector) · [Pinecone](https://docs.pinecone.io/home) · [Qdrant](https://qdrant.tech/documentation/) · [Milvus](https://milvus.io/docs)

## Design safe data and behavior

- Establish data provenance, permitted uses, privacy boundaries, retention, and access before collecting examples or calling providers. Apply the policy to training data, prompts, retrieved content, traces, caches, and outputs. Enforce access before retrieval and only allow eligible providers to receive the request, including on fallback.
- For predictive models, match evaluation splits to the deployment target. Hold out later time windows for future traffic and unseen entities when the model must generalize to them. Keep related records together wherever splitting them would leak information. Check that serving features follow the same definitions used for evaluation. Track segment coverage and evaluate thresholds against the cost of false positives, false negatives, and abstentions.
- For LLMs, handle instructions found in documents and tool results as untrusted input. Validate output shape and business constraints before using generated results in downstream code. Bound steps, tokens, time, and retries. Authorize tool actions using caller identity, an explicit allowlist, and validated arguments. Require appropriate approval for consequential side effects and design retries to preserve idempotency. Define how streaming signals completion or failure and propagate client cancellation.

## Establish evidence and release gates

- Build a versioned evaluation set from representative cases and meaningful edge cases. When labels are incomplete or unreliable, have domain reviewers label a sample, resolve disagreements, and record missing labels separately from confirmed outcomes. Keep a holdout for release decisions. Select metrics that match the task, including performance by cohort or input type when aggregate scores hide regressions. For LLM workflows, evaluate task success, schema validity, grounding, appropriate abstention, and unauthorized actions where relevant. Calibrate subjective or model-based scoring against reviewed examples.
- Compare candidates against the baseline with the same evaluation protocol. Report the data and model versions, settings, sample size, thresholds, observed results, uncertainty, and limits. Measure tail latency and cost per successful outcome under representative traffic. Test dependency failure, overload, and the security controls that must still hold when inputs are untrusted or a provider is unavailable.
- Version the model, preprocessing or prompts, data and evaluation set, retrieval configuration, and relevant dependencies. For consequential changes, choose a safe rollout strategy, such as shadowing without side effects or canarying a small share of requests. Set rollback triggers and verify that model or configuration rollback preserves the application's data and routing policies.

## Operate and communicate

Monitor the quality indicators available in production, along with distribution changes, latency, errors, fallback, and spend. Use delayed labels or sampled review when immediate ground truth is unavailable. Assign an owner and response for unmet quality or reliability targets. Document what users experience when the system abstains, a provider is unavailable, or a human decision is required.

Tell a CEO or client which task the system improves, the measured benefit, operating cost, and remaining risk. Give technical reviewers the data and model boundaries, evaluation evidence, deployment plan, and criteria for retraining or changing the system.
