const test = require('node:test');
const assert = require('node:assert');
const { simulateProjectile } = require('./sim.js');

test('45° gives max range ~ v0²/g', () => {
  const r = simulateProjectile(20, 45, 9.81);
  assert.ok(Math.abs(r.range - 40.77) < 0.5);
});
test('90° has zero range', () => {
  assert.ok(Math.abs(simulateProjectile(20, 90, 9.81).range) < 1e-9);
});
test('flight time = 2*v0*sin/g', () => {
  const r = simulateProjectile(20, 30, 9.81);
  assert.ok(Math.abs(r.flightTime - 2 * 20 * Math.sin(Math.PI / 6) / 9.81) < 1e-9);
});