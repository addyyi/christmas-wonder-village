import { AudioSettings, CameraMode, GraphicsQuality, TimeOfDayMode } from './types';

/**
 * Cloud-safe persistence abstraction.
 *
 * Per the existing project's Cloud-Only Development architecture, this app
 * does NOT write game progress to browser localStorage or IndexedDB.
 * Progress lives safely in memory behind this versioned, validated adapter
 * so a cloud backend (e.g., Firestore / REST API) can be attached later
 * without touching gameplay code.
 */
export interface PersistedProgress {
  version: number;
  collectedPresentIds: string[];
  treeLit: boolean;
  workshopDoorOpen: boolean;
  museumDoorOpen: boolean;
  houseDoorOpen: boolean;
  toggledLanternIds: string[];
  visitedLocationIds: string[];
  unlockedEntryIds: string[];
  savedEntryIds: string[];
  metNpcIds: string[];
  inspectedExhibitIds: string[];
  quizAnsweredCorrectIds: string[];
  unlockedAchievementIds: string[];
  toysCrafted: number;
  reindeerFed: number;
  deskInspected: boolean;
  bellRungCount: number;
  revealedGiftHintIds: string[];
  cameraMode: CameraMode;
  headBobEnabled: boolean;
  showGiftHintsOnMap: boolean;
  graphicsQuality?: GraphicsQuality;
  timeOfDay?: TimeOfDayMode;
  audio?: Partial<AudioSettings>;
}

export interface ProgressPersistenceAdapter {
  readonly mode: 'in-memory' | 'cloud';
  load(): Promise<PersistedProgress | null>;
  save(progress: PersistedProgress): Promise<void>;
  reset(): Promise<void>;
}

export const PERSISTENCE_VERSION = 3;

export const DEFAULT_PROGRESS: PersistedProgress = {
  version: PERSISTENCE_VERSION,
  collectedPresentIds: [],
  treeLit: false,
  workshopDoorOpen: false,
  museumDoorOpen: false,
  houseDoorOpen: false,
  toggledLanternIds: [],
  visitedLocationIds: ['entrance'],
  unlockedEntryIds: ['what_is_christmas'],
  savedEntryIds: [],
  metNpcIds: [],
  inspectedExhibitIds: [],
  quizAnsweredCorrectIds: [],
  unlockedAchievementIds: [],
  toysCrafted: 0,
  reindeerFed: 0,
  deskInspected: false,
  bellRungCount: 0,
  revealedGiftHintIds: [],
  cameraMode: 'third-person',
  headBobEnabled: true,
  showGiftHintsOnMap: false,
};

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(new Set(val.filter((item): item is string => typeof item === 'string' && item.length <= 80)));
}

function sanitizeCount(val: unknown, max: number): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(max, Math.floor(val)));
}

