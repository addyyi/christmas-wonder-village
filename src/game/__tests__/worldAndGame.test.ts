import { beforeEach, describe, expect, it } from 'vitest';
import {
  PRESENTS_DATA,
  WORLD_HALF_SIZE,
  detectLocation,
  getTerrainHeight,
  resolveCameraPosition,
  resolveWorldCollisions,
} from '../worldData';
import { GRAPHICS_PRESETS } from '../types';
import { useGameStore } from '../store';

describe('worldData terrain & navigation', () => {
  it('returns flat ground height inside Town Square', () => {
    expect(Math.abs(getTerrainHeight(0, 0))).toBeLessThan(0.05);
    expect(Math.abs(getTerrainHeight(6, 6))).toBeLessThan(0.05);
  });

  it('keeps Santa’s Landing plateau elevated above Town Square', () => {
    expect(getTerrainHeight(36, -24)).toBeGreaterThan(1.0);
  });

  it('detects all five village locations plus entrance accurately', () => {
    expect(detectLocation(0, 0).id).toBe('town_square');
    expect(detectLocation(-35, -22).id).toBe('workshop');
    expect(detectLocation(25, 19).id).toBe('candy_cane_street');
    expect(detectLocation(-26, 25).id).toBe('frozen_lake');
    expect(detectLocation(36, -24).id).toBe('santas_landing');
    expect(detectLocation(0, 38).id).toBe('entrance');
  });
});

describe('worldData collisions & camera pullback (CWV-002)', () => {
  it('clamps player inside world boundaries', () => {
    const [x, z] = resolveWorldCollisions(999, -999, 0.55, false);
    expect(x).toBe(WORLD_HALF_SIZE);
    expect(z).toBe(-WORLD_HALF_SIZE);
  });

  it('prevents player from walking through central tree planter', () => {
    const [x, z] = resolveWorldCollisions(0.5, 0.5, 0.55, false);
    expect(Math.hypot(x, z)).toBeGreaterThanOrEqual(3.64);
  });

  it('blocks Workshop entrance when door closed and opens it when door open', () => {
    const [, zClosed] = resolveWorldCollisions(-35, -17.2, 0.55, false);
    expect(zClosed).toBeGreaterThan(-17.0);

    const [xOpen, zOpen] = resolveWorldCollisions(-35, -17.6, 0.55, true);
    expect(xOpen).toBeCloseTo(-35, 3);
    expect(zOpen).toBeCloseTo(-17.6, 3);
  });

  it('pulls camera inward when obstructed by Town Hall Clocktower collider', () => {
    const [cx, cz] = resolveCameraPosition(0, -18, 0, -24, false, 0.5);
    expect(cz).toBeGreaterThan(-19.2 - 0.5);
    expect(cx).toBeCloseTo(0, 3);
  });
});

describe('graphics presets (CWV-004)', () => {
  it('disables extra lights, high lights, and sparkles on LOW preset', () => {
    expect(GRAPHICS_PRESETS.low.enableExtraLights).toBe(false);
    expect(GRAPHICS_PRESETS.low.enableHighQualityLights).toBe(false);
    expect(GRAPHICS_PRESETS.low.enableSparkles).toBe(false);
    expect(GRAPHICS_PRESETS.low.shadows).toBe(false);
  });

  it('enables balanced extra lights & sparkles on BALANCED, and high lights on HIGH', () => {
    expect(GRAPHICS_PRESETS.balanced.enableExtraLights).toBe(true);
    expect(GRAPHICS_PRESETS.balanced.enableHighQualityLights).toBe(false);
    expect(GRAPHICS_PRESETS.balanced.enableSparkles).toBe(true);
    expect(GRAPHICS_PRESETS.high.enableHighQualityLights).toBe(true);
    expect(GRAPHICS_PRESETS.high.snowCount).toBeGreaterThan(GRAPHICS_PRESETS.balanced.snowCount);
  });
});

describe('five-present quest, tree ceremony, and settings store', () => {
  beforeEach(() => {
    useGameStore.getState().resetProgress();
  });

  it('contains exactly 5 unique presents across the village', () => {
    expect(PRESENTS_DATA.length).toBe(5);
    const ids = new Set(PRESENTS_DATA.map((p) => p.id));
    expect(ids.size).toBe(5);
  });

  it('prevents duplicate collection and locks tree ceremony until 5/5', () => {
    const store = useGameStore.getState();
    store.collectPresent(PRESENTS_DATA[0].id);
    store.collectPresent(PRESENTS_DATA[0].id);
    expect(useGameStore.getState().collectedPresentIds.length).toBe(1);

    store.triggerTreeCelebration();
    expect(useGameStore.getState().treeLit).toBe(false);

    PRESENTS_DATA.slice(1).forEach((p) => useGameStore.getState().collectPresent(p.id));
    expect(useGameStore.getState().collectedPresentIds.length).toBe(5);

    useGameStore.getState().triggerTreeCelebration();
    expect(useGameStore.getState().treeLit).toBe(true);
    expect(useGameStore.getState().treeCelebrationActive).toBe(true);
  });

  it('toggles workshop door, lanterns, graphics quality, and audio settings cleanly', () => {
    const store = useGameStore.getState();
    store.toggleWorkshopDoor();
    expect(useGameStore.getState().workshopDoorOpen).toBe(true);

    store.toggleLanternGroup('sq_se');
    expect(useGameStore.getState().toggledLanternIds).toContain('sq_se');
    store.toggleLanternGroup('sq_se');
    expect(useGameStore.getState().toggledLanternIds).not.toContain('sq_se');

    store.setGraphicsQuality('high');
    expect(useGameStore.getState().graphicsQuality).toBe('high');

    store.updateAudio({ musicEnabled: false, sfxVolume: 0.4 });
    expect(useGameStore.getState().audio.musicEnabled).toBe(false);
    expect(useGameStore.getState().audio.sfxVolume).toBe(0.4);
  });
});
