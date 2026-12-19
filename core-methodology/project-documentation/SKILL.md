---
name: project-documentation
description: Create and maintain reproducible READMEs for executed engineering work, including software projects, experiments, prototypes, scripts, automation, benchmarks, and operational workflows.
---

# Project documentation

Document the work as both a product and an engineering implementation. Help a reader understand why it exists, who uses it, how it works, what was actually verified, and how to reproduce or run it.

## Shared operating workflow

Apply this collection-specific workflow when the user selects `engineering-agent-skills`, invokes a member skill, or adopts the collection for the current project. Keep the same workflow and companion-skill guidance across AI clients. Choose the workflow steps that serve the requested outcome, whether it is explanation, analysis, design, investigation, review, implementation, or operation. Treat the requested scope and deliverables as the boundary of the work. When combining skills, apply the workflow once and combine the relevant evidence without duplicating outputs. When a companion skill applies, use the client's skill catalog to activate or read that skill first, honoring its access or consent flow. A client with file access may resolve an installed sibling `<skill-name>/SKILL.md` or locate the collection root and find the named skill under `core-methodology/`, `orchestration/`, or `domain-skills/`; read its relevant linked references. Apply the same instructions regardless of the client. If the companion skill is unavailable, tell the user and continue with the guidance accessible in the confirmed scope.

Use the canonical core methodology when available: activate `senior-problem-solving` through the client's skill catalog and read its `references/core-methodology.md` only once. With file access, resolve the collection root and use `core-methodology/senior-problem-solving/references/core-methodology.md`, or the installed sibling `senior-problem-solving/references/core-methodology.md`. If the reference is unavailable, apply this compact fallback and the domain guidance below:

1. Frame scope, requirements, constraints, risk and observable success criteria.
2. Explore read-only evidence before deciding; verify claims, cite relevant artifacts, separate assumptions and ask only consequential unresolved questions.
3. Assess established pattern fit (clean fit, no precedent, or conflict); compare viable options against requirements, recommend the best fit and explain tradeoffs.
4. Settle material decisions and acceptance criteria; prefer direct execution for small work and coordinate independent tasks only when delegation is authorized. Agree on shared contracts first when components interact.
5. Execute only authorized, scoped work; preserve existing changes, isolate concurrent modifications, respect environment and side-effect boundaries, and stop or escalate blocked work.
6. Verify actual artifacts and relevant normal, boundary, failure and regression behavior; use separate evidence-driven review for consequential changes and an independent reviewer when authorized and available.
7. Report results, verification evidence, decisions and deviations, pattern fit, side effects, outstanding risks and next actions. Retain necessary decisions and task state only in authorized project records.

For complex coordinated execution or long-running work that needs reliable handoffs, load the companion skill `engineering-orchestration` using the mechanism above. Use its relevant orchestration or context-management guidance; this does not authorize delegation, expand scope, or require a separate tracking artifact for small tasks.

For every new standalone analysis or design assignment, tell the user which skill applies and ask them to confirm the proposed scope, deliverable (analysis, design, or both), depth, and output location. Default to full documents for the requested phase. Ask focused discovery questions about consequential unknowns in the same message. Review enough existing context to frame those questions, then wait for the user's confirmation before substantive analysis, design, or document creation. A single confirmation covers the agreed task and supporting skills; ask again only if the scope materially expands or the user requests another decision. Honor explicit instructions to proceed without confirmation.

After confirmation, use `systems-analysis-design` for the relevant analysis/design template. Review engineering concerns internally and present those that matter to the decision. Templates, diagrams, ADRs, experiments, root cause analyses, threat models, test plans, runbooks, and other supporting deliverables are available when requested or included in the agreed scope. For requests limited to analysis or design, use read-only evidence and deliver the requested documents; obtain a separate request or explicit approval before implementation, executing experiments, changing the system, or producing additional artifacts. For a task already authorized to implement or operate, perform the analysis and verification required to complete it without imposing a separate design approval unless the user requests that checkpoint.

