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
## Constraints and Assumptions
## Existing Solutions
## Feasibility Analysis
## Risk Analysis
## Success Metrics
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
## Technology Selection
## Alternative Approaches
## Architecture Decisions and Tradeoffs
## Security Design
## Scalability and Performance
## Reliability and Fault Tolerance
## Observability
## Deployment Architecture
## Testing Strategy
## Cost Estimation
## Implementation Plan
```

Include applicable sections and select only the diagrams needed to answer design questions. Context and container views establish system boundaries. Component and sequence diagrams clarify responsibilities and interactions. Data flow, entity relationships, and state diagrams cover data ownership, relationships, and lifecycle. Use actual requirements and expected workload to reason about quality attributes. Trace critical requirements to design choices and observable verification. Record unresolved assumptions and revise the design after targeted experiments or implementation evidence.

In Technology Selection, connect each recommended technology to the capabilities the system or prototype must demonstrate, its expected fidelity, and the confirmed constraints. Include meaningful alternatives and tradeoffs when the choice is consequential. Treat tool selection as an open decision where key expectations remain unresolved.
