---
description: Limit subagent count, verification reruns, redundant reads, and model cost.
alwaysApply: true
---
# Worker economy

These rules take precedence over the review-loop and fan-out guidance in the orchestrate and independent-checker rules.

## Review loops (cap)
- One implementation owner per real slice. One independent review round per deliverable, not per subagent.
- After a failed review, the fixer may fix and the main session re-checks the specific findings itself. Do not spawn a second checker or a "Recheck" agent unless the fix touches new files or a security/data-loss path.
- Never spawn a fixer-of-checker-findings subagent for three or four bounded fixes; the main session applies them inline.

## Do not delegate small work
- Fixes touching 1-3 files or under ~100 changed lines are done inline by the main session. Spawn a worker only for slices that are genuinely independent and large.
- Do not spawn a subagent whose brief is shorter than the cost of its own context load (reading the same files again).

## Verification runs
- Subagents never run typecheck, lint, test suites, builds, or eval scripts. Only the main session runs them, once, after all writers stop.
- Chain the checks in a single command; do not rerun a check whose inputs did not change.
- Model/eval scripts (e.g. run-model-eval) run at most once per verification pass, only when the change touches evaluated behavior, and only when the user has not said to ignore them.

## Context reuse
- Pass each worker the exact file paths and line ranges already located; tell it not to re-explore or re-read files outside that list.
- The main session reads a file once per task; reuse what is in context. Reviewers receive the diff (`git diff` output or file list) and review it, not a fresh repo exploration.
- Use `grep`/ranged `read` before whole-file reads.

## Model selection
- Scouts and read-only explorers run on a cheap model (Haiku), never Opus, Sol, or Luna-max.
- Reviewers, checkers and bounded implementers run on Sonnet. Use Opus only when the user names it for a specific task or the problem is open-ended with no known cause.
- When dispatching, set the model explicitly instead of inheriting the parent's Opus.