/** Validates and migrates potentially partial or corrupted progress payloads safely (v2 -> v3) */
export function sanitizeProgress(raw: unknown): PersistedProgress {
  if (!raw || typeof raw !== 'object') {
    return cloneProgress(DEFAULT_PROGRESS);
  }
  const obj = raw as Record<string, unknown>;
  const validQualities: GraphicsQuality[] = ['low', 'balanced', 'high'];
  const validTimes: TimeOfDayMode[] = ['morning', 'afternoon', 'evening', 'night'];
  const validCameras: CameraMode[] = ['third-person', 'first-person'];
  const visited = sanitizeStringArray(obj.visitedLocationIds);
  const unlocked = sanitizeStringArray(obj.unlockedEntryIds);

  return {
    version: PERSISTENCE_VERSION,
    collectedPresentIds: sanitizeStringArray(obj.collectedPresentIds),
    treeLit: Boolean(obj.treeLit),
    workshopDoorOpen: Boolean(obj.workshopDoorOpen),
    museumDoorOpen: Boolean(obj.museumDoorOpen),
    houseDoorOpen: Boolean(obj.houseDoorOpen),
    toggledLanternIds: sanitizeStringArray(obj.toggledLanternIds),
    visitedLocationIds: visited.length ? visited : ['entrance'],
    unlockedEntryIds: unlocked.length ? unlocked : ['what_is_christmas'],
    savedEntryIds: sanitizeStringArray(obj.savedEntryIds),
    metNpcIds: sanitizeStringArray(obj.metNpcIds),
    inspectedExhibitIds: sanitizeStringArray(obj.inspectedExhibitIds),
    quizAnsweredCorrectIds: sanitizeStringArray(obj.quizAnsweredCorrectIds),
    unlockedAchievementIds: sanitizeStringArray(obj.unlockedAchievementIds),
    toysCrafted: sanitizeCount(obj.toysCrafted, 100),
    reindeerFed: sanitizeCount(obj.reindeerFed, 100),
    deskInspected: Boolean(obj.deskInspected),
    bellRungCount: sanitizeCount(obj.bellRungCount, 999),
    revealedGiftHintIds: sanitizeStringArray(obj.revealedGiftHintIds),
    cameraMode: validCameras.includes(obj.cameraMode as CameraMode)
      ? (obj.cameraMode as CameraMode)
      : 'third-person',
    headBobEnabled: typeof obj.headBobEnabled === 'boolean' ? obj.headBobEnabled : true,
    showGiftHintsOnMap: Boolean(obj.showGiftHintsOnMap),
    graphicsQuality: validQualities.includes(obj.graphicsQuality as GraphicsQuality)
      ? (obj.graphicsQuality as GraphicsQuality)
      : undefined,
    timeOfDay: validTimes.includes(obj.timeOfDay as TimeOfDayMode)
      ? (obj.timeOfDay as TimeOfDayMode)
      : undefined,
  };
}

function cloneProgress(p: PersistedProgress): PersistedProgress {
  const out: PersistedProgress = {
    version: p.version,
    collectedPresentIds: [...p.collectedPresentIds],
    treeLit: p.treeLit,
    workshopDoorOpen: p.workshopDoorOpen,
    museumDoorOpen: p.museumDoorOpen,
    houseDoorOpen: p.houseDoorOpen,
    toggledLanternIds: [...p.toggledLanternIds],
    visitedLocationIds: [...p.visitedLocationIds],
    unlockedEntryIds: [...p.unlockedEntryIds],
    savedEntryIds: [...p.savedEntryIds],
    metNpcIds: [...p.metNpcIds],
    inspectedExhibitIds: [...p.inspectedExhibitIds],
    quizAnsweredCorrectIds: [...p.quizAnsweredCorrectIds],
    unlockedAchievementIds: [...p.unlockedAchievementIds],
    toysCrafted: p.toysCrafted,
    reindeerFed: p.reindeerFed,
    deskInspected: p.deskInspected,
    bellRungCount: p.bellRungCount,
    revealedGiftHintIds: [...p.revealedGiftHintIds],
    cameraMode: p.cameraMode,
    headBobEnabled: p.headBobEnabled,
    showGiftHintsOnMap: p.showGiftHintsOnMap,
  };
  if (p.graphicsQuality !== undefined) out.graphicsQuality = p.graphicsQuality;
  if (p.timeOfDay !== undefined) out.timeOfDay = p.timeOfDay;
  return out;
}

export class InMemoryProgressAdapter implements ProgressPersistenceAdapter {
  readonly mode = 'in-memory' as const;
  private snapshot: PersistedProgress = cloneProgress(DEFAULT_PROGRESS);

  async load(): Promise<PersistedProgress | null> {
    return cloneProgress(this.snapshot);
  }

  async save(progress: PersistedProgress): Promise<void> {
    this.snapshot = sanitizeProgress(progress);
  }

  async reset(): Promise<void> {
    this.snapshot = cloneProgress(DEFAULT_PROGRESS);
  }
}

export const progressPersistence: ProgressPersistenceAdapter =
  new InMemoryProgressAdapter();
