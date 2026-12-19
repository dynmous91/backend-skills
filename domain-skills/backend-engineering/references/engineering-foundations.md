# Established engineering foundations and source map

This skill **adopts and adapts existing software engineering research, principles, patterns, and quality models**. It does not propose a new engineering theory. The business-to-contract-to-implementation workflow, decision tables, code organization suggestions, and shipping/market-data examples in this collection are application guidance synthesized from the sources below, not a named method attributed to any one author.

## How to use the references

- Consult the source relevant to the actual business problem, change pressure, or engineering constraint. Prefer original papers, author publications, standards, and official tool documentation.
- Distinguish an established principle, architectural style, implementation pattern, quality model, and framework capability; they are different types of guidance.
- Apply the principle or pattern in its original scope, then adapt it explicitly to the actual language, runtime, tool, and business contract. Do not assert that a pattern automatically satisfies quality requirements.
- For material design decisions, identify the applicable source and explain the problem, relevant guarantee, selected option, tradeoffs, and verification evidence. Use existing decision records or relevant deliverables when available; do not create paperwork for routine edits.
- For unfamiliar or version-dependent behavior, consult the deployed tool's official documentation. For a textbook or standard, the publisher's description establishes identity and scope, not every claim in the full text. Do not claim to have read inaccessible content or to certify compliance without the applicable requirements and evidence.

## Abstraction, modularity, and separation of concerns

