---
description: Always load applicable project AGENTS.md instructions before substantive work.
alwaysApply: true
---
# Project instructions

At session start or a workspace/ownership handoff, load the active project's root `AGENTS.md` before substantive investigation, planning, commands, or edits. If OMP already injected its current contents into context, use them without rereading. Resolve the active project rather than assuming the launch directory is the project root; do not scan unrelated repositories.

Before working in a subdirectory, load applicable ancestor/nested `AGENTS.md` files for that scope unless already available in current context. More-specific instructions apply within their scope, subject to higher-priority instructions. Honor lowercase `agents.md` when that is the actual filename; do not read the same file twice on case-insensitive filesystems.

Reuse loaded instructions while current; reload after relevant external changes, context loss, or a new workspace. If no applicable file exists, continue without creating one. If an existing applicable file cannot be read, report the exact access blocker rather than silently ignoring it. Never claim instructions were loaded when only their filename was discovered.
