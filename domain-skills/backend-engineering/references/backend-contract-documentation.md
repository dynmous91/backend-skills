# Backend contract documentation and accessibility

Use established contract standards and documentation tools to make backend behavior discoverable, understandable, and verifiable by authorized developers, QA, CTOs, operators, and downstream consumers. This is collection-specific application guidance, not a new standard or an obligation to use HTTP for every workload.

## Requirements-to-contract workflow

1. Read the confirmed requirements, analysis/design, use cases, business rules, consumer expectations, and acceptance criteria. Identify the interfaces and outputs within the agreed change. For an existing system, inspect routes, input validation, serializers, schemas, permissions, jobs, database projections, and tests as relevant to establish actual behavior.
2. Map requirement or analysis references to operations and relevant fields, including input, output, errors, and runtime metadata. Reuse IDs or stable document sections if available; otherwise cite the confirmed source or acceptance criterion by name. Capture gaps, assumptions, and material conflicts rather than claiming inferred behavior is approved. Do not add a runtime field just to support documentation traceability.
3. Select the authoritative contract source (contract-first or code-first) and appropriate existing renderer. Store the contract with the implementation or its established schema registry, under version control. Generate reference documentation using native framework/schema tooling where appropriate; supplement business explanations that cannot be generated automatically.
4. Publish or serve the reference to the intended, authorized audience in the agreed environment. Include a discoverable link, relevant version and environment, setup/access instructions, and safe examples. In implementation tasks, check the documentation by opening it and validating against the backend; in analysis/design-only tasks, label definitions proposed and do not deploy.

## Required information

Apply the following coverage to every in-scope consumable operation or output; omit inapplicable items with a clear reason when omission could cause misunderstanding. Use shared component schemas and descriptions rather than repeating identical definitions.

| Documentation area | Required information, as applicable |
| --- | --- |
| Interface metadata | Stable operation or output name, business purpose, actor/consumer, requirement or analysis references, owner or responsible service, version and compatibility/deprecation status, environment, protocol, endpoint/channel/output location. |
| Request or input | Method/path, query/path parameters, headers, body, message/event input, job arguments, or input files; schema and field descriptions; types, formats, units, required/optional/nullable semantics, allowed values, defaults and validation rules; safe representative examples. |
| Response or output | Status/result meaning, response headers, content type, body or emitted payload, file format/layout, schema and business meaning of fields, units/precision, null/empty cases, pagination/filtering/order if supported, representative successful and boundary examples. |
| Runtime metadata | Meaning and source of actual headers, envelope or metadata fields; identifiers, correlation, timestamps/time zone, provenance, freshness, schema version, pagination, counts, processing state or delivery details when required by the use case. Describe generation, scope, guarantees, and how consumers should interpret them; distinguish business payload from metadata. |
| Failure behavior | Supported status codes/error codes and schemas, business conditions that cause them, example failures, retry safety, idempotency, partial results, timeouts or recovery where applicable. Explain what side effects have occurred and how consumers can determine completion when relevant. |
| Security and constraints | Authentication, permissions, tenant/object boundaries, required scopes, data visibility, limits and other relevant operational/business guarantees. Never include real credentials, production personal data, or sensitive implementation details in published examples. |
| Verification and traceability | Links or stable references to requirements/analysis, relevant acceptance criteria and actual contract tests; proposed versus implemented versus verified state; known limitations or discrepancies. |

For each field, explain **what it means to the consumer**, not merely its type or a repetition of its name. Include where values originate and their behavior when absent, unknown, stale or invalid if this changes how a consumer acts. Derive metadata from actual requirements and analysis (for example, data freshness for a market price consumer), not a mandatory generic envelope. Distinguish interface/documentation metadata from runtime contract metadata. Document the metadata supported by the actual implementation, and do not imply that a field or behavior exists if only proposed.

## Tool selection and accessibility

| Surface | Contract source | Existing documentation candidates |
| --- | --- | --- |
| REST / HTTP APIs | OpenAPI | Swagger UI, Scalar, Redoc |
| GraphQL | GraphQL schema with descriptions | GraphiQL or the existing GraphQL reference/explorer |
| gRPC | Protocol Buffers definitions and comments | protoc-gen-doc, schema registry documentation such as Buf |
| Events, broker messages, WebSocket, streaming | AsyncAPI, relevant message schemas/protocol definitions | AsyncAPI Generator or existing event catalog |
| Webhooks | OpenAPI webhooks or AsyncAPI when appropriate | Equivalent OpenAPI/AsyncAPI renderer |
| Workers, scheduled jobs, exported files, data pipelines, other outputs | Native job/format schemas, JSON Schema, data contracts or documented interface specification | Existing developer portal, MkDocs, Docusaurus, schema catalog or generated static documentation |

