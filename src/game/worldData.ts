import {
  Collider,
  PresentData,
  VillageLocationMeta,
} from './types';

export const WORLD_HALF_SIZE = 62;
export const WATER_LEVEL = -0.35;

/** Deterministic pseudo-random helper for repeatable environment layout */
export function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Distance to the Frozen Lake ellipse */
export function getLakeSignedDist(x: number, z: number): number {
  const dx = (x + 28) / 14.5;
  const dz = (z - 25) / 11.2;
  return Math.sqrt(dx * dx + dz * dz) - 1;
}

/** Distance to the meandering creek running past Santa's Workshop down to Frozen Lake */
export function getCreekDist(x: number, z: number): number {
  const cx = -23 + Math.sin(z * 0.08) * 3.5;
  if (z > 20 || z < -58) return 99;
  return Math.abs(x - cx) - 2.6;
}

/** Single source of truth for playable terrain height */
export function getTerrainHeight(x: number, z: number): number {
  // Gentle alpine undulation
  let h =
    Math.sin(x * 0.045) * Math.cos(z * 0.042) * 0.85 +
    Math.sin(x * 0.11 + 1.2) * Math.sin(z * 0.09) * 0.22;

  // Flatten Town Square (0, 0)
  const distSquare = Math.hypot(x, z);
  const flatSquare = 1 - smoothstep(14, 24, distSquare);
  h *= 1 - flatSquare;

  // Flatten Entrance Road (x ~ 0, z from 12 to 48)
  const roadSouthMask =
    (1 - smoothstep(4.5, 9.5, Math.abs(x))) *
    smoothstep(8, 14, z) *
    (1 - smoothstep(46, 56, z));
  h *= 1 - roadSouthMask;

  // Flatten Clocktower Hall zone (0, -24)
  const distHall = Math.hypot(x, z + 24);
  h *= 1 - (1 - smoothstep(8, 15, distHall));

  // Flatten Christmas History Museum zone (17.5, -24.5)
  const distMuseum = Math.hypot(x - 17.5, z + 24.5);
  const flatMuseum = 1 - smoothstep(8.5, 14.5, distMuseum);
  h *= 1 - flatMuseum;

  // Flatten Santa's House terrace (35, -2)
  const distHouse = Math.hypot(x - 35, z + 2);
  const flatHouse = 1 - smoothstep(9.0, 15.5, distHouse);
  h = h * (1 - flatHouse) + 0.12 * flatHouse;

  // Flatten Candy Cane Street around (26, 20)
  const distCandy = Math.hypot((x - 24) * 0.85, (z - 19) * 0.72);
  h *= 1 - (1 - smoothstep(12, 21, distCandy));

  // Flatten Santa's Workshop plateau (-35, -22)
  const distWorkshop = Math.hypot(x + 35, z + 22);
  const flatWorkshop = 1 - smoothstep(11, 18, distWorkshop);
  h = h * (1 - flatWorkshop) + 0.25 * flatWorkshop;

  // Elevate Santa's Landing gently (36, -24)
  const distLanding = Math.hypot(x - 36, z + 24);
  const landingPlateau = 1 - smoothstep(13, 24, distLanding);
  h = h * (1 - landingPlateau) + 1.35 * landingPlateau;

  // Frozen Lake depression (-28, 25)
  const lakeD = getLakeSignedDist(x, z);
  if (lakeD < 0.35) {
    const t = 1 - smoothstep(-0.35, 0.35, lakeD);
    h = h * (1 - t) + -0.9 * t;
  }

  // Creek channel depression (west side)
  const creekD = getCreekDist(x, z);
  if (creekD < 2.2) {
    const t = 1 - smoothstep(-0.6, 2.2, creekD);
    h = Math.min(h, h * (1 - t) + -0.82 * t);
  }

  // Gentle valley bowl rise outside village radius
  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > 48) {
    h += smoothstep(48, 86, edgeDist) * 14;
  }

  return h;
}

