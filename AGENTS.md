# Agent instructions

## Project shape

- `2d/` is the Blood pixel-buffer prototype.
- `3d/` is the Blood simulation + WebGPU prototype.
- Keep the Blood/host boundary explicit: Blood owns simulation and scene or frame production; the browser host owns platform input, presentation, HUD, and sound.
- Rebuild the affected prototype with its `build.sh` after changing Blood or host code, and verify the checked-in `dist/index.html` still opens.

## Agent skills

For any game-development task, load the `gamedev-router` skill first (installed subset in `~/workspace/custom-skills/`: threejs-scene-setup, threejs-materials-lighting, threejs-gltf-loading, web-game-playtest, game-feel, game-visuals, performance-optimization, camera-systems, input-systems, maximizing-game-feel, smoke-testing-web-games, auditing-game-screen-readability) and follow the skill it points to. Blood keeps owning simulation; the browser host owns presentation.

### Issue tracker

Issues and specs live in GitHub Issues for `akrindev/kepi-antar-lentera-blood`. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the default Matt Pocock triage label vocabulary. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
