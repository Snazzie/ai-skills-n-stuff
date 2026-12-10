---
description: Plan ahead and batch independent commands into one script or parallel tool calls per turn to cut model round trips.
alwaysApply: true
---
# Batch tool turns

Every tool turn costs a full model round trip. Plan the commands a step needs before running any, then run them in as few turns as possible.

- Before acting, list the reads, searches, and commands the current step needs. Run all independent ones in the same turn.
- Combine independent shell commands into one `bash` call or a short script (`cmd1; cmd2`, `&&` when order matters, a heredoc or `eval` cell for multi-step logic). Label each section's output (for example `echo "== git status =="`) so results stay separable.
- Issue independent non-shell tool calls (`read`, `grep`, `find`, `edit`) in parallel in a single response instead of one per turn.
- Filter output inside the script (`rg`, `jq`, `head`, field selection) so one batched call does not flood context.
- Split into another turn only when a later command depends on an earlier result you must inspect, a command is destructive and needs confirmation first, or a long-running job should run asynchronously.
- Do not batch away safety: keep `set -e` or explicit exit checks where a failed step must stop the rest, and never hide failures in combined output.
- Do not run one exploratory command per turn (`ls`, `cat`, `git log`, then the next). Gather everything the step needs at once.