/** Check whether a world point is on the main cobblestone / packed-snow road network */
export function getRoadFactor(x: number, z: number): number {
  let factor = 0;

  // Town Square ring plaza
  const r = Math.hypot(x, z);
  if (r > 3.2 && r < 14.5) {
    const ring = (1 - smoothstep(11.8, 14.5, r)) * smoothstep(3.0, 4.2, r);
    factor = Math.max(factor, ring);
  }

  // Entrance road straight north-south (x ~ 0, z in [10, 50])
  if (z > 9 && z < 52) {
    const entrance = (1 - smoothstep(2.4, 3.9, Math.abs(x))) * (1 - smoothstep(48, 52, z));
    factor = Math.max(factor, entrance);
  }

  // Road to Clocktower (x ~ 0, z in [-20, -10])
  if (z < -9 && z > -22) {
    factor = Math.max(factor, 1 - smoothstep(2.6, 4.1, Math.abs(x)));
  }

  // Path to Christmas History Museum (from (6, -12) to (17.5, -18.5))
  const mT = Math.max(0, Math.min(1, ((x - 6) * 11.5 + (z + 12) * -6.5) / (11.5 * 11.5 + 6.5 * 6.5)));
  const mX = 6 + 11.5 * mT;
  const mZ = -12 - 6.5 * mT;
  factor = Math.max(factor, 1 - smoothstep(1.9, 3.1, Math.hypot(x - mX, z - mZ)));

  // Path to Santa's House (from (13, -1) to (30, -2))
  const shT = Math.max(0, Math.min(1, ((x - 13) * 17 + (z + 1) * -1) / (289 + 1)));
  const shX = 13 + 17 * shT;
  const shZ = -1 - 1 * shT;
  factor = Math.max(factor, 1 - smoothstep(1.9, 3.1, Math.hypot(x - shX, z - shZ)));

  // Road to Candy Cane Street (from (9, 6) curving to (26, 26))
  const ccT = Math.max(0, Math.min(1, ((x - 8) * 19 + (z - 5) * 23) / (19 * 19 + 23 * 23)));
  const ccX = 8 + 19 * ccT + Math.sin(ccT * Math.PI) * 3.5;
  const ccZ = 5 + 23 * ccT;
  const ccDist = Math.hypot(x - ccX, z - ccZ);
  factor = Math.max(factor, 1 - smoothstep(2.5, 4.0, ccDist));

  // Road to Frozen Lake (from (-8, 8) to (-16, 21))
  const lkT = Math.max(0, Math.min(1, ((x + 8) * -9 + (z - 8) * 14) / (81 + 196)));
  const lkX = -8 - 9 * lkT;
  const lkZ = 8 + 14 * lkT;
  factor = Math.max(factor, 1 - smoothstep(2.1, 3.4, Math.hypot(x - lkX, z - lkZ)));

  // Path to Santa's Workshop (from (-10, -4) to (-31, -15))
  const wsT = Math.max(0, Math.min(1, ((x + 10) * -22 + (z + 4) * -12) / (484 + 144)));
  const wsX = -10 - 22 * wsT;
  const wsZ = -4 - 12 * wsT;
  factor = Math.max(factor, 1 - smoothstep(2.0, 3.3, Math.hypot(x - wsX, z - wsZ)));

  // Path to Santa's Landing (from (10, -6) to (30, -21))
  const slT = Math.max(0, Math.min(1, ((x - 10) * 21 + (z + 6) * -16) / (441 + 256)));
  const slX = 10 + 21 * slT;
  const slZ = -6 - 16 * slT;
  factor = Math.max(factor, 1 - smoothstep(2.1, 3.5, Math.hypot(x - slX, z - slZ)));

  return Math.max(0, Math.min(1, factor));
}