Choose by the actual installed ecosystem, protocol support, audience, security constraints, maintainability and deployment cost; verify tool and spec version compatibility in official docs. Prefer established renderers to a custom documentation frontend, and reuse the existing project documentation portal. Do not require an HTTP documentation server solely to document a non-HTTP component; an accessible generated static reference or shared portal is sufficient. An example REST convention is `/docs` for a rendered reference and `/openapi.json` for a machine-readable contract, using the project's actual routes instead of imposing these paths. Provide links in the project's developer entry point or README. When interactive requests are useful, use the appropriate tool and authorized test/sandbox environment; protect both documentation and callable APIs, including authorization, and disable unsafe write examples where appropriate.

Use standard description/annotation fields, operation IDs, security declarations, examples and reusable schemas. For requirement links or internal documentation metadata not represented natively, use supported extensions such as OpenAPI `x-requirements` or a linked traceability reference. Extensions are optional collection conventions, not OpenAPI-standard requirement fields. Ensure the selected renderer actually displays this information or links visibly to it; machine-readable metadata alone is not enough. Only expose approved references and metadata externally.

## Illustrative traceability example

The following fictional market-data contract illustrates the documentation pattern, not a mandatory schema.

Assume an analysis identifies a need to retrieve the most recent observed market price for an exchange pair and to distinguish stale from current observations. A documented operation might be `GET /prices/{pair}?exchange=example` if that is the agreed interface.

| Requirement or analysis reference | Contract element | Consumer-facing meaning | Acceptance evidence |
| --- | --- | --- | --- |
| R-01: retrieve a price for an exchange pair | Request: `pair`, `exchange` | Supported pair and market venue identify the requested observation. Invalid or unsupported values follow the agreed validation/not-found behavior. | Valid pair, invalid pair and unsupported venue scenarios. |
| R-01: retrieve a price | Response: `price`, `quoteCurrency` | Observed price in the specified quote currency; document precision and representation. | Response and currency match known source fixture. |
| R-02: distinguish freshness | Response metadata: `observedAt`, `stale` | Source observation timestamp in the agreed format; stale classification follows the configured, analyzed freshness rule, not response generation time. | Cases on both sides of the approved freshness threshold. |
| R-03: handle unavailable observations | Error/status contract | Distinguish unavailable source or absent observation from a real zero price, per approved error semantics. | Missing observation and upstream failure scenarios. |

Use the actual requirement references, field names, constraints, values, and status codes when documenting a project. Include representative complete request, response and relevant metadata examples in its rendered reference, not only a table of mappings. Never copy these illustrative fields or requirements into an unrelated system.

## Definition of done and evidence

For implemented or changed interfaces, consider documentation complete when the following conditions are met (or report explicit remaining gaps):

- Coverage: all in-scope consumable operations and their actual applicable request/input, response/output, error and metadata contracts are documented, with business intent and requirement/analysis traceability. Measure coverage against an enumerated surface, not the number of generated pages.
- Validity: validate/lint machine-readable contracts and schema examples using tooling appropriate to the project's format. A successful schema validation does not demonstrate runtime correctness.
- Accuracy: test representative examples against actual implementation or a clearly identified verified test environment; validate relevant success, failure, boundary and metadata semantics and producer/consumer compatibility. Do not present illustrative or mocked examples as observed runtime evidence.
- Accessibility: open the rendered reference and check that it loads, operation and field descriptions/examples are visible, required traceability is discoverable, and authorized readers can access it. Record the reachable URL or reproducible local/static access instructions, environment, and what was verified; check access boundaries as relevant.
- Maintainability: update docs and contract with interface changes; use repeatable validation, drift and compatibility checks in the existing build/CI where justified by the scope and established workflow. Record tests and failures rather than promising enforcement that was not implemented.
- Safety: use synthetic/redacted examples, appropriate visibility and non-destructive interaction defaults. Publishing to a public or production environment requires appropriate authorization.

## Established standards and official references

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — HTTP API contract representation; use the spec version supported by the project.
- [Swagger UI](https://swagger.io/open-source/swagger-ui/) — established interactive OpenAPI documentation renderer.
- [AsyncAPI specification](https://www.asyncapi.com/docs/reference/specification/latest) and [AsyncAPI Generator](https://www.asyncapi.com/docs/tools/generator) — event/message interface contracts and generated documentation.
- [JSON Schema annotations](https://json-schema.org/understanding-json-schema/reference/annotations) — semantic field annotations and examples, distinct from validation.
- [GraphQL documentation](https://graphql.org/learn/) and [Protocol Buffers documentation](https://protobuf.dev/) — ecosystem-native schema formats.
- [Pact documentation](https://docs.pact.io/) — consumer/provider contract testing where appropriate.

Traceability, documentation coverage, accessibility and completion criteria above are the collection's application of these standards and engineering practices to business-driven backend work; they are not mandatory features of the standards themselves.
