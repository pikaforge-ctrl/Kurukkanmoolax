import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {WaterSystem} from '../src/systems/water.js';
import * as world from '../src/world-layout.js';

test('Kurinji cascade clears the terrain and fades at the river banks', () => {
  const water = new WaterSystem(new Scene(), {water: {}}, world);
  water.buildBodies();
  const tile = water.tiles.find(m => m.userData.center.x === -5000 && m.userData.center.z === -3150);
  const {position, aDepth, aFlow} = tile.geometry.attributes;
  const rows = new Set();
  let banks = 0;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    if (Math.hypot(x + 5000, z + 3000) > 50) continue;
    const dist = world.waterInfo(x, z).distance;
    if (dist < -6) {
      assert.ok(position.getY(i) > world.terrainHeight(x,z) + 1);
      assert.ok(aDepth.getX(i) >= .069);
      if (x === -5000 && Math.abs(z + 3000) <= 20) {
        assert.ok(aFlow.getY(i) < 0);
        rows.add(z);
      }
    }
    if (dist > 1) {
      assert.ok(aDepth.getX(i) < .001);
      banks++;
    }
  }
  assert.equal(rows.size, 17);
  assert.ok(banks > 0);
});
