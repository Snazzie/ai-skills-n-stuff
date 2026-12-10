---
description: Require explicit user approval of a scoped plan before starting potentially large work.
alwaysApply: true
---
# Large-work plan approval gate

**Updating from `main`:** When the user asks to update a branch from `main`, proceed without presenting a plan or asking for confirmation. The request includes resolving and verifying merge conflicts, regardless of their number. Preserve the intended behavior of both branches. Ask about a specific conflict only if repository evidence cannot resolve the intended behavior. The request alone does not authorize discarding unrelated work, rewriting published history, or pushing.

Before starting work that could reasonably be perceived as large, MUST present a plan and wait for explicit user approval. This applies even when the user says to proceed, unless the user has explicitly approved a plan for the work. Large work includes broad or uncertain scope, substantial implementation, cross-cutting changes, new infrastructure or harnesses, major refactors, and work likely to take significant time or affect multiple components. When uncertain whether work is large, use the gate.

Limited read-only investigation needed to understand the request and prepare the plan is allowed before approval. Do not make project changes, start implementation, run long or costly jobs, or delegate implementation before approval. Do not treat a plan, a default selection, silence, or general task authorization as approval.

Keep the plan proportional. State the requested outcome, scope and exclusions, proposed approach, affected components, validation, and material risks or uncertainties. Respect explicit user constraints and prefer existing tools over new frameworks. Ask for approval and stop until the user explicitly approves. Existing implementation-plan requirements apply where relevant.

If approved work reveals a material increase in scope, complexity, cost, or duration, stop before doing the additional work. Explain the change, propose an updated plan, and obtain explicit approval. Routine small tasks do not require this gate; if they grow into potentially large work, apply it immediately.
