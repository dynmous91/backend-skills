# DevOps configuration engineering

Use the configuration conventions and tools that fit the study case's operating requirements. Read the sections relevant to the selected implementation or review. Scale the organization and automation to the size of the system, its risk, and the team's operational responsibilities.

## Select the configuration technology

Define the expected platform, deployment topology, environment boundaries, workload, reliability targets, security requirements, budget, and delivery workflow. Evaluate supported, widely used or project-appropriate candidates against those expectations. Multiple tools can work together when each has a distinct responsibility.

| Capability | Candidate tools and selection criteria |
| --- | --- |
| Cloud resource provisioning | Terraform or OpenTofu for declarative provider-based infrastructure, Pulumi for typed programmatic infrastructure, or cloud-native tooling such as AWS CDK, CloudFormation, or Azure Bicep when platform integration and existing ownership justify it. Compare provider coverage, change previews, state, security, and migration. |
| Host and service configuration | Ansible for repeatable host configuration, managed image or provisioning systems for immutable hosts, and platform-native configuration when available. Choose using lifecycle, fleet size, convergence, and rollback needs. |
| Application packaging and deployment | Dockerfile and Compose for suitable container workloads or local integration, native managed-service definitions for serverless or platform services, Kubernetes manifests or Helm/Kustomize for workloads that need their orchestration and release capabilities. |
| Pipeline automation | GitHub Actions, GitLab CI/CD, Azure Pipelines, or an existing build and deployment platform. Compare runner and credential ownership, artifact traceability, policy, environment support, and ongoing maintenance. |
| Continuous reconciliation | A platform-native deployment controller or GitOps tools such as Argo CD or Flux when a declarative source of truth and reconciliation across environments provide clear value. Establish which system owns each resource. |
| Observability and operational policy | Existing platform monitoring, OpenTelemetry, Prometheus, managed telemetry services, policy-as-code or native policies where needed. Evaluate measurable coverage, security, retention, cost, and operational ownership. |

