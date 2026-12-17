---
name: data-engineering
description: Analyze, design, review, and operate data systems. Use for Python, SQL, Airflow, Airbyte, CDC, data modeling, quality investigations, warehouses, and marts.
---

# Data engineering

Own the flow from source systems through the warehouse to published marts. Translate what consumers need into table grain, volume, freshness, and retention expectations. Define the source of truth, data ownership and access boundaries. Apply least-privilege connector roles, scoped secrets and retention rules to raw data, warehouse tables, marts and logs.

## Shared operating workflow

Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## Reason about data and metrics

- Explain the grain of each table and the meaning of each measure before evaluating an architecture or report. Check cardinality, join fanout, time zones, nulls and deletes, slowly changing attributes, and metric definition changes. Trace a representative result to its origin using business keys and timestamps.
- For quality or freshness investigations, establish the last verified watermark. Follow rows and timestamps through source, ingestion, transformation and warehouse layers to identify the first divergence. Distinguish records still in flight from data that was dropped, duplicated, or transformed incorrectly. Quantify which data consumers and decisions are affected.
- Review existing Python and SQL contracts, partition strategy, lineage, query plans, and ownership before recommending a platform change. Compare simpler ingestion or transformation patterns against freshness, replay, correctness, security, and cost. Present a neutral comparison when the task is consultation or review.

## Common concepts and choices

