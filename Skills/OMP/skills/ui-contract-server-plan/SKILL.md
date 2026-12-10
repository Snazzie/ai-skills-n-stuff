---
name: ui-contract-server-plan
description: "Use for UI/contract/server planning, separate control-plane/host-platform/guest-agent plans, ownership, and integration verification."
---

# UI, contract, and server plans

Use the existing UI/backend planning contract rule as the authoritative document structure, integration-boundary, acceptance, edge-case, E2E, ownership, and implementation-order policy. Use project planning records for progress; preserve Markdown plans, contracts, and ADR links.

## Establish context

Resolve the repository, worktree, branch, and relevant existing plans from project records. Check plan lifecycle before continuation. Never infer approval or closure. If multiple plans match a continuation request, ask the user which plan to continue.

## Draft and agree the documents

Create/reuse separate UI and server/backend Markdown plans and one shared Markdown contract, with reciprocal links, as required by the authoritative rule. Resolve the boundary before implementation. Preserve stable acceptance/test identifiers, explicit edge-case handling, real application/integration E2E scenarios, ownership, and completion dependencies. Apply the existing ADR finalization workflow where required.

Planning-only requests do not authorize implementation, dispatch, or commits. Drafts and model reviews are not user approval. When supplied plans require an implementation-order confirmation, obtain it under the existing rule; archival does not waive that confirmation.

## Split work for safe parallel implementation

Include a concise execution map in the UI/backend plans before implementation dispatch. Keep cross-boundary ownership and dependency decisions in the shared contract; reference them rather than duplicating definitions. This is planning guidance, not authorization to launch agents or choose an orchestration backend.

1. Split by coherent, independently verifiable deliverable, not arbitrary file counts, layers, or one agent per task. Batch tightly related caller, fixture, and test changes with their implementation. Keep small or tightly coupled changes together when coordination would cost more than parallelism saves. Do not invent extra work to fill parallel lanes.
2. Give every task a stable ID, one implementation owner, bounded write scope, required inputs/outputs, acceptance/test IDs, and explicit prerequisite task IDs with reasons. Record verification responsibility under the applicable coordinator/worker rules. Identify shared prerequisites, parallel waves, and final integration dependencies. A dependency is real only when a task requires an unavailable decision or artifact; document order and UI/backend labels alone are not dependencies.
3. Agree the shared contract first. Once agreed, schedule UI and backend independently using contract-conforming fixtures where needed. Split further only where ownership and interfaces are clear. Fixtures must not become production fallbacks or replace real integration validation.
4. Assign exactly one active editor to each shared artifact: contract, shared types/schema, generated clients, migrations, dependency manifests/lockfiles, common fixtures, shared tests, or configuration. List concrete paths or bounded path patterns in an ownership matrix. Read access may overlap; write scopes must not. If two tasks need the same file, give its edits to one owner and pass requirements to that owner, or serialize just that shared edit. Separate worktrees do not resolve logical ownership conflicts.
5. Assign shared-artifact work to one implementation owner and integration decisions to the main coordinator. Publish required interfaces/artifacts before dependent edits. Generated outputs must have one owner and regeneration point. Migration tasks sharing an ordering or schema dependency need one ordering owner and explicit prerequisites. Do not serialize unrelated work behind these gates.
6. Each worker assignment must include task/plan revision IDs, owned and excluded paths, agreed interfaces, prerequisite outputs, acceptance/test IDs, verification expectations, and the supported coordinator messaging route. Workers must report cross-scope needs or contract changes before editing outside ownership; they must not expand scope, ask the user directly, or silently change shared interfaces. Pause only affected dependents until the coordinator resolves the change and updates affected documents/assignments.
7. Use completion-driven scheduling: start ready, nonconflicting tasks together within approved backend/concurrency limits; release dependents when their actual prerequisites are satisfied. Require a handoff with changed paths, exported interfaces, verification outcomes or gaps, and blockers. Do not poll agents, create artificial phase barriers, or reuse a worker for unrelated deliverables.
8. Name the final integration owner and concrete real UI/backend E2E scenarios covering shared acceptance and edge cases. Integration verification is a completion dependency, not a prerequisite that blocks independent implementation. Reuse valid verification only while its inputs remain unchanged. Follow existing ownership rules for who implements tests, runs gates, and records verification evidence.

