import test from 'node:test';
import assert from 'node:assert/strict';
import {alignLandmarks} from '../src/systems/arrival.js';
import {buildTownHeadless} from './support/build-town.mjs';

test('mission markers follow all four generated entrances without moving other landmarks', () => {
  const {town,L} = buildTownHeadless();
  const markers = L.landmarks.map(m => ({...m}));
  alignLandmarks(markers,town.landmarkRecs);
  const changed = markers.filter((m,i) => m.x !== L.landmarks[i].x || m.z !== L.landmarks[i].z);
  assert.equal(changed.length,4);
  for (const [i,key] of ['college','hotel','padma','calicut'].entries()) {
    const {door} = town.landmarkRecs[key];
    assert.equal(changed[i].x,door.x);
    assert.equal(changed[i].z,door.z);
  }
});
