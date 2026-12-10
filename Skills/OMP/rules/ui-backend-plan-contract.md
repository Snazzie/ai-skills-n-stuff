---
description: Require separate UI/backend plans and one agreed contract, branch-aware remaining-work lookup, and preservation of discontinued plans.
alwaysApply: true
---

# UI and backend planning contract

When creating or revising a plan that includes both UI and backend changes:

- MUST create separate Markdown implementation plans for UI and backend work. A single combined implementation plan with UI and backend sections is not sufficient.
- MUST create or reuse one shared Markdown contract and agree its cross-boundary decisions before either implementation begins. Resolve decisions from approved requirements and existing repository contracts first; ask the user only about material unresolved tradeoffs. Do not claim agreement while decisions affecting either side remain unresolved.
- MUST link both implementation plans to the same contract using explicit relative Markdown links. The contract MUST link back to both plans.
- The contract MUST define the integration boundary at the level needed for independent implementation: operations or endpoints, request and response shapes, field types and semantics, required versus optional or nullable values, error behavior, and applicable authentication, pagination, ordering, or state-transition rules. Include representative examples and observable integration acceptance criteria where relevant; omit inapplicable sections.
- Each implementation plan MUST define its own scope, owned files or components, tasks, verification, and acceptance criteria against the shared contract. Reference shared definitions rather than duplicating them in either plan.
- MUST structure the plans so UI and backend implementation can proceed in parallel after contract agreement. UI development may use contract-conforming fixtures or mocks without waiting for backend completion; these MUST NOT replace the required production integration or remain as fake production fallbacks.
- MUST identify genuine shared prerequisites and integration work explicitly. Assign one owner for shared artifacts; do not invent dependencies that serialize otherwise independent implementation.
- Changes to the agreed boundary MUST update the shared contract and both affected plans, with affected implementers informed before dependent work continues. Neither side may silently diverge from the contract.
- Completion MUST include verification of the real UI/backend integration against the shared acceptance criteria; isolated mocks or separate component checks alone are insufficient.

Use repository planning conventions and existing artifact locations. If none exist, place `<feature>-contract.md`, `<feature>-ui-plan.md`, and `<feature>-backend-plan.md` together in the chosen planning directory. This rule does not require implementation or dispatch when the user requests planning only.

When the user supplies separate contract, UI, and backend plans and requests implementation:

- Agree the shared contract and implementation order before work begins. Implement inline by default; read-only scout subagents may research, but implementation subagents require an explicit request.
- When the user explicitly requests orchestration or subagents, ask whether to implement the contract first and then implement UI and backend in parallel. Wait for confirmation before dispatch and follow the user's chosen order.

- MUST follow each supplied implementation plan's scope, requirements, and acceptance criteria. MUST NOT omit, weaken, replace, or expand planned work without explicit user confirmation.
- If new evidence requires a scope change, explain the blocker and proposed change; wait for user confirmation before changing scope. Continue independent in-scope work where safe.
- Each planned feature MUST include concrete, observable test cases covering expected behavior and relevant edge cases. Assign each test case to an implementation owner; that owner MUST implement and run the tests, then report outcomes. Tests MUST validate the affected behavior, not merely restate implementation details.
- Plans MUST include a completion checklist for those test cases. Check each item off only after its test has been implemented, run, and passed; report failed, blocked, or unrun tests without marking them complete.

## Planning and progress

- MUST read `skill://ui-contract-server-plan` when creating, revising, approving, or implementing separate UI, shared contract, and server/backend plans.
- MUST preserve Markdown artifacts, reciprocal links, acceptance/test requirements, and existing ADR obligations.
- Check available project records for plan lifecycle before dispatching or resuming work. Do not treat discontinued plans as actionable.

## Branch status, backlog, and discontinuation

- Multiple active plans on `main` are expected. MUST NOT choose the newest plan as an implicit continuation target. For a generic continuation request with multiple open branch plans, MUST ask (1) which plan the user means and (2) whether the user wants to permanently close any open plans. An exact unambiguous plan already named by the user satisfies the first question; the closure question still applies. Resolve conflicting continue/close selections before acting. Pure status/backlog questions remain read-only and do not trigger implementation or automatic closure.
- Closed plans MUST be excluded from normal actionable lookup. Explicit archive/history inspection may include them, clearly labeled. Missing matches do not prove no work exists.
- Permanently discontinue plans only with explicit user authorization. Preserve unfinished work and historical evidence; never mark abandoned work done.
