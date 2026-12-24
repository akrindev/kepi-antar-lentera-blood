import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const bytes = await readFile(new URL('./game.wasm', import.meta.url));
const { instance } = await WebAssembly.instantiate(bytes, {});
instance.exports.__wasm_call_ctors?.();
const ex = instance.exports;
const alloc = (n) => ex.blood_alloc(n * 4, 4);
const statePtr = alloc(64);
const bufs = [256, 128, 160, 192, 192].map((n) => alloc(n * 12));
const view = (ptr, n) => new Float32Array(ex.memory.buffer, ptr, n);
const tick = (input, dt = 16) => ex.tick3d(statePtr, 64, bufs[0], 256 * 12, bufs[1], 128 * 12, bufs[2], 160 * 12, bufs[3], 192 * 12, bufs[4], 192 * 12, input, dt);
const s = () => view(statePtr, 64);

tick(0);
assert.equal(s()[4], 3, 'starts with three lives');

// Acceleration is gradual, not instant.
tick(2);
const earlySpeed = Math.hypot(s()[8], s()[9]);
assert.ok(earlySpeed > 0 && earlySpeed < 2.5, `early speed should ease in, got ${earlySpeed}`);
for (let i = 0; i < 90; i++) tick(2);
const cruiseSpeed = Math.hypot(s()[8], s()[9]);
assert.ok(cruiseSpeed > 6, `cruise speed should build up, got ${cruiseSpeed}`);

// Wider arena: Kepi can travel well past the old 15.4 radius.
for (let i = 0; i < 600; i++) tick(2);
const radius = Math.hypot(s()[6], s()[7]);
assert.ok(radius > 20, `arena should allow radius > 20, got ${radius}`);
assert.ok(radius < 25, `arena boundary should still contain Kepi, got ${radius}`);

// Turning is gradual: heading must not snap in one frame.
tick(32);
const headingBefore = s()[10];
tick(2);
const headingDelta = Math.abs(s()[10] - headingBefore);
assert.ok(headingDelta > 0 && headingDelta < 0.35, `heading should turn smoothly, delta ${headingDelta}`);

// Gait phase advances while moving so legs can animate from distance travelled.
const gaitBefore = s()[45];
for (let i = 0; i < 30; i++) tick(4);
assert.ok(s()[45] > gaitBefore, 'gait phase should advance while moving');

// Instance output stays finite.
const total = tick(4);
assert.ok(total > 250, `expected a populated scene, got ${total} instances`);
for (const ptr of bufs) {
  for (const v of view(ptr, 256 * 12)) assert.ok(Number.isFinite(v), 'instance values must be finite');
}
console.log(`ok: early=${earlySpeed.toFixed(2)} cruise=${cruiseSpeed.toFixed(2)} radius=${radius.toFixed(2)} headingDelta=${headingDelta.toFixed(3)} instances=${total}`);
