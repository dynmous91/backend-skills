---
name: project-documentation
description: Create and maintain reproducible READMEs for executed engineering work, including software projects, experiments, prototypes, scripts, automation, benchmarks, and operational workflows.
---

# Project documentation

Document the work as both a product and an engineering implementation. Help a reader understand why it exists, who uses it, how it works, what was actually verified, and how to reproduce or run it.

## Shared operating workflow

Apply this workflow whether the request is to explain, investigate, review, recommend, implement, or operate. Use the domain sections to choose the relevant concepts and checks. Scale the work to the request and the consequences. When combining skills, apply the workflow once and combine the evidence.

1. **Frame the request.** Identify the requested deliverable, audience, desired outcome, existing context, constraints, and what success means. Surface material security, privacy, integrity, and reliability risks early. Make reasonable reversible assumptions explicit. Ask for clarification or approval when a consequential gap prevents responsible progress.
2. **Establish the evidence.** Inspect the relevant requirements, artifacts, data, or observed behavior. Separate observations from assumptions and hypotheses. Research missing decision-critical facts in primary sources when available. Verify that their version, scope, and conditions apply, and identify what remains uncertain.
3. **Choose an approach.** Where a decision is open, compare viable options against the same criteria, including keeping or adapting the current approach when it fits. Explain the recommendation and its main tradeoff. Evaluate tools after defining the required capabilities, and honor explicit technology constraints.
4. **Act and verify.** Carry out authorized work that the request calls for. Use checks that can confirm the result or change the decision. Where applicable, check the normal and failure paths before claiming success. For consequential findings, record enough context to reproduce the evidence. Distinguish completed, planned, and blocked checks.
5. **Communicate the result.** Lead with the answer, recommendation, or completed outcome. Give the supporting evidence and relevant tradeoffs, then state material uncertainty and the next action or decision owner when applicable. Tailor language and depth to the audience.

Before substantial new projects, architectural changes, or decision-driving experiments, capture the relevant problem analysis, requirements, engineering concerns, alternatives, design, and acceptance criteria. Use `systems-analysis-design` for the analysis/design templates and ADRs, and the relevant specialist skill for experiment design, root cause analysis, threat modeling, test design, or operational runbooks. Adapt the artifacts to the complexity of the work and use established project documentation.

For executed projects, experiments, software, scripts, or automation that produce a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the full template when available. Scope documentation to the work performed and update relevant sections for incremental changes.

## When to document

- Create a README for a new runnable project, experiment, prototype, benchmark, script collection, or repeatable operational workflow. Use the project's existing documentation entry point when one is established.
- For changes to an existing project, update the affected documentation when setup, execution, interfaces, architecture, behavior, or reproducibility changes. Preserve the existing structure and accurate content.
- Capture the reproducible inputs, environment, run commands, and evidence while executing the work. Review the README against the actual implementation and results before handoff.
- Use the full template for substantial projects. Adapt it for small tools and experiments, preserving the sections that answer a reader's questions. An experiment may use its hypothesis, method, workload, and evaluation criteria in place of product-oriented details.
- When the project has analysis, design, experiment, decision, test, threat-model, or runbook documents, link the relevant records from the README. Summarize the implemented behavior and verified results there and maintain detailed reasoning and procedures in their source documents.

## Preferred README structure

Use this section order for a substantial project. Merge overlapping sections, retain established headings when editing an existing README, and omit sections that are genuinely inapplicable. Add relevant testing, deployment, troubleshooting, or experiment-method sections when needed for reproducibility.

```markdown
# Project Name

One-sentence product value proposition.

## Key Features

## Table of Contents

## The Problem

## The Solution

## Demo

## Product Features

## Business Use Cases

## System Architecture

### Architecture Diagram
### Sequence Diagram
### Data Flow

## Tech Stack

## How It Works

## API Endpoints

## Engineering Decisions

## Results

## Project Structure

## Getting Started

### Prerequisites
### Installation
### Environment Variables
### Running the Application

## License
```

## Writing and verification

- Lead with the problem, intended users, and outcome. Present each key feature as a concrete capability and its user benefit. Expand product features by user role or workflow and provide realistic business use cases.
- Demonstrate the implemented behavior with an actual screenshot, demo link, sample output, or verified command transcript as appropriate. Use Mermaid or existing diagrams to explain components, request sequences, state, and data flow. Ensure labels, paths, and interactions match the implementation.
- Group technologies by their roles. Explain meaningful engineering decisions, alternatives considered, tradeoffs, and constraints. Document existing API routes, inputs, responses, and authentication when applicable. Show a focused directory tree with actual paths.
- Make execution reproducible. Provide prerequisites and relevant versions, dependency installation, configuration keys with safe example values, data or fixture preparation, run commands, expected output, and verification commands. For experiments, record the hypothesis, workload or dataset, run parameters, baseline, measurement method, and acceptance criteria wherever applicable.
- Report observed results with units, comparison baselines, conditions, and limitations where relevant. Include failed or incomplete checks when they affect interpretation. Mark planned behavior or unverified instructions accurately. Use the actual license from the project when a license is established.
- Keep the README scannable with descriptive headings, working links, concise paragraphs, tables for structured comparisons and configuration, and fenced blocks for executable commands.
