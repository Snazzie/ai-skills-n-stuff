---
name: import-omp-presets
description: Import the plugin's curated OMP model presets (grok, gpt, claude) into the user's global config. Use when asked to import, install, or update model presets.
---

# Import OMP model presets

Presets ship in `presets/model-presets.yml` next to this plugin's `skills/` directory (the plugin root is the parent of this skill's `skills/` folder). OMP plugins cannot install presets themselves, so import them into `modelPresets` in the global config.

1. Read `presets/model-presets.yml` and `cfg://modelPresets`.
2. Show the user which presets would be added and which would overwrite an existing preset with different contents. Presets reference specific providers and model IDs; warn about any provider not configured in `models.yml`.
3. Ask for confirmation. Import only the presets the user approves.
4. Write the approved entries as a record patch to `cfg://modelPresets` (only changed entries; existing presets not named stay untouched), then ask whether to save with `cfg://modelPresets/save`.
5. Tell the user to apply one with `/modelpreset switch <name>`.