| Established concept | Original or foundational source | Application in this skill |
| --- | --- | --- |
| Data abstraction | Barbara Liskov and Stephen Zilles (1974), [Programming with Abstract Data Types](https://doi.org/10.1145/800233.807045), ACM SIGPLAN Symposium on Very High Level Languages, pp. 50–59. [Bibliographic record](https://dblp.org/rec/journals/sigplan/LiskovZ74.html) | Represent meaningful operations and data contracts independently of representation details. Applies directly to data abstraction; the broader backend tool-selection workflow is the collection's adaptation. |
| Information hiding and modular decomposition | David L. Parnas (1972), [On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623), Communications of the ACM 15(12), pp. 1053–1058. [University record](https://experts.mcmaster.ca/scholarly-works/2169027) | Make modules responsible for coherent design decisions; localize changes and expose only necessary contracts. |
| Separation of concerns | Edsger W. Dijkstra (1974), [On the Role of Scientific Thought (EWD447)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html) | Reason separately about business correctness, external effects, data integrity, and performance without ignoring their interactions. |
| Domain-driven modeling | Eric Evans (2003), [Domain-Driven Design: Tackling Complexity in the Heart of Software](https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-of-9780321125217); Martin Fowler (2006), [Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html) | Express domain concepts and rules using shared business vocabulary; adopt richer domain modeling when business complexity justifies it. |

## Code design and software architecture

| Established concept | Source | Application in this skill |
| --- | --- | --- |
| Clean Code | Robert C. Martin, [Clean Code: A Handbook of Agile Software Craftsmanship](https://www.pearson.com/en-us/subject-catalog/p/clean-code-a-handbook-of-agile-software-craftsmanship-2nd-edition/P200000013239), 2nd ed. (2025) | Intention-revealing names, cohesive behavior, comprehensible error handling, tests, and incremental cleanup; avoid arbitrary size limits or mechanical rules. |
| SOLID | Robert C. Martin (2020), [Solid Relevance](https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html) | Apply single responsibility, open/closed, substitutability, interface segregation, and dependency inversion when useful. These design principles are not a requirement to use object-oriented syntax in every language. |
| Clean Architecture | Robert C. Martin (2012), [The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) | Keep application policies independent of replaceable technical mechanisms; distinguish source dependency direction from runtime execution. |
| Hexagonal Architecture (Ports and Adapters) | Alistair Cockburn (2005), [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture), HaT Technical Report 2005.02 | Define meaningful application ports and translate external protocols through adapters; test core behavior separately from delivery and persistence. |
| Creational, structural, and behavioral design patterns | Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (1994), [Design Patterns: Elements of Reusable Object-Oriented Software](https://www.pearson.com/en-gb/subject-catalog/p/design-patterns-elements-of-reusable-object-oriented-software/P200000009480) (Gang of Four) | Select established Factory Method, Abstract Factory, Strategy, Adapter, Decorator, or State patterns when their problem and consequences fit. A simple factory function is not necessarily the GoF Factory Method pattern. |
| Factory terminology (secondary explanatory source) | [Factory Comparison, Refactoring.Guru](https://refactoring.guru/design-patterns/factory-comparison) | Distinguish simple factory/creation functions from Factory Method and Abstract Factory; adapt the construction choice to the language. |
| Enterprise application and persistence patterns | Martin Fowler (2002 book; 2003 online catalog), [Patterns of Enterprise Application Architecture](https://martinfowler.com/eaaCatalog/index.html) | Select Transaction Script, Domain Model, Service Layer, Repository, Gateway, or Unit of Work by the responsibilities, business complexity, data semantics, and tradeoffs. |
| Dependency injection and explicit composition | Martin Fowler (2004), [Inversion of Control Containers and the Dependency Injection Pattern](https://martinfowler.com/articles/injection.html) | Configure dependencies separately from their use; use functions, constructors, or existing framework facilities. DI does not require a container. |

## Simplicity, maintainability, and safe changes

| Established guidance | Source | Application in this skill |
| --- | --- | --- |
| DRY and pragmatic software craftsmanship | David Thomas and Andrew Hunt (2019), [The Pragmatic Programmer, 20th Anniversary Edition](https://www.pragprog.com/titles/tpp20/) | Avoid duplicate business knowledge, keep designs understandable and adaptable. Prefer proportionate abstractions and implementation choices rather than duplicating behavior across features. |
| Simple design and YAGNI | Martin Fowler (2015), [Yagni](https://martinfowler.com/bliki/Yagni.html) (describing an Extreme Programming practice) | Avoid speculative capabilities and extension points; improve changeability as needed. KISS is used as a general simplicity heuristic here, not a new method or an exclusive attribution to this author. |
| Behavior-preserving refactoring | Martin Fowler, [Definition of Refactoring](https://martinfowler.com/bliki/DefinitionOfRefactoring.html) | Preserve observable behavior during structural improvements, establish tests first where feasible, and separate intentional behavioral changes from refactoring. |

## Distributed systems and backend technology patterns

| Established pattern or practice | Source | Application in this skill |
| --- | --- | --- |
| Cloud and distributed-system patterns | Microsoft Azure Architecture Center, [Cloud Design Patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/) and [Reliability Patterns](https://learn.microsoft.com/en-us/azure/well-architected/resiliency/reliability-patterns) | Evaluate cache-aside, retry, circuit breaker, competing consumers, and fault isolation against workload and failure assumptions. Apply the conceptual pattern independently of vendor; verify the chosen platform's guarantees. |
| Transactional outbox | AWS Prescriptive Guidance, [Transactional Outbox Pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | Address database/message dual-write failure through durable intent and idempotent handling; verify atomicity, replay, and delivery behavior. |
| API and transaction semantics | IETF, [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html); PostgreSQL, [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | Preserve protocol meanings and verify isolation guarantees in the deployed datastore, rather than assuming all implementations behave alike. |

## Engineering quality and evidence

| Established model or practice | Source | Application in this skill |
| --- | --- | --- |
| Product quality model | ISO/IEC 25010:2023, [Systems and Software Quality Requirements and Evaluation (SQuaRE) — Product Quality Model](https://www.iso.org/standard/78176.html) | Use a recognized quality-model reference when specifying and evaluating relevant qualities. The skill's quality table is a practical selection of engineering objectives and evidence, not a complete reproduction of the standard or a compliance assessment. |
| Site reliability engineering and operational signals | Google SRE book, [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) | Evaluate latency, traffic, errors, saturation, and workload-specific signals. Derive service objectives and performance targets from real business requirements and measurement. |

## Language and tool documentation

The above principles are technology-neutral. To implement them, verify the actual language/framework version and its conventions. For example, [Go module layout](https://go.dev/doc/modules/layout) and [NestJS custom providers](https://docs.nestjs.com/fundamentals/custom-providers) document specific mechanisms, not universal rules. Consult equally authoritative documentation for Python, Java, .NET, Rust, databases, brokers, or other tools when selected.

The reference implementations in this skill are original illustrative examples of applying established principles. They are not copied book examples, standardized boilerplates, or claims of production readiness.
