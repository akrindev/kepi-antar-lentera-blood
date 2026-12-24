# ADR 0001: Blood owns simulation, browser owns presentation

Status: accepted for the prototypes

## Context

These prototypes test whether Blood is pleasant and fast enough for small browser games without hiding the work inside a JavaScript game engine.

## Decision

Blood compiled to WebAssembly owns game state transitions, physics, collisions, spawning, scoring, animation state, and production of the frame or scene description. The browser host stays thin and owns only platform concerns: input, canvas or WebGPU presentation, HUD, and sound.

In `2d/`, Blood writes an RGBA pixel buffer. In `3d/`, Blood writes per-primitive instance lists and WebGPU rasterizes them.

## Consequences

The boundary makes Blood's cost and ergonomics measurable. It also means ABI encoding, primitive geometry, shaders, and asset handling remain manual until a mature Blood game framework exists.