Consult applicable official documentation for the selected version and environment. [Terraform style](https://developer.hashicorp.com/terraform/language/style) · [Pulumi concepts](https://www.pulumi.com/docs/iac/concepts/) · [Ansible configuration guidance](https://docs.ansible.com/projects/ansible/latest/tips_tricks/ansible_tips_tricks.html) · [Docker Compose specification](https://docs.docker.com/reference/compose-file/) · [Kubernetes configuration](https://kubernetes.io/docs/concepts/configuration/overview/).

## Codebase and configuration layout

Use existing repository conventions or the selected ecosystem's standard layout. Express the infrastructure and delivery architecture through coherent modules, stacks, manifests, and stages. Separate environments or state scopes where they have distinct access, lifecycle, or failure boundaries. Reuse stable shared configuration with controlled environment overrides and documented precedence. Keep application, provisioned resources, release configuration, and operations connected through explicit interfaces.

For a project with multiple deployment concerns, a possible layout is:

```text
infra/             # Provider resources, modules or stacks, and environment roots
deploy/            # Application deployment definitions and environment values
config/            # Versioned application configuration and safe examples
observability/     # Relevant monitoring rules, alert definitions, and dashboards
ci/                # Reusable build or release logic where the chosen CI permits it
```

Use the CI platform's prescribed entry points at their actual paths. Small projects can keep their configuration in a few files at the repository root. Create directories only when their responsibilities are present.

## Make configuration self-explanatory

- Use purpose-oriented filenames and resource names, consistent formatting, and clear responsibility boundaries. Group related resources by lifecycle, application capability, or deployment unit.
- Define required and optional inputs, types, valid ranges, units, and defaults where supported. Document consequential environment overrides, dependency outputs, and configuration precedence. Fail early when required values are missing or invalid.
- Add concise comments for non-obvious reasons, such as why an idle timeout, network restriction, replica count, or configuration override is needed. Use descriptive names and schema metadata for information that can be represented directly in the configuration. Link settings that affect cost, capacity, reliability, or security to the requirement that justifies them.
- Keep credentials and sensitive runtime settings in the appropriate secret or identity system. Use safe example values for documentation, minimal access rights, and explicit environment identity for deployments. Evaluate the sensitivity of state, plans, rendered manifests, logs, and CI artifacts.
- Constrain tool, provider, module, image, or dependency versions according to the ecosystem. Keep required lock files and upgrade paths. Make repeatable building, rendering, planning, deployment, and recovery commands discoverable through the relevant project entry point or README.

Use a compact configuration reference when operators need one:

| Setting or file | Purpose | Type/unit and source | Environment or safe default | Required constraints and dependencies |
| --- | --- | --- | --- | --- |

## Infrastructure as code and machine configuration

Organize resource definitions around lifecycle and ownership. Keep foundation dependencies, application resources, and shared infrastructure in meaningful boundaries when they require independent permissions or changes. Consider a single coherent configuration for smaller infrastructure. Use modules, components, or roles to encapsulate cohesive reusable responsibilities; introduce a separate abstraction when it improves reuse, consistency, or an actual lifecycle boundary.

- **Terraform or OpenTofu:** Use the ecosystem's root/child module conventions, meaningful resource names, input validation, outputs, version constraints, and dependency lock files where applicable. A root can contain `main.tf`, `variables.tf`, `outputs.tf`, `versions.tf`, and `providers.tf` or `backend.tf` as needed. Use capability-specific files when a root grows. Keep environment state and identity isolated where required. Use a suitable protected state backend and supported locking, and manage imports, moves, replacements, and migrations deliberately. State and plan files can contain sensitive information. [Module structure](https://developer.hashicorp.com/terraform/language/modules/develop/structure) · [State locking](https://developer.hashicorp.com/terraform/language/state/locking) · [Sensitive state and plans](https://developer.hashicorp.com/terraform/language/manage-sensitive-data).
- **Pulumi or native/programmatic infrastructure:** Use cohesive components or stacks with typed configuration, explicit outputs and dependencies, and well-defined deployment scopes. Preserve stable resource identity during refactoring and keep revisable environment values in the platform's supported configuration format. Validate previews and state migration or import behavior with the selected tool.
- **Ansible or host configuration:** Group inventory by actual environment or host roles, keep reusable tasks together, and choose the appropriate variables and precedence for each scope. Use supported idempotent operations, verify repeated or interrupted execution, and make privilege escalation and handlers explicit. Use check mode or a bounded test environment where the relevant modules support it.

## Workload and deployment configuration

- For container builds and deployment, organize build stages and application dependencies clearly. Keep runtime configuration separate from build-time values. Select image versions, runtime identity, network access, persistent storage, resource budgets, health checks, and termination behavior from the intended environment and service objectives.
- For Compose or managed-service definitions, keep services, dependencies, configuration, and resources explicit. Verify startup ordering and readiness semantics using the selected platform's actual guarantees. Document profile or environment overrides where used.
- For Kubernetes, use consistent resource names, labels, selectors, workload identity, health probes, resource requests and limits, storage, and network policies appropriate to the workload. Choose plain manifests, environment overlays with Kustomize, or reusable Helm charts according to the configuration variation and distribution model. Keep the rendered manifest inspectable. [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/).
- For declarative reconciliation or GitOps, identify the desired-state source, promotion workflow, ownership of managed objects, drift behavior, health checks, and how approved changes are reverted or recovered. Avoid conflicting controllers managing the same fields or resources.

## CI/CD configuration

Model the pipeline as a predictable dependency graph with clear triggers, jobs, artifacts, environment boundaries, and permissions. Group reusable build, test, and deployment logic where projects genuinely share it. Keep the release artifact identifiable, and use that artifact for environment promotion when the workflow permits. Scope deployment credentials and runners to their tasks; use short-lived or federated identities when available.

Select stages from the actual workflow, such as lint or schema validation, tests, build, security or policy checks, infrastructure preview, deployment, and post-deployment verification. Establish what happens when a stage fails or a deployment is interrupted. Serialize conflicting operations where needed. Use release gates based on agreed risk, and document the applicable rollback or recovery mechanism. Verify pipeline syntax and permissions, artifact provenance, deployment targeting, and secret handling using the selected platform. [Reusable workflows in GitHub Actions](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows).

## Observability and quality configuration

Derive metric and alert settings from service objectives, representative workloads, capacity and cost budgets. Configure instrumentation, retention, sampling, resource limits, health signals, dashboards, and alerts according to the evidence needed by operators. For alerts, state the relevant condition, unit, evaluation window, impact, and action or runbook. Avoid unexplained thresholds and environment assumptions. Keep telemetry destinations, access, and sensitive data handling explicit.

Use [server monitoring patterns and open-source tools](server-monitoring.md) for the operational dashboard, metric collection, and alerting choices. Store monitoring and dashboard configuration alongside the relevant deployment definitions when supported, and verify that the dashboard receives actual telemetry for the intended service and environment.

## Verify configuration changes

Use the relevant tool's native lint, format, schema, validation, preview, plan, render, or test commands. Record the tool version and target environment. Review intended versus observed resource and configuration changes, dependencies, destructive replacements, drift, permissions, estimated cost, deployment compatibility, and the recovery path.

When execution is authorized, verify applied state and application behavior, check service health, representative performance, data integrity, and operational signals, and record results against the agreed targets. Keep organization, validation, and documentation proportional to the study case and the confirmed deliverables.
