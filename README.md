# Kepi Antar Lentera — Blood prototypes

Two small browser-game prototypes that test [Blood](https://github.com/anomalyco/blood) as a game simulation layer compiled to WebAssembly.

Kepi, a small orange crab, collects star lanterns while avoiding jellyfish. Each lantern adds score and 2.5 seconds. Kepi has three lives.

## Prototypes

### `2d/` — Blood pixel buffer

Blood owns the game logic and draws every pixel of a 480×270 RGBA frame. The browser host only forwards input, copies the pixel buffer to a canvas, draws the HUD, and plays simple sounds.

![2D prototype](2d/screenshot.png)

Open `2d/dist/index.html` in a browser, or rebuild it:

```sh
cd 2d
./build.sh
```

### `3d/` — Blood simulation + WebGPU

Blood owns the 3D simulation, procedural animation, collisions, scoring, and per-frame instance lists. WebGPU rasterizes instanced spheres, boxes, cones, cylinders, and stars with lighting, fog, and a lantern point light. The JavaScript host owns primitive geometry, WGSL shaders, camera, input, HUD, and sound.

![3D WebGPU prototype](3d/screenshot.png)

Open `3d/dist/index.html` in a WebGPU-capable browser such as a recent desktop Chrome or Edge, or rebuild it:

```sh
cd 3d
./build.sh
```

## Controls

- Move: arrow keys or WASD
- Dash: Space while moving
- Restart: R
- Pause: P
- Touch devices: on-screen direction pad and dash button
- Fullscreen: the game fills the full viewport on desktop and mobile; use the layar penuh button, F key, or double-click for true fullscreen (with landscape lock where the browser allows it)

## Requirements

Building requires Blood 0.0.22, Clang, `wasm-ld`, and Python 3. The checked-in `dist/index.html` files are self-contained; the Blood WebAssembly module is embedded as base64.

The lagoon arena is wide (playable radius 40.9, three times the previous area) with a soft shore Kepi slides along. Movement uses damped steering and a spring heading: Kepi accelerates and brakes gradually, leans into turns, pitches with effort, and animates a tripod leg gait, counter-swinging claws, lagging eye stalks, lantern-tracking pupils, blinking, idle breathing, and squash on dash and hits.

The scene carries a dense detail pass (terrain bands, animated foam and water glints, 240 grass tufts, palm trees, flowers, rocks, starfish, clouds, and stone paths) and the WebGPU shader adds procedural normal detail, hemisphere ambient, fresnel rim, height fog, and a filmic tone curve. It is still instanced primitives, not an Unreal-class renderer with textured meshes, shadow maps, and post-processing.

## Findings so far

- The 2D Wasm module is about 10 KB. A 600-frame Node run averaged about 2.38 ms per tick including full-frame software rendering.
- The 3D Wasm module is about 16 KB. Blood emits 1,053 instances in the normal scene and averaged about 0.030 ms per tick in Node.
- Blood works well here as a compact simulation and scene-building layer.
- Browser ABI, state encoding, primitive drawing, asset pipeline, skeletal animation, shadow maps, and WebGL fallback are still manual. These are prototypes, not a production game framework.

## Agent skills

This repo is configured for the Matt Pocock engineering skills. See `AGENTS.md`, `GLOSSARY.md`, and `docs/agents/`.
