export type GameScreen = 'loading' | 'menu' | 'playing' | 'paused';

export type GraphicsQuality = 'low' | 'balanced' | 'high';

export type LocationId =
  | 'entrance'
  | 'town_square'
  | 'workshop'
  | 'candy_cane_street'
  | 'frozen_lake'
  | 'santas_landing';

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
}

export type InteractionKind =
  | 'present'
  | 'tree'
  | 'workshop_door'
  | 'lantern'
  | 'sleigh'
  | 'notice_board'
  | 'market_stall';

export interface InteractableDef {
  id: string;
  kind: InteractionKind;
  prompt: string;
  position: [number, number, number];
  radius: number;
  title?: string;
  description?: string;
  presentId?: string;
  lanternGroup?: string;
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
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export interface InfoModalContent {
  title: string;
  subtitle: string;
  body: string;
}

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'gold' | 'info' | 'celebration';
}

export interface GraphicsPresetConfig {
  dpr: [number, number];
  shadows: boolean;
  shadowMapSize: number;
  snowCount: number;
  fogFar: number;
  enableExtraLights: boolean;
  enableHighQualityLights: boolean;
  enableSparkles: boolean;
}

export const GRAPHICS_PRESETS: Record<GraphicsQuality, GraphicsPresetConfig> = {
  low: {
    dpr: [0.75, 1],
    shadows: false,
    shadowMapSize: 512,
    snowCount: 450,
    fogFar: 135,
    enableExtraLights: false,
    enableHighQualityLights: false,
    enableSparkles: false,
  },
  balanced: {
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    snowCount: 1100,
    fogFar: 165,
    enableExtraLights: true,
    enableHighQualityLights: false,
    enableSparkles: true,
  },
  high: {
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    snowCount: 2000,
    fogFar: 190,
    enableExtraLights: true,
    enableHighQualityLights: true,
    enableSparkles: true,
  },
};