When analyzing or designing software, include DevOps and measurable operational quality as part of the architecture. Apply relevant `devops-reliability` guidance to deployment, CI/CD, infrastructure, observability, recoverability, and operating cost. Evaluate options against product outcomes, performance and resource efficiency under expected workloads, reliability, security and correctness, delivery quality, and maintenance effort as applicable. Determine the relative importance and targets from the requirements, baseline, workload, growth, and constraints. Evaluate performance even for small workloads; justify any lower priority with relevant evidence or agreed requirements. Record proposed targets, estimates, measured results, and planned verification accurately in the agreed deliverables.

When the confirmed work includes implementing operational monitoring for a server, application, or infrastructure, load `devops-reliability` and its server monitoring guidance. Select appropriate tools, including suitable open-source choices, and provide a reachable operational dashboard backed by real telemetry and relevant service and resource metrics. Define actionable alerts, access, and verification. Keep monitoring design proposals within the agreed scope for analysis or design only.

When implementation is authorized, load and read `codebase-engineering/SKILL.md` before choosing the implementation structure or making code changes. If that skill is already active, use its instructions directly. Otherwise, invoke the installed `codebase-engineering` skill through the client's skill mechanism or resolve the installed `codebase-engineering/SKILL.md` or the collection file `core-methodology/codebase-engineering/SKILL.md` using the companion-skill mechanism above. Read the relevant section of its `references/domain-patterns.md` for the study case. Apply the relevant domain, ecosystem conventions, common patterns, and agreed quality targets; use established code and contracts for existing projects and verify complete behavior through normal entry points. If the skill files are unavailable, tell the user and apply these principles within the accessible context.

When the confirmed scope includes a frontend, product interface, or feature-testing UI, load `frontend-engineering` and its relevant quality guidance using the companion-skill mechanism. Design the interface from the business requirements, user workflow, and actual backend or domain contracts. Verify the relevant feature through a clear, accessible, responsive UI when implementation and testing are authorized.

When the confirmed work includes QA, test automation, or software performance evaluation, load `software-qa` using the companion-skill mechanism. Derive scenarios, metrics, thresholds, workload, and evidence from the study case, analysis, design, and actual system contracts. For authorized reusable QA automation or performance testing workflows, provide a reachable results report or monitoring UI tied to real test outcomes, including live monitoring when active test execution requires it.

When the confirmed scope includes reusable defensive security monitoring, security assessment automation, or penetration-test reporting, load `defensive-cybersecurity` or `penetration-test-assurance` as appropriate. Provide an accessible, authorized monitoring or findings interface backed by actual security evidence, with relevant scope, coverage, risk, validation state, and remediation or retest status. Use live progress where the authorized workflow and tooling require it. Keep sensitive findings and evidence within approved access boundaries.

When the authorized work includes executing a project, experiment, software, script, or automation that produces a reusable artifact, create or update its README with the purpose, implementation, reproducible execution instructions, and observed results. Use `project-documentation` for the template and update only relevant sections for incremental changes. A standalone analysis or design request uses its confirmed deliverables instead.

## When to document

- Create a README for a new runnable project, experiment, prototype, benchmark, script collection, or repeatable operational workflow. Use the project's existing documentation entry point when one is established.
- For changes to an existing project, update the affected documentation when setup, execution, interfaces, architecture, behavior, or reproducibility changes. Preserve the existing structure and accurate content.
- Capture the reproducible inputs, environment, run commands, and evidence while executing the work. Review the README against the actual implementation and results before handoff.
- Use the full template for substantial projects. Adapt it for small tools and experiments, preserving the sections that answer a reader's questions. An experiment may use its hypothesis, method, workload, and evaluation criteria in place of product-oriented details.
- When the project has analysis, design, experiment, decision, test, threat-model, or runbook documents, link the relevant records from the README. Summarize the implemented behavior and verified results there and maintain detailed reasoning and procedures in their source documents.

For multi-stage or delegated delivery, link existing decision records, shared contracts, task state and verification evidence from the README where they improve reproducibility. Keep accepted decisions distinct from proposals and measured results distinct from estimates. Use the orchestration context-management guidance for a resumable handoff; do not add a parallel tracker or duplicated decision record merely to satisfy a format.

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