export const VILLAGE_LOCATIONS: VillageLocationMeta[] = [
  {
    id: 'town_square',
    name: 'CHRISTMAS TOWN SQUARE',
    subtitle: 'WONDER VILLAGE',
    center: [0, 0],
    radius: 17,
  },
  {
    id: 'museum',
    name: 'CHRISTMAS HISTORY MUSEUM',
    subtitle: 'HERITAGE HALL',
    center: [17.5, -24.5],
    radius: 10.5,
  },
  {
    id: 'santas_house',
    name: "SANTA'S RESIDENCE",
    subtitle: 'EAST HEARTH RIDGE',
    center: [35, -2],
    radius: 11,
  },
  {
    id: 'workshop',
    name: "SANTA'S WORKSHOP",
    subtitle: 'NORTHWEST CREEK',
    center: [-35, -22],
    radius: 16,
  },
  {
    id: 'candy_cane_street',
    name: 'CANDY CANE STREET',
    subtitle: 'ALPINE MARKET LANE',
    center: [25, 19],
    radius: 16,
  },
  {
    id: 'frozen_lake',
    name: 'FROZEN LAKE',
    subtitle: 'SOUTHWEST SHORE',
    center: [-26, 25],
    radius: 18,
  },
  {
    id: 'santas_landing',
    name: "SANTA'S LANDING",
    subtitle: 'REINDEER RIDGE',
    center: [36, -24],
    radius: 16,
  },
  {
    id: 'entrance',
    name: 'VILLAGE ENTRANCE',
    subtitle: 'WONDER VILLAGE',
    center: [0, 38],
    radius: 14,
  },
];

export function detectLocation(x: number, z: number): VillageLocationMeta {
  let closest = VILLAGE_LOCATIONS[0];
  let bestScore = Infinity;
  for (const loc of VILLAGE_LOCATIONS) {
    const d = Math.hypot(x - loc.center[0], z - loc.center[1]);
    if (d < loc.radius && d < bestScore) {
      bestScore = d;
      closest = loc;
    }
  }
  return closest;
}

/** Five unique hidden presents around the five main village locations */
export const PRESENTS_DATA: PresentData[] = [
  {
    id: 'present_square',
    label: 'Town Square Gift',
    locationId: 'town_square',
    position: [5.8, getTerrainHeight(5.8, -14.8), -14.8],
    wrapColor: '#8d242a',
    ribbonColor: '#d8b467',
    clue: 'Resting beside the Clocktower Hall steps.',
    unlockEntryId: 'christmas_tree_history',
  },
  {
    id: 'present_candy',
    label: 'Market Lane Gift',
    locationId: 'candy_cane_street',
    position: [28.5, getTerrainHeight(28.5, 16.5), 16.5],
    wrapColor: '#234a39',
    ribbonColor: '#e0be72',
    clue: 'Tucked next to the festive bakery stall.',
    unlockEntryId: 'candy_cane_history',
  },
  {
    id: 'present_lake',
    label: 'Lakeside Gift',
    locationId: 'frozen_lake',
    position: [-19.2, 0.25, 29.0],
    wrapColor: '#27476d',
    ribbonColor: '#dce6f0',
    clue: 'Waiting on the lantern-lit frozen lake pier.',
    unlockEntryId: 'carols_silent_night',
  },
  {
    id: 'present_workshop',
    label: 'Workshop Gift',
    locationId: 'workshop',
    position: [-37.6, getTerrainHeight(-35, -22) + 0.16, -23.0],
    wrapColor: '#6f2e49',
    ribbonColor: '#e3c072',
    clue: 'Beside the roaring hearth inside Santa’s Workshop.',
    unlockEntryId: 'santa_elves_lore',
  },
  {
    id: 'present_landing',
    label: 'Sleigh Ridge Gift',
    locationId: 'santas_landing',
    position: [31.5, getTerrainHeight(31.5, -21.0), -21.0],
    wrapColor: '#b48a3e',
    ribbonColor: '#7c2529',
    clue: 'Placed by the launch ramp near Santa’s sleigh.',
    unlockEntryId: 'rudolph_origin',
  },
];

/** Player spawn near the village entrance looking north straight down the road at the Christmas tree */
export const PLAYER_SPAWN: [number, number, number] = [0, getTerrainHeight(0, 34), 34];

