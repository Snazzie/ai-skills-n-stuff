---
description: In JavaScript/TypeScript projects with effect installed, prefer Effect for async, error handling, and resources.
alwaysApply: true
---
# Prefer Effect

Applies only to JavaScript and TypeScript code in a project that has `effect` installed (listed in any workspace `package.json` dependencies). Ignore it for other languages and for JS/TS projects without `effect`. In those, prefer Effect for new and touched code that does async work, I/O, error handling, retries, timeouts, resource cleanup, or concurrency.

- Model failures as typed Effect errors; use `Effect.tryPromise`, `Effect.timeout*`, `Effect.retry`, `Effect.acquireRelease`, and `Layer`/services for dependencies instead of ad-hoc `try/catch`, `Promise.race`, `setTimeout`, and manual retry loops.
- Run Effects at the edge (`Effect.runPromise`, framework adapters); keep the core in Effect.
- Match the project's installed `effect` version and existing patterns before adding new ones.
- Do not add `effect` to a project that lacks it, and do not rewrite untouched code to use it.
