import test from 'node:test';
import assert from 'node:assert/strict';
import {insideVehicleYard} from '../src/systems/veg-place.js';

test('vehicle yard excludes vegetation across both rows and the six-metre verge', () => {
  const yard = {cx: 509, cz: -283, hw: 46, hd: 15};
  for (const dx of [-52, -46, 0, 46, 52]) {
    for (const dz of [-21, -15, 0, 15, 21]) {
      assert.ok(insideVehicleYard(yard, yard.cx + dx, yard.cz + dz));
    }
  }
  assert.equal(insideVehicleYard(yard, yard.cx + 53, yard.cz), false);
  assert.equal(insideVehicleYard(yard, yard.cx, yard.cz - 22), false);
  assert.equal(insideVehicleYard(null, 0, 0), false);
});
