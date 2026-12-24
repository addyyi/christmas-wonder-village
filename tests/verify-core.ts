import assert from 'node:assert/strict';
import {
  PRESENTS_DATA,
  VILLAGE_LOCATIONS,
  WORLD_HALF_SIZE,
  getTerrainHeight,
  resolveWorldCollisions,
} from '../src/game/worldData';
import {
  DEFAULT_PROGRESS,
  InMemoryProgressAdapter,
  PERSISTENCE_VERSION,
  sanitizeProgress,
} from '../src/game/persistence';
import {
  ALL_ENCYCLOPEDIA_ENTRIES,
  QUIZ_QUESTIONS,
  VILLAGE_MISSIONS,
  ACHIEVEMENTS,
} from '../src/game/encyclopedia';

// 1. Five-Gift Mission Integrity
assert.equal(PRESENTS_DATA.length, 5, 'Must preserve exactly 5 required gifts');
const giftIds = new Set(PRESENTS_DATA.map((p) => p.id));
assert.equal(giftIds.size, 5, 'All 5 gift IDs must be unique');
const locIds = new Set(VILLAGE_LOCATIONS.map((l) => l.id));
for (const gift of PRESENTS_DATA) {
  assert.ok(locIds.has(gift.locationId), `Gift ${gift.id} locationId must exist`);
  assert.ok(Math.abs(gift.position[0]) <= WORLD_HALF_SIZE, `Gift ${gift.id} X inside bounds`);
  assert.ok(Math.abs(gift.position[2]) <= WORLD_HALF_SIZE, `Gift ${gift.id} Z inside bounds`);
  assert.ok(Number.isFinite(gift.position[1]), `Gift ${gift.id} Y must be finite`);
  assert.ok(gift.clue.trim().length > 10, `Gift ${gift.id} must have a clue`);
}
console.log('✓ Five-gift mission integrity passed (5 unique gifts, valid coords & clues)');

// 2. Terrain Height & World Bounds / Door Collisions
for (const loc of VILLAGE_LOCATIONS) {
  const h = getTerrainHeight(loc.center[0], loc.center[1]);
  assert.ok(Number.isFinite(h), `Terrain height at ${loc.id} must be finite`);
}
const [bx, bz] = resolveWorldCollisions(999, -999, 0.55, false, false, false);
assert.equal(bx, WORLD_HALF_SIZE, 'Player X must clamp to WORLD_HALF_SIZE');
assert.equal(bz, -WORLD_HALF_SIZE, 'Player Z must clamp to -WORLD_HALF_SIZE');

// Workshop door closed blocks, open allows passage
const [, closedWsZ] = resolveWorldCollisions(-35, -17.6, 0.55, false, false, false);
assert.ok(closedWsZ !== -17.6, 'Closed workshop door should push player out');
const [, openWsZ] = resolveWorldCollisions(-35, -17.6, 0.55, true, false, false);
assert.equal(openWsZ, -17.6, 'Open workshop door should allow passage');
console.log('✓ Terrain, world bounds, and door collision checks passed');

// 3. Persistence v2 -> v3 Migration & Corruption Safety
assert.equal(PERSISTENCE_VERSION, 3);
const migrated = sanitizeProgress({
  version: 2,
  collectedPresentIds: ['present_square', 'present_square', 'present_lake'],
  treeLit: false,
  workshopDoorOpen: true,
  visitedLocationIds: [],
  unlockedEntryIds: [],
});
assert.equal(migrated.version, 3);
assert.deepEqual(migrated.collectedPresentIds, ['present_square', 'present_lake'], 'Duplicates removed');
assert.equal(migrated.cameraMode, 'third-person', 'Missing cameraMode defaults cleanly');
assert.equal(migrated.headBobEnabled, true, 'Missing headBobEnabled defaults to true');
assert.equal(migrated.toysCrafted, 0, 'Missing toysCrafted defaults to 0');
assert.equal(migrated.reindeerFed, 0, 'Missing reindeerFed defaults to 0');
assert.deepEqual(migrated.visitedLocationIds, ['entrance']);
assert.deepEqual(migrated.unlockedEntryIds, ['what_is_christmas']);

const corrupted = sanitizeProgress('not-an-object');
assert.deepEqual(corrupted, DEFAULT_PROGRESS, 'Corrupted payload falls back safely');

const clamped = sanitizeProgress({ toysCrafted: 9999, reindeerFed: -5, cameraMode: 'invalid' });
assert.equal(clamped.toysCrafted, 100);
assert.equal(clamped.reindeerFed, 0);
assert.equal(clamped.cameraMode, 'third-person');

async function testAdapter() {
  const adapter = new InMemoryProgressAdapter();
  await adapter.save({
    ...DEFAULT_PROGRESS,
    collectedPresentIds: ['present_square', 'present_candy'],
    cameraMode: 'first-person',
    toysCrafted: 2,
  });
  const loaded = await adapter.load();
  assert.ok(loaded);
  assert.equal(loaded.collectedPresentIds.length, 2);
  assert.equal(loaded.cameraMode, 'first-person');
  assert.equal(loaded.toysCrafted, 2);
  await adapter.reset();
  const afterReset = await adapter.load();
  assert.equal(afterReset?.collectedPresentIds.length, 0);
  assert.equal(afterReset?.cameraMode, 'third-person');
  console.log('✓ Persistence v3 migration, validation, and adapter tests passed');

  // 4. Encyclopedia, Quizzes, Missions & Achievements Integrity
  const validClasses = new Set([
    'DOCUMENTED_HISTORY',
    'RELIGIOUS_TRADITION',
    'FOLKLORE_LEGEND',
    'MODERN_CULTURAL_TRADITION',
    'FICTIONAL_MYTHOLOGY',
  ]);
  for (const entry of ALL_ENCYCLOPEDIA_ENTRIES) {
    assert.ok(validClasses.has(entry.evidenceClass), `Entry ${entry.id} has valid evidence class`);
    assert.ok(entry.sources.length >= 1, `Entry ${entry.id} must cite at least one source`);
  }
  for (const q of QUIZ_QUESTIONS) {
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Quiz ${q.id} valid index`);
  }
  assert.ok(VILLAGE_MISSIONS.length >= 7, 'Includes main, side, and simulator missions');
  assert.ok(ACHIEVEMENTS.length >= 10, 'Includes simulator achievements');
  console.log(
    `✓ Encyclopedia (${ALL_ENCYCLOPEDIA_ENTRIES.length} entries), Quizzes (${QUIZ_QUESTIONS.length}), Missions (${VILLAGE_MISSIONS.length}), and Achievements (${ACHIEVEMENTS.length}) verified`
  );
  console.log('\nALL CORE UNIT TESTS PASSED!');
}

void testAdapter();