Use a compact task table with columns: `Task ID | Deliverable / acceptance IDs | Owner / write scope | Prerequisites and reason | Verification / handoff`. Add a shared-artifact ownership table only when shared files exist. Keep one authoritative task definition and reference it from sibling plans; use the same stable task identifiers in task records and dispatches.

Before dispatch, check that every requested acceptance/test item has an owner, every shared artifact has one writer, dependencies are acyclic and justified, and no tasks in the same wave overlap write scopes or mutate the same shared runtime resources. Give concurrent runtime work isolated ports, test data, databases, or service instances where needed. Resolve collisions before launch; do not rely on merge conflict repair afterward. Preserve existing approval, backend-consent, checkpoint, commit, and verification policies; planning-only requests still do not authorize dispatch.

## EGM-style context-complete task packets

Create tasks using an EGM-style zero-prior-context standard: an agent receiving one task must understand and begin its bounded deliverable without searching for missing project context. Apply this to contract, UI, backend, shared-prerequisite, and integration tasks. The execution table is an index, not a substitute for the task packets.

Keep one authoritative packet per stable task ID in the relevant planning document or an explicitly linked durable task file. Dispatch the complete packet or its exact path and heading; never send only a task title, acceptance IDs, or a reference to earlier conversation. Archive packets with the approved document content or include their exact versioned content in that document; mutable external links alone do not preserve an approved task definition.

Each packet must contain:

- **Goal and boundaries:** requested user-visible outcome, why it is needed, explicit non-goals, and definitions of local terminology. Do not assume institutional knowledge.
- **Identity and ownership:** task ID, plan/contract revision references, workspace, applicable instruction paths, implementation owner, exact writable and excluded paths, and coordinator messaging route. Preserve existing authorization and verification ownership rules.
- **Implementation context:** verified entry points and symbols, affected callers/consumers, fixtures/tests/config/exports, existing helpers and patterns to reuse, and the relevant current behavior. Give exact paths and symbol names, with bounded sections or line ranges as navigation aids. Include concise relevant excerpts or facts and explain their role; do not dump whole files or repositories.
- **Agreed decisions and interfaces:** the applicable contract section, exact operations/types/field semantics/errors, invariants, and representative inputs/outputs needed for this task. Resolve design decisions before dispatch. Reference authoritative definitions precisely; never invent a competing contract copy.
- **Dependencies and supplied inputs:** prerequisite task IDs with reasons, actual artifact locations and exported symbols, and readiness conditions. Supply required outputs before releasing a dependent task; a promise that another worker will discover them is not context.
- **Change instructions:** concrete edits and caller migrations, edge cases and expected handling, compatibility or data/security constraints, and the smallest complete implementation approach. Include only decisions supported by the approved scope and inspected code.
- **Acceptance and verification:** observable acceptance/test IDs with enough text to understand them locally; exact existing test/scenario locations, commands and working directory, setup/fixtures/environment requirements, actions and expected results, and the responsible execution owner. Cover applicable boundaries, errors, state transitions, and real application/integration E2E behavior. Name known unavailable prerequisites rather than claiming checks passed.
- **Completion handoff:** required outputs, changed paths/interfaces, acceptance coverage, verification outcomes or gaps, and blockers. Cross-scope needs and unresolved decisions go to the coordinator, never directly to the user.

Before dispatch, perform an EGM-style naive-reader and implementation-readiness check on each packet: can a fresh agent identify what to change, where, why, which pattern to follow, and how success is observed using only the packet and its precise references? Missing answers block that task until the planner supplies them. Do not require repository-wide searches, conversation reconstruction, or discovery of unstated requirements. This check does not authorize launching reviewers or workers without the required backend consent.

