# Full analysis and design document templates

Use these full-document templates after the user confirms the analysis and design scope. Select the applicable sections and diagrams for the requested document or documents.

### Analysis document (`ANALYSIS.md`)

```markdown
# System Analysis

## Background
## Problem Statement
## Business Objectives
## Stakeholders and User Personas
## Current System Analysis
## Functional Requirements
## Non-Functional Requirements
## Operating Environment and Workload
## Constraints and Assumptions
## Existing Solutions
## Feasibility Analysis
## Risk Analysis
## Success Metrics and Quality Targets
## Acceptance Criteria
## Conclusion
```

For a new system, document the existing business workflow or baseline. Define measurable success criteria and distinguish confirmed requirements, assumptions, and open decisions. Link evidence, affected users, and business rules to significant requirements. Compare viable options, including reuse or adapting the current approach, against comparable requirements, cost, feasibility, and risk.

### Design document (`DESIGN.md`)

```markdown
# System Design

## Design Objectives
## Proposed Solution
## Architecture Overview

### System Context Diagram
### Container Diagram
### Component Diagram
### Sequence Diagram
### Data Flow Diagram
### Entity Relationship Diagram

## Domain Model
## API Design
## Database Design
## Quality Attributes and Measurable Targets
## Technology Selection
## Alternative Approaches
## Architecture Decisions and Tradeoffs
## Security Design
## Scalability and Performance
## Reliability and Fault Tolerance
## Observability
## DevOps and Deployment Architecture
## CI/CD, Configuration, and Release Strategy
## Backup, Recovery, and Operational Ownership
## Testing Strategy
## Cost Estimation
## Implementation Plan
```

Include applicable sections and select only the diagrams needed to answer design questions. Context and container views establish system boundaries. Component and sequence diagrams clarify responsibilities and interactions. Data flow, entity relationships, and state diagrams cover data ownership, relationships, and lifecycle. Use actual requirements and expected workload to reason about quality attributes. Trace critical requirements to design choices and observable verification. Record unresolved assumptions and revise the design after targeted experiments or implementation evidence.

In Technology Selection, connect each recommended technology to the capabilities the system or prototype must demonstrate, its expected fidelity, and the confirmed constraints. Include meaningful alternatives and tradeoffs when the choice is consequential. Treat tool selection as an open decision where key expectations remain unresolved.

## Engineering and operational metrics

Select metrics that express the user's outcome, the expected workload, and important quality attributes. Prioritize them using business value, risk, and resource constraints. Compare candidate architectures using the same measurement conditions and target definitions. Choose the applicable measures from this guide based on the confirmed design scope and risks.

| Dimension | Example measures and evaluation conditions |
| --- | --- |
| Business and user experience | Task completion and correctness, time to complete the workflow, responsiveness and accessibility under intended usage |
| Performance | End-to-end and p95/p99 latency, successful throughput, queue or processing delay under representative concurrency and data volume |
| Capacity and efficiency | CPU and memory consumption, storage and network use, saturation, peak burst handling, capacity headroom |
| Reliability and resilience | Availability or success-rate SLO, error rate, failure isolation, recovery time, recovery point and data loss targets |
| Data integrity and security | Consistency and reconciliation exceptions, durability and correctness checks, authorization and isolation verification |
| Delivery and DevOps | Build and deployment reproducibility, pipeline and release lead time, deployment frequency, failed-change rate, rollback and recovery time |
| Observability and operations | Detection time, actionable alert coverage, ability to diagnose critical workflows, incident response and recurring manual effort |
| Cost and maintainability | Cost per successful request, job or transaction, monthly operating budget, infrastructure and dependency overhead, ownership and maintenance effort |

Capture the relevant metrics and their evidence with a compact measurement plan:

| Requirement or outcome | Metric and unit | Baseline or assumption | Target or budget | Workload or time window | Measurement method | Evidence status |
| --- | --- | --- | --- | --- | --- | --- |

Derive targets from product expectations, known baselines, service objectives, resource budgets, and representative workloads. When targets are missing, propose them transparently or confirm them with the user if they affect the architecture choice. Avoid assigning arbitrary numerical thresholds. For unbuilt systems, mark estimates, proposed targets, and planned tests accordingly. Use these measures to compare options and explain why the recommendation fits the expected outcome across quality, delivery, and operating cost.
