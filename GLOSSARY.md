# Glossary

**Kepi** — The player character, a small orange crab with large claws, stalk eyes, a cream belly, rosy cheeks, and a pale yellow star on the shell.

**Lentera bintang** — The glowing star lantern Kepi collects. Collecting one adds score, adds 2.5 seconds, and spawns the next lantern elsewhere.

**Ubur-ubur** — A drifting jellyfish hazard. Touching one costs Kepi one life and grants brief invulnerability.

**Tick** — One Blood simulation step. A tick receives input and elapsed time, updates game state, and produces either a pixel frame (`2d/`) or instance lists (`3d/`).

**Host** — The thin browser layer around the Blood Wasm module. It owns input, canvas or WebGPU presentation, HUD, and sound.

**Instance list** — The per-frame arrays Blood writes for WebGPU instancing, split by primitive type: sphere, box, cone, cylinder, and star.