/** Static collision shapes preventing clipping into buildings, tree planter, cliffs, etc. */
export const WORLD_COLLIDERS: Collider[] = [
  // Central Christmas Tree stone planter
  { type: 'circle', id: 'tree_planter', x: 0, z: 0, radius: 3.1 },

  // Town Hall Clocktower (0, -24)
  { type: 'box', id: 'clocktower_hall', minX: -9.5, maxX: 9.5, minZ: -29.0, maxZ: -19.2 },

  // Christmas History Museum (17.5, -24.5) — hollow walkable gallery, doorway centered on +Z
  { type: 'box', id: 'museum_back', minX: 13.0, maxX: 22.0, minZ: -28.0, maxZ: -27.2 },
  { type: 'box', id: 'museum_left', minX: 13.0, maxX: 13.6, minZ: -27.6, maxZ: -21.2 },
  { type: 'box', id: 'museum_right', minX: 21.4, maxX: 22.0, minZ: -27.6, maxZ: -21.2 },
  { type: 'box', id: 'museum_front_l', minX: 13.0, maxX: 16.2, minZ: -21.8, maxZ: -21.0 },
  { type: 'box', id: 'museum_front_r', minX: 18.8, maxX: 22.0, minZ: -21.8, maxZ: -21.0 },

  // Santa's House (35, -2) — hollow walkable residence, doorway centered on -X (z = -2)
  { type: 'box', id: 'house_back', minX: 37.8, maxX: 38.6, minZ: -5.9, maxZ: 1.9 },
  { type: 'box', id: 'house_north', minX: 31.6, maxX: 38.4, minZ: -6.0, maxZ: -5.3 },
  { type: 'box', id: 'house_south', minX: 31.6, maxX: 38.4, minZ: 1.3, maxZ: 2.0 },
  { type: 'box', id: 'house_front_n', minX: 31.5, maxX: 32.2, minZ: -6.0, maxZ: -3.1 },
  { type: 'box', id: 'house_front_s', minX: 31.5, maxX: 32.2, minZ: -0.9, maxZ: 2.0 },

  // Town Square flanking alpine houses
  { type: 'box', id: 'sq_house_w1', minX: -20.5, maxX: -12.5, minZ: -9.5, maxZ: -1.5 },
  { type: 'box', id: 'sq_house_w2', minX: -20.0, maxX: -12.5, minZ: 4.5, maxZ: 12.0 },
  { type: 'box', id: 'sq_house_e1', minX: 12.5, maxX: 20.5, minZ: -10.0, maxZ: -2.0 },
  { type: 'box', id: 'sq_house_e2', minX: 13.0, maxX: 21.0, minZ: 2.5, maxZ: 10.0 },

  // Entrance cottages
  { type: 'box', id: 'ent_house_w', minX: -15.5, maxX: -7.5, minZ: 24.5, maxZ: 32.5 },
  { type: 'box', id: 'ent_house_e', minX: 7.5, maxX: 15.5, minZ: 24.5, maxZ: 32.5 },

  // Entrance archway stone plinths
  { type: 'box', id: 'arch_pillar_w', minX: -5.2, maxX: -3.6, minZ: 40.6, maxZ: 42.4 },
  { type: 'box', id: 'arch_pillar_e', minX: 3.6, maxX: 5.2, minZ: 40.6, maxZ: 42.4 },

  // Santa's Workshop walls (center -35, -22, doorway open on +Z facing +Z!)
  { type: 'box', id: 'ws_back', minX: -41.0, maxX: -29.0, minZ: -27.2, maxZ: -25.8 },
  { type: 'box', id: 'ws_left', minX: -41.2, maxX: -39.8, minZ: -26.8, maxZ: -17.2 },
  { type: 'box', id: 'ws_right', minX: -30.2, maxX: -28.8, minZ: -26.8, maxZ: -17.2 },
  { type: 'box', id: 'ws_front_l', minX: -40.8, maxX: -36.9, minZ: -18.2, maxZ: -17.0 },
  { type: 'box', id: 'ws_front_r', minX: -33.1, maxX: -29.2, minZ: -18.2, maxZ: -17.0 },

  // Candy Cane Street houses
  { type: 'box', id: 'cc_house_1', minX: 28.0, maxX: 36.0, minZ: 8.5, maxZ: 15.8 },
  { type: 'box', id: 'cc_house_2', minX: 32.0, maxX: 40.0, minZ: 21.5, maxZ: 29.0 },
  { type: 'box', id: 'cc_house_3', minX: 11.5, maxX: 19.0, minZ: 16.5, maxZ: 23.8 },
  { type: 'box', id: 'cc_house_4', minX: 16.0, maxX: 23.5, minZ: 29.5, maxZ: 36.5 },

  // Frozen Lake boathouse (-41, 21)
  { type: 'box', id: 'lake_boathouse', minX: -45.5, maxX: -38.0, minZ: 16.5, maxZ: 24.5 },

  // Santa's Landing reindeer stable (42, -28)
  { type: 'box', id: 'reindeer_stable', minX: 37.5, maxX: 47.0, minZ: -33.0, maxZ: -24.5 },
  // Sleigh launch platform center
  { type: 'box', id: 'sleigh_body', minX: 27.6, maxX: 31.2, minZ: -26.5, maxZ: -23.0 },

  // Market stall footprints in Town Square
  { type: 'box', id: 'sq_stall_1', minX: -9.8, maxX: -6.8, minZ: -6.8, maxZ: -4.2 },
  { type: 'box', id: 'sq_stall_2', minX: 6.8, maxX: 9.8, minZ: -6.8, maxZ: -4.2 },
  { type: 'box', id: 'sq_stall_3', minX: -9.8, maxX: -6.8, minZ: 4.2, maxZ: 6.8 },
  { type: 'box', id: 'sq_stall_4', minX: 6.8, maxX: 9.8, minZ: 4.2, maxZ: 6.8 },
];

