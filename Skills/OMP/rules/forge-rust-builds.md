---
description: Use Forge (0xtlt/forge) via `forgecargo` instead of cargo for Rust build, check, clippy and test.
alwaysApply: true
---
# Forge for Rust

For Rust builds and checks, run Forge (https://github.com/0xtlt/forge) through `forgecargo` instead of `cargo`:

- `forgecargo build`, `forgecargo check`, `forgecargo clippy`, `forgecargo test`, `forgecargo run`, plus normal cargo arguments. For example: `forgecargo clippy --all-targets`.
- `forgecargo` (`~/.local/bin/forgecargo`) runs `~/.forge/bin/forge`. Never call bare `forge`: on `PATH` it is Foundry's Solidity tool (`~/.foundry/bin/forge`), which has no Rust commands.
- Commands without a Forge equivalent go to cargo unchanged, for example `forgecargo fmt`.
- If a crate fails only under the Forge backend, rerun with `--llvm` to confirm it is a backend issue, report it, and use the `--llvm` result.
- Do not change a project's CI or build scripts from cargo to Forge unless the user asks.