- **Grain and dimensional modeling.** In a star schema, facts capture measurements at a stated grain and dimensions provide descriptive context for analysis. A normalized core suits reusable relationships and consistent definitions across consumers. A denormalized mart can simplify common reads at the cost of duplication. Choose with representative reporting queries and explicit measures.
- **Current versus historical attributes.** A Type 1 slowly changing dimension overwrites an attribute when only its current value matters. Type 2 stores effective-dated versions when analysis needs the attribute as it was at the time of an event. For Type 2, define effective times, stable keys, correction rules, and how facts join to the appropriate version. [Microsoft dimensional modeling guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- **Batch versus continuous processing.** Scheduled batches suit work with predictable freshness windows and simpler replay. Micro-batches narrow that window while retaining bounded work. Continuously processed events suit decisions that need lower latency and can justify state, monitoring, and recovery costs. Evaluate end-to-end freshness at the consumer, since CDC ingestion can feed either model.
- **Quality gates and reconciliation.** Uniqueness, schema, and completeness checks catch structural problems. Compare counts, business totals, and keys at a common watermark to validate correspondence with the source. Quarantine isolated bad data when the consumer contract permits it. Hold publication when a broken invariant would make business results misleading.

**Research when needed.** Verify unfamiliar patterns and version-specific guarantees in source, connector, orchestrator, and warehouse docs. Check release notes for checkpoints, deletes, and schema evolution. Use a small replay or representative query to test unresolved behavior and cite the documentation that supports the decision.

## Senior engineering ownership

- Agree with producers and consumers on the data contract, including how security, schema changes, late data, and deletes affect a business metric. Decide who can approve a breaking change and who owns reconciliation. Make the last verified data window and the status of affected marts visible to consumers.
- Own the impact of ingestion and recovery on the source as well as the warehouse. Set a source load or log-retention budget before a snapshot or backfill. When freshness conflicts with source availability, recommend a recovery window and a way to keep published figures stable while the pipeline catches up.
- For migrations, choose the parallel run or reconciliation window, acceptance thresholds, and cutover owner. Include backfill cost, recovery time, and what evidence permits replacing the previous mart. Explain to leadership which reports are affected and when customers can rely on them again.

## Set pipeline boundaries

- Define responsibility for extraction, loading, scheduling, dependencies, transformation, and backfills. Choose one schedule owner for a sync. When an orchestrator triggers an ingestion job, track it to completion before running dependent transformations. On an ambiguous trigger or polling timeout, reconcile the existing job before starting another. Prevent overlapping writes when retries or backfills target the same partition or connection.
- Choose full refresh for small snapshots when replacement is affordable. Choose cursor-based incremental sync when a reliable cursor, update semantics and delete policy meet the contract. Choose change data capture (CDC) when the contract needs log-based changes or deletes and the source can support them. Verify the source and destination connector versions, table key requirements, snapshot, checkpoint, replay and delete behavior before committing to the design. [Airbyte CDC](https://docs.airbyte.com/platform/understanding-airbyte/cdc)
- For PostgreSQL CDC, define the publication scope, replication slot owner, and recovery plan for a lost or invalid checkpoint. Estimate source write-ahead log (WAL) retention under peak writes and connector outage. Alert on lag, retained WAL and disk headroom. Treat connector resets and re-snapshots as controlled recovery operations because they can require rebuilding downstream state. [Airbyte PostgreSQL source](https://docs.airbyte.com/integrations/sources/postgres)
- Keep transformations deterministic against an explicit interval or input version. Carry the stable key, source change order and operation where required. Define how duplicates, deletes, late arrivals and schema changes affect the output. Publish with a transactional merge or atomic replacement where supported. [Airflow task best practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)
- Model curated warehouse tables for reuse. Give each mart a named consumer, clear grain, measure definitions and ownership. Validate those definitions and the results before promoting a changed schema or refreshed mart.

## Evaluate ingestion and transformation tools

Choose refresh, incremental sync, or CDC according to source capabilities, acceptable source load, delete behavior, and the consumer's freshness and replay requirements. Use those guarantees to compare existing or native workflows, connector platforms such as Airbyte, orchestrators such as Airflow, and custom code. Consider Python when custom parsing or integration warrants it and warehouse SQL when the engine can perform set-based transformations efficiently. Compare source and destination support, recovery behavior, credential scope, team ownership, and end-to-end cost before selecting a stack.

## Evaluate event streams and analytical stores

- **Kafka for retained ingestion.** Evaluate partition keys against ordering, skew, and consumer parallelism. Specify offset commit timing, retention, schema compatibility, and how replay interacts with downstream writes and backfills. Measure consumer lag and end-to-end freshness separately. Verify duplicates, deletes, and recovery at the warehouse boundary. [Kafka design](https://kafka.apache.org/41/design/design/)
- **ClickHouse for analytical queries.** Consider it for high-volume ingestion and low-latency aggregations over event data. Compare it with warehouse SQL or the current database on realistic query patterns, ingest visibility, sort and partition design, update and delete requirements, and operating cost. Define how results are reconciled with authoritative source records. [ClickHouse introduction](https://clickhouse.com/docs/get-started/about/intro)
- **Elasticsearch or OpenSearch for search and indexed logs.** Consider a dedicated index when relevance, text analysis, filtering, or log query performance is a product requirement. Specify which store owns the records, freshness and retention, mappings, and reconciliation. For a rebuild, prepare a separate generation, reconcile updates and deletes up to the cutover, switch reads atomically where supported, and verify that any fallback honors current permissions and deletions. Compare both engines and the existing store using representative queries and recovery workloads. [Elasticsearch search](https://www.elastic.co/docs/solutions/search) · [OpenSearch documentation](https://docs.opensearch.org/latest/)

## Validate and explain

Use a representative fixture with snapshot rows, updates, deletes, duplicates, out-of-order changes and schema drift. Interrupt a run around the load and checkpoint boundary, retry it, and compare the final output to the expected state. Reconcile source and warehouse at a common watermark using counts plus key-level differences or checksums as appropriate. Test backfills with bounded partitions and measure their impact on routine freshness.

Report data lag, run duration, bad-row counts, reconciliation differences, and source or warehouse cost with the tested data volume. Label sample observations and projected costs. Explain to customers or leadership when corrected data becomes visible, which metrics are affected, and how recovery preserves the published business numbers.
