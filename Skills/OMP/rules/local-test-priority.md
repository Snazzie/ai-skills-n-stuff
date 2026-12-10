---
description: Prefer locally runnable end-to-end and integration tests over many unit tests.
alwaysApply: true
---

# Local test priority

Prefer a few deterministic end-to-end and integration tests that run locally over many unit tests covering the same behavior. Exercise user workflows through the real application entry point and test component boundaries with the actual components connected. Assert observable outcomes, not internal calls.

Add focused unit tests for logic, edge cases, or failures that broader tests cannot cover cheaply or reliably. Avoid repeating the same assertions at every layer.
