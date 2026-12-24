export type GameScreen = 'loading' | 'menu' | 'playing' | 'paused';

export type GraphicsQuality = 'low' | 'balanced' | 'high';

export type TimeOfDayMode = 'morning' | 'afternoon' | 'evening' | 'night';

export type CameraMode = 'third-person' | 'first-person';

export type LocationId =
  | 'entrance'
  | 'town_square'
  | 'workshop'
  | 'candy_cane_street'
  | 'frozen_lake'
  | 'santas_landing'
  | 'santas_house'
  | 'museum';

export interface VillageLocationMeta {
  id: LocationId;
  name: string;
  subtitle: string;
  center: [number, number];
  radius: number;
}

export interface PresentData {
  id: string;
  label: string;
  locationId: LocationId;
  position: [number, number, number];
  wrapColor: string;
  ribbonColor: string;
  clue: string;
  unlockEntryId?: string;
}

export type InteractionKind =
  | 'present'
  | 'tree'
  | 'workshop_door'
  | 'lantern'
  | 'sleigh'
  | 'notice_board'
  | 'market_stall'
  | 'npc_santa'
  | 'npc_mrs_claus'
  | 'npc_elf'
  | 'reindeer_stable'
  | 'museum_exhibit'
  | 'museum_door'
  | 'santas_house_door'
  | 'north_pole_post'
  | 'mailbox'
  | 'toy_workbench'
  | 'reindeer_feed'
  | 'santas_desk'
  | 'wishing_bell';

export interface InteractableDef {
  id: string;
  kind: InteractionKind;
  prompt: string;
  position: [number, number, number];
  radius: number;
  title?: string;
  subtitle?: string;
  description?: string;
  presentId?: string;
  lanternGroup?: string;
  unlockEntryIds?: string[];
  npcKey?: string;
}

export interface BoxCollider {
  type: 'box';
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface CircleCollider {
  type: 'circle';
  id: string;
  x: number;
  z: number;
  radius: number;
}

export type Collider = BoxCollider | CircleCollider;

export interface AudioSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  ambientVolume: number;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  ambientEnabled: boolean;
}

export interface GraphicsSettings {
  quality: GraphicsQuality;
  shadowsEnabled: boolean;
  shadowResolution: 512 | 1024 | 2048;
  resolutionScale: number; // 0.65 - 1.5
  particleDensity: number; // 0.25 - 1.25
  effectsEnabled: boolean;
  viewDistance: number; // 110 - 220
  reducedMotion: boolean;
  timeOfDay: TimeOfDayMode;
  headBobEnabled: boolean;
}

export interface InfoModalContent {
  title: string;
  subtitle: string;
  body: string;
  badge?: string;
  entryId?: string;
}

export interface DialogueChoice {
  label: string;
  nextLines: string[];
  entryId?: string;
  action?: 'open_journal' | 'reveal_hint' | 'close';
}

export interface DialogueModalContent {
  speaker: string;
  role: string;
  lines: string[];
  entryId?: string;
  badge?: string;
  choices?: DialogueChoice[];
}

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'gold' | 'info' | 'celebration';
}

export type JournalTab =
  | 'discoveries'
  | 'encyclopedia'
  | 'timeline'
  | 'missions'
  | 'quiz'
  | 'achievements'
  | 'map';

export interface GraphicsPresetConfig {
  dpr: [number, number];
  shadows: boolean;
  shadowMapSize: 512 | 1024 | 2048;
  snowCount: number;
  fogFar: number;
  enableExtraLights: boolean;
  enableSparkles: boolean;
}

export const GRAPHICS_PRESETS: Record<GraphicsQuality, GraphicsPresetConfig> = {
  low: {
    dpr: [0.7, 0.9],
    shadows: false,
    shadowMapSize: 512,
    snowCount: 360,
    fogFar: 120,
    enableExtraLights: false,
    enableSparkles: false,
  },
  balanced: {
    dpr: [0.8, 1.0],
    shadows: true,
    shadowMapSize: 1024,
    snowCount: 720,
    fogFar: 155,
    enableExtraLights: false,
    enableSparkles: true,
  },
  high: {
    dpr: [1, 1.35],
    shadows: true,
    shadowMapSize: 2048,
    snowCount: 1400,
    fogFar: 190,
    enableExtraLights: true,
    enableSparkles: true,
  },
};

export function detectDefaultQuality(): GraphicsQuality {
  if (typeof window === 'undefined') return 'balanced';
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768;
  if (isMobile || mem <= 2 || cores <= 2) return 'low';
  return 'balanced';
}