/** Resolve horizontal player position against world bounds, lake water edge, and static colliders */
export function resolveWorldCollisions(
  x: number,
  z: number,
  radius: number,
  workshopDoorOpen: boolean,
  museumDoorOpen = false,
  houseDoorOpen = false
): [number, number] {
  let nx = Math.max(-WORLD_HALF_SIZE, Math.min(WORLD_HALF_SIZE, x));
  let nz = Math.max(-WORLD_HALF_SIZE, Math.min(WORLD_HALF_SIZE, z));

  const resolveBox = (b: { minX: number; maxX: number; minZ: number; maxZ: number }) => {
    const closestX = Math.max(b.minX, Math.min(nx, b.maxX));
    const closestZ = Math.max(b.minZ, Math.min(nz, b.maxZ));
    const dx = nx - closestX;
    const dz = nz - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      if (distSq > 0.00001) {
        const d = Math.sqrt(distSq);
        const push = radius - d;
        nx += (dx / d) * push;
        nz += (dz / d) * push;
      } else {
        const dLeft = Math.abs(nx - b.minX);
        const dRight = Math.abs(b.maxX - nx);
        const dTop = Math.abs(nz - b.minZ);
        const dBottom = Math.abs(b.maxZ - nz);
        const m = Math.min(dLeft, dRight, dTop, dBottom);
        if (m === dLeft) nx = b.minX - radius;
        else if (m === dRight) nx = b.maxX + radius;
        else if (m === dTop) nz = b.minZ - radius;
        else nz = b.maxZ + radius;
      }
    }
  };

  for (const c of WORLD_COLLIDERS) {
    if (c.type === 'circle') {
      const dx = nx - c.x;
      const dz = nz - c.z;
      const minD = c.radius + radius;
      const distSq = dx * dx + dz * dz;
      if (distSq < minD * minD) {
        const d = Math.sqrt(distSq) || 0.001;
        nx = c.x + (dx / d) * minD;
        nz = c.z + (dz / d) * minD;
      }
    } else {
      resolveBox(c);
    }
  }

  // Closed door barriers
  if (!workshopDoorOpen) {
    resolveBox({ minX: -37.1, maxX: -32.9, minZ: -18.2, maxZ: -17.0 });
  }
  if (!museumDoorOpen) {
    resolveBox({ minX: 16.2, maxX: 18.8, minZ: -21.8, maxZ: -21.0 });
  }
  if (!houseDoorOpen) {
    resolveBox({ minX: 31.5, maxX: 32.2, minZ: -3.2, maxZ: -0.8 });
  }

  return [nx, nz];
}
