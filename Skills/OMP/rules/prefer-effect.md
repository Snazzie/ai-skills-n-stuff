---
description: Prefer Effect for async, error handling, and resources when the project has effect installed.
alwaysApply: true
---
# Prefer Effect

When the active project has `effect` installed (listed in any workspace `package.json` dependencies), prefer it for new and touched code that does async work, I/O, error handling, retries, timeouts, resource cleanup, or concurrency.

- Model failures as typed Effect errors; use `Effect.tryPromise`, `Effect.timeout*`, `Effect.retry`, `Effect.acquireRelease`, and `Layer`/services for dependencies instead of ad-hoc `try/catch`, `Promise.race`, `setTimeout`, and manual retry loops.
- Run Effects at the edge (`Effect.runPromise`, framework adapters); keep the core in Effect.
- Match the project's installed `effect` version and existing patterns before adding new ones.
- Do not add `effect` to a project that lacks it, and do not rewrite untouched code to use it.