Workers must still read current owned code and applicable instructions, verify supplied symbols/contracts remain current, and use required code-intelligence or safety checks. Context-complete does not mean blindly editing stale excerpts or banning necessary investigation. If a supplied reference is stale or a new dependency appears, report the precise gap to the coordinator; refresh the affected packet and dependent assignments before continuing affected work. Do not silently expand scope.

## Progress and lifecycle

Track acceptance, verification, and deferred findings in the project’s existing records. Preserve approved plan content and historical evidence. Mark work complete only after required verification passes. Discontinue a plan only with explicit user authorization.

## Separate control-plane, agent, and platform implementation plans

When a feature spans a control plane and self-hosted/native agents or platform-specific runtimes, do not place their implementation tasks in one backend plan. Keep one shared contract and one UI plan, then create separate Markdown implementation plans for:

- The control-plane server/Worker: authorization, persistence, scheduling/admission, durable dispatch, API, retention, and server-side reconciliation.
- Each host platform/runtime family: host agent, installation, privileges, networking, hypervisor/container lifecycle, local recovery, and platform artifacts. Different architectures may share a plan only when they use the same implementation and setup; retain distinct verification matrix cells.
- An in-guest agent or other separately built/deployed execution component, when present: execution protocol, credentials, journal, process limits, and its own artifacts.

Clarify terminology: a Cloudflare Worker is a control-plane service; a host worker/agent is an execution node; a guest agent runs inside the workload. Their common word “worker” is not a reason to combine ownership or plans. Do not create empty platform plans for unsupported platforms.

Keep API/protocol/state/limits/security definitions in the shared contract. Link every implementation plan to that contract; the contract links back to every plan. Keep the UI platform-neutral when API behavior is shared; reference the separate platform verification dependencies rather than duplicating UI plans unnecessarily. Update ADR links when an existing ADR indexes the plan set.

Give every task one authoritative plan, stable ID, bounded writer, prerequisites, acceptance IDs, and E2E scenarios. When splitting an existing plan, move its task packets instead of copying them. Preserve existing IDs or publish an explicit old-to-new mapping for split tasks; update all references, evidence associations, and checklists without implying new approval or completion.

Assign shared protocol schemas, host transport helpers/interfaces, manifests/lockfiles, migrations, generated API/client, harness infrastructure, and common documentation exactly one writer each. A control-plane plan may own shared schema/outbox changes, but must not also own host/guest implementation tasks. Platform plans consume published interfaces; shared-file edits go through the named shared-artifact owner.

Agree the contract and shared interfaces first. Then allow control-plane, UI, guest-agent, and platform implementation to proceed independently where inputs are available; only final real integration depends on all participating components. Missing hardware or one platform's feasibility must not block independent in-scope work, imply verification of another platform, remove a required platform, or authorize mock-only completion.

Map shared E2E definitions to each plan's responsibilities and explicit runtime/architecture matrix cells. Name one integration execution owner and require independent checking under the coordinator's verification policy. A platform plan can pass its own scope without claiming the whole feature complete; retain unfinished required cells visibly.

This is plan decomposition, not permission to implement, launch parallel orchestration, choose its backend, archive unapproved revisions, close plans, commit, or provision resources. Apply existing lifecycle and approval requirements to the split documents; never invent archived state.

## Keep capacity reservation separate from dispatch priority

When a plan offers workload capacity controls, model reservation and dispatch priority independently. Reservation protects an idle resource budget from other workloads; priority chooses which eligible queued workload receives available capacity first. Priority alone must not imply idle reservation, and reservation alone must not imply queue preference. Define defaults, whether both can be enabled, fitting/head-of-line rules, non-preemption or explicit preemption, configuration changes with active claims, and starvation tradeoffs in the shared contract. Map independent controls and their combinations to configuration UI, atomic server admission/arbitration, local enforcement, and real competing-workload E2E scenarios. Do not silently convert a user request for one control into the other.
