import { AudioSettings, GraphicsQuality, TimeOfDayMode } from './types';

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
  toggledLanternIds: string[];
  visitedLocationIds: string[];
  unlockedEntryIds: string[];
  savedEntryIds: string[];
  metNpcIds: string[];
  inspectedExhibitIds: string[];
  quizAnsweredCorrectIds: string[];
  unlockedAchievementIds: string[];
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

export const PERSISTENCE_VERSION = 2;

export const DEFAULT_PROGRESS: PersistedProgress = {
  version: PERSISTENCE_VERSION,
  collectedPresentIds: [],
  treeLit: false,
  workshopDoorOpen: false,
  toggledLanternIds: [],
  visitedLocationIds: ['entrance'],
  unlockedEntryIds: ['what_is_christmas'],
  savedEntryIds: [],
  metNpcIds: [],
  inspectedExhibitIds: [],
  quizAnsweredCorrectIds: [],
  unlockedAchievementIds: [],
};

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(new Set(val.filter((item): item is string => typeof item === 'string' && item.length <= 80)));
}

/** Validates and migrates potentially partial or corrupted progress payloads safely */
export function sanitizeProgress(raw: unknown): PersistedProgress {
  if (!raw || typeof raw !== 'object') {
    return cloneProgress(DEFAULT_PROGRESS);
  }
  const obj = raw as Record<string, unknown>;
  const validQualities: GraphicsQuality[] = ['low', 'balanced', 'high'];
  const validTimes: TimeOfDayMode[] = ['morning', 'afternoon', 'evening', 'night'];
  return {
    version: PERSISTENCE_VERSION,
    collectedPresentIds: sanitizeStringArray(obj.collectedPresentIds),
    treeLit: Boolean(obj.treeLit),
    workshopDoorOpen: Boolean(obj.workshopDoorOpen),
    toggledLanternIds: sanitizeStringArray(obj.toggledLanternIds),
    visitedLocationIds: sanitizeStringArray(obj.visitedLocationIds).length
      ? sanitizeStringArray(obj.visitedLocationIds)
      : ['entrance'],
    unlockedEntryIds: sanitizeStringArray(obj.unlockedEntryIds).length
      ? sanitizeStringArray(obj.unlockedEntryIds)
      : ['what_is_christmas'],
    savedEntryIds: sanitizeStringArray(obj.savedEntryIds),
    metNpcIds: sanitizeStringArray(obj.metNpcIds),
    inspectedExhibitIds: sanitizeStringArray(obj.inspectedExhibitIds),
    quizAnsweredCorrectIds: sanitizeStringArray(obj.quizAnsweredCorrectIds),
    unlockedAchievementIds: sanitizeStringArray(obj.unlockedAchievementIds),
    graphicsQuality: validQualities.includes(obj.graphicsQuality as GraphicsQuality)
      ? (obj.graphicsQuality as GraphicsQuality)
      : undefined,
    timeOfDay: validTimes.includes(obj.timeOfDay as TimeOfDayMode)
      ? (obj.timeOfDay as TimeOfDayMode)
      : undefined,
  };
}

function cloneProgress(p: PersistedProgress): PersistedProgress {
  return {
    version: p.version,
    collectedPresentIds: [...p.collectedPresentIds],
    treeLit: p.treeLit,
    workshopDoorOpen: p.workshopDoorOpen,
    toggledLanternIds: [...p.toggledLanternIds],
    visitedLocationIds: [...p.visitedLocationIds],
    unlockedEntryIds: [...p.unlockedEntryIds],
    savedEntryIds: [...p.savedEntryIds],
    metNpcIds: [...p.metNpcIds],
    inspectedExhibitIds: [...p.inspectedExhibitIds],
    quizAnsweredCorrectIds: [...p.quizAnsweredCorrectIds],
    unlockedAchievementIds: [...p.unlockedAchievementIds],
    graphicsQuality: p.graphicsQuality,
    timeOfDay: p.timeOfDay,
  };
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
