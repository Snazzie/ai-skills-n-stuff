# AI Skills and Stuff

A collection of AI skills and related tools.

## OMP backup skills

The `snazzies-omp-backup` plugin provides:

- `backup-omp`: Back up OMP rules and skills locally, with optional Gist upload.
- `list-omp-backups`: List local backups and matching GitHub Gists.
- `restore-omp`: Compare and restore a selected backup with confirmation and a safety backup.

It also ships the `ui-contract-server-plan`, `lesson-learned`, and `learned-lesson-curator` skills.

It also ships Snazzie's curated OMP rules (`Skills/OMP/rules/`): batch tool turns, task completion, orchestration, plan gates, worker economy, and more. Most are `alwaysApply`, so they load in every session once the plugin is installed.

### Install

With Node.js 18 or later and OMP installed, run:

```sh
npx --yes --allow-git=all github:Snazzie/ai-skills-n-stuff
```

This adds the marketplace and installs the plugin in user scope. It permits npm to fetch Git dependencies and downloads and runs the installer from GitHub.

In OMP, run:

```text
/marketplace add Snazzie/ai-skills-n-stuff
/marketplace install snazzies-omp-backup@snazzies-ai-skills-n-stuff
```

Or use the CLI:

```sh
omp plugin marketplace add Snazzie/ai-skills-n-stuff
omp plugin install snazzies-omp-backup@snazzies-ai-skills-n-stuff
```

Restart or reload OMP if needed to discover the skills. Installation defaults to user scope. Use `--scope project` when installing for a single project.

### Third-party skills

The installer also installs skills from upstream repos listed in `third-party-skills.json` (currently all of `JuliusBrussee/caveman` and `grill-me` from `mattpocock/skills`) with `npx skills add`. Their files are not copied into this repo; each keeps its own upstream license. Edit the manifest to add or remove sources.

### Backup and security

Local archives are stored under `~/.omp/backups/`. They contain `~/.omp/agent/rules` and `~/.omp/agent/skills`; symbolic links are stored as links, not copies of external targets. Backups can contain sensitive information.

Gist upload is optional and requires the GitHub CLI and explicit confirmation. A secret Gist is not fully private: anyone with its URL can access it. Do not share the URL publicly. Listing Gists also requires an authenticated GitHub CLI.

Restore replaces the current rules and skills. The restore skill compares the current configuration with the latest local backup, asks for confirmation, and makes a fresh local safety backup before replacement.
