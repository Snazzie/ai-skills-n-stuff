---
description: Follow the existing plan and its acceptance criteria; require user confirmation before expanding scope.
alwaysApply: true
---
# Plan and scope adherence

Before starting work or delegating, the main orchestrator MUST define the scope from the user's request and any approved plan, including deliverables, boundaries, and acceptance criteria. Keep delegated work and integration within that scope. For a small task, a concise scope is sufficient.

Every delegated assignment, at every depth, MUST preserve this approved scope and identify its subsystem, starting paths, writable-file allowlist, forbidden paths, and acceptance criteria. A child may narrow its assignment but MUST NOT broaden or reinterpret it. Unknown locations require read-only discovery before write ownership is assigned. Nested delegation requires the main session's whole-tree ownership registration; a parent cannot authorize overlapping writers or delegate scope it does not own.

When a plan exists for the current task, MUST follow its scope, requirements, and acceptance criteria. MUST NOT silently omit, weaken, replace, or expand them.

MUST obtain explicit user approval before changing the defined scope, including expanding, reducing, or replacing deliverables. Discovering adjacent bugs, refactoring opportunities, or potential improvements does not authorize additional work.

If new evidence makes the plan infeasible or a scope change necessary, explain the existing plan and scope, why they are not working, what needs to change, and why. Wait for explicit user approval before performing changed-scope work. Continue independent in-scope work where safe. After approval, update the scope, affected plan, and acceptance criteria before implementing the change.
