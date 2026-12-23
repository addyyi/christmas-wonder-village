import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { audioEngine } from '../audio';
import { runtimeInput, useGameStore } from '../store';
import { InteractableDef } from '../types';
import { PRESENTS_DATA, getTerrainHeight } from '../worldData';

/**
 * Unified reusable proximity interaction system.
 * Detects the nearest interactive object every frame (zero React re-renders unless
 * the active prompt changes) and routes keyboard [E] or touch button presses.
 */
export function InteractionSystem() {
  const staticInteractables = useMemo<InteractableDef[]>(
    () => [
      {
        id: 'christmas_tree',
        kind: 'tree',
        prompt: 'LIGHT CHRISTMAS TREE',
        position: [0, 0, 0],
        radius: 5.8,
      },
      {
        id: 'workshop_door',
        kind: 'workshop_door',
        prompt: "OPEN SANTA'S WORKSHOP",
        position: [-35, getTerrainHeight(-35, -17.5), -17.5],
        radius: 3.6,
      },
      {
        id: 'santas_sleigh',
        kind: 'sleigh',
        prompt: "INSPECT SANTA'S SLEIGH",
        position: [29.4, getTerrainHeight(36, -24) + 1.0, -24.6],
        radius: 4.5,
        title: "Santa's Royal Sleigh",
        description:
          'Hand-crafted alpine oak trimmed in gilded brass scrollwork and tufted burgundy velvet. Four reindeer rest nearby in the stable, awaiting Christmas Eve departure.',
      },
      {
        id: 'notice_board',
        kind: 'notice_board',
        prompt: 'READ NOTICE BOARD',
        position: [-4.5, 0, 13.8],
        radius: 3.0,
        title: 'Wonder Village Notice',
        description:
          'Welcome, traveler! Five special Christmas presents have been tucked away across our village: Town Square, Candy Cane Street, Frozen Lake, Santa’s Workshop, and Santa’s Landing. Collect all five to unlock the Town Square Tree Lighting Ceremony!',
      },
      {
        id: 'candy_stall_info',
        kind: 'market_stall',
        prompt: 'VISIT MARKET STALL',
        position: [26.8, getTerrainHeight(26.8, 14.5), 14.5],
        radius: 3.2,
        title: 'Candy Cane Bakery Stall',
        description:
          'The scent of toasted cinnamon, spiced apple cider, and fresh ginger cookies fills the crisp winter air. Check just around the corner for a wrapped gift!',
      },
      {
        id: 'lantern_sq_sw',
        kind: 'lantern',
        prompt: 'TOGGLE LANTERN',
        position: [-5.2, 0, 10.6],
        radius: 2.3,
        lanternGroup: 'sq_sw',
      },
      {
        id: 'lantern_sq_se',
        kind: 'lantern',
        prompt: 'TOGGLE LANTERN',
        position: [5.2, 0, 10.6],
        radius: 2.3,
        lanternGroup: 'sq_se',
      },
    ],
    []
  );

  useEffect(() => {
    runtimeInput.interactHandler = () => {
      const store = useGameStore.getState();
      const target = store.activeInteractable;
      if (!target) return;

      switch (target.kind) {
        case 'present':
          if (target.presentId) {
            audioEngine.playPresentCollect();
            store.collectPresent(target.presentId);
          }
          break;
        case 'tree':
          if (store.collectedPresentIds.length >= PRESENTS_DATA.length && !store.treeLit) {
            audioEngine.playCelebration();
          } else {
            audioEngine.playInteract();
          }
          store.triggerTreeCelebration();
          break;
        case 'workshop_door':
          audioEngine.playInteract();
          store.toggleWorkshopDoor();
          break;
        case 'lantern':
          if (target.lanternGroup) {
            audioEngine.playInteract();
            store.toggleLanternGroup(target.lanternGroup);
          }
          break;
        case 'sleigh':
        case 'notice_board':
        case 'market_stall':
          audioEngine.playInteract();
          store.setInfoModal({
            title: target.title ?? 'Village Discovery',
            subtitle: 'WONDER VILLAGE',
            body: target.description ?? '',
          });
          break;
      }
    };
    return () => {
      runtimeInput.interactHandler = null;
    };
  }, []);

  useFrame(() => {
    const store = useGameStore.getState();
    if (store.screen !== 'playing' || store.infoModal) {
      store.setActiveInteractable(null);
      return;
    }

    const px = runtimeInput.playerX;
    const pz = runtimeInput.playerZ;

    let best: InteractableDef | null = null;
    let bestDist = Infinity;

    // Uncollected presents
    for (const p of PRESENTS_DATA) {
      if (store.collectedPresentIds.includes(p.id)) continue;
      const d = Math.hypot(px - p.position[0], pz - p.position[2]);
      if (d < 2.8 && d < bestDist) {
        bestDist = d;
        best = {
          id: p.id,
          kind: 'present',
          prompt: `COLLECT ${p.label.toUpperCase()}`,
          position: p.position,
          radius: 2.8,
          presentId: p.id,
        };
      }
    }

    // Static village interactions
    for (const item of staticInteractables) {
      if (item.kind === 'tree' && store.treeLit) continue;
      const d = Math.hypot(px - item.position[0], pz - item.position[2]);
      if (d < item.radius && d < bestDist) {
        bestDist = d;
        if (item.kind === 'tree') {
          const ready = store.collectedPresentIds.length >= PRESENTS_DATA.length;
          best = {
            ...item,
            prompt: ready
              ? 'LIGHT CHRISTMAS TREE'
              : `TREE CEREMONY (${store.collectedPresentIds.length}/${PRESENTS_DATA.length} PRESENTS)`,
          };
        } else if (item.kind === 'workshop_door') {
          best = {
            ...item,
            prompt: store.workshopDoorOpen
              ? "CLOSE WORKSHOP DOORS"
              : "ENTER SANTA'S WORKSHOP",
          };
        } else {
          best = item;
        }
      }
    }

    store.setActiveInteractable(best);
  });

  return null;
}
