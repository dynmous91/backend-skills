# Frontend feature quality

Use this guide for product interfaces and feature-testing UIs. Select the relevant design and verification patterns according to the business problem, actual backend contracts, target user, intended fidelity, and agreed scope.

## Connect the frontend to the business

Start with actual business requirements, the user journey, data model, permissions, service contracts, and state transitions. Determine which screens and controls users need to complete a task or verify the backend behavior. Identify requirements whose backend support is incomplete before promising that the UI can perform them.

| Business goal or requirement | User action and information needed | Backend contract or event | Expected UI state and outcome | Verification |
| --- | --- | --- | --- | --- |

Use clear, domain-specific labels. Represent quantities with their units, timestamps with an appropriate timezone or freshness label, and statuses with accurate business meaning. Show loading, pending, accepted, completed, failed, stale, or disconnected states where the backend distinguishes them. An optimistic UI state must reconcile with the authoritative response and recover when the change fails. If a request starts deferred work, communicate its actual progress or accepted status before showing completion.

## Study case patterns

| Study case | Representative UI and verification |
| --- | --- |
| Backend order or transaction system | Form or workflow with actual inputs, submission, resulting record, and status history. Verify validation, permissions, duplicate submission, and state after a failed or deferred operation. |
| Data engineering or analytics | Show the published measures, period, definitions or grain, pipeline freshness, quality status, and meaningful filters. Verify results against the source of truth at the relevant data window and show stale or incomplete data accurately. |
| Real-time or streaming system | Present live data, last update, connection state, selected subscription, and recovery feedback. Verify updates, reconnect behavior, stale data, and presentation responsiveness at representative rates. |
| AI or ML workflow | Represent the user's actual input, processing state, useful output, and evidence or uncertainty provided by the system. Verify failure, cancellation if supported, and relevant authorization boundaries. |
| Operational or admin workflow | Surface the relevant configuration, system status, actions, and results. Verify privilege boundaries, confirmation for impactful changes, and recovery using safe test fixtures. |

For feature verification, use the simplest functional UI that shows the underlying workflow. A developer-oriented inspection panel can expose request status, timestamps, and selected response fields or correlation identifiers when these improve diagnosis. Keep developer details separate from the primary user journey where appropriate.

## Clear and smooth UX

- Use a coherent layout, obvious primary actions, consistent navigation, a clear hierarchy, and legible language. Include information and controls that support the task. Reserve animation for useful transitions or feedback and honor reduced-motion settings where supported.
- Select familiar interaction patterns appropriate to the device. Group related fields, provide inline validation near the affected control, show progress and meaningful empty states, preserve input on recoverable errors, and provide context for important results. Prefer native semantics when they provide the required behavior. Check applicable [WCAG accessibility guidance](https://www.w3.org/WAI/standards-guidelines/wcag/) and [WAI interaction patterns](https://www.w3.org/WAI/ARIA/apg/patterns/).
- Verify keyboard navigation, visible focus, accessible names and feedback, contrast and responsive layouts under representative content. Include touch and reduced-motion checks where relevant. Keep the existing design system and product conventions consistent when extending an application.
- Choose render, caching, update batching, virtualization, and resource-loading strategies according to actual or anticipated bottlenecks. Measure the experience using relevant signals, such as task completion time, page load, interaction responsiveness, layout stability, and time until the business outcome is visible. For web products, consider [Core Web Vitals](https://web.dev/articles/vitals) when applicable. Derive thresholds from product requirements and target devices or network conditions.

## Choose implementation and test tools

Select supported, idiomatic options using the study case, required interaction depth, existing backend and frontend stack, deployment, accessibility, performance, maintenance, and testability. Keep the implementation proportional to the user journey.

| Capability | Candidate approaches and selection criteria |
| --- | --- |
| Interface rendering | HTML, CSS, JavaScript, server-rendered templates, or established frontend frameworks such as React, Vue, Svelte, or Angular. Choose according to interactivity, data flow, rendering, delivery and existing conventions. |
| Navigation and UI components | Existing design system, native elements, accessible component libraries, or framework-native routing and controls. Choose based on required behaviors, accessibility and maintenance. |
| Data integration and state | Existing API clients, native requests, query/cache libraries, framework data loaders, REST/RPC clients, or streaming clients when the service contract warrants them. Define local interaction state and authoritative service state. |
| Component and behavior tests | Framework-supported tests, Testing Library, and existing test runners. Verify behavior through observable interactions. [Testing Library](https://testing-library.com/docs/guiding-principles/) |
| Integration and end-to-end tests | Playwright, Cypress, existing browser automation, mobile device testing, or product-specific harnesses. Match browser/device support, service integration, test data, and failure diagnostics. [Playwright testing guidance](https://playwright.dev/docs/best-practices) |
| Accessibility and performance | Browser accessibility and performance tools, axe-core, Lighthouse, browser trace tools, and representative real-device or field metrics when required. Use manual checks to complement automation. |

## Verify the feature through the UI

Choose critical scenarios from the business and backend contracts. Use a real running backend with controlled data when the task requires end-to-end feature validation. For isolated interaction or deterministic failure testing, mock only the required boundary using representative response contracts, and identify the scope of that evidence. Run authorized checks in the intended test environment.

| Scenario | User interaction | Expected backend effect | Expected visible UI state | Observed result and evidence |
| --- | --- | --- | --- | --- |

Cover the primary flow and relevant empty, loading, invalid-input, failure, permission, refresh, repeated-action, and recovery scenarios. Verify the observable results, API or event effects and state where relevant. Inspect rendered pages at representative viewports, interact with keyboard and pointer or touch as appropriate, and check for layout and feedback issues. Prefer stable semantic selectors and assertions that reflect business outcomes. Record actual environment, meaningful results, screenshots or traces when useful, and any remaining gaps. A visually complete screen and a verified backend-integrated feature have different evidence requirements.
