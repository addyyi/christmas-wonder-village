/**
 * Cloud-safe persistence abstraction.
 *
 * Per the Cloud-Only Development rule, this application does NOT write
 * game progress to browser localStorage or IndexedDB. When no cloud backend
 * is configured, progress lives purely in memory for the current session.
 * A future cloud backend (e.g. Firebase Firestore / REST API) can implement
 * this interface and be injected without touching gameplay code.
 */
export interface PersistedProgress {
  collectedPresentIds: string[];
  treeLit: boolean;
  workshopDoorOpen: boolean;
  toggledLanternIds: string[];
}

export interface ProgressPersistenceAdapter {
  readonly mode: 'in-memory' | 'cloud';
  load(): Promise<PersistedProgress | null>;
  save(progress: PersistedProgress): Promise<void>;
  reset(): Promise<void>;
}

const DEFAULT_PROGRESS: PersistedProgress = {
  collectedPresentIds: [],
  treeLit: false,
  workshopDoorOpen: false,
  toggledLanternIds: [],
};

export class InMemoryProgressAdapter implements ProgressPersistenceAdapter {
  readonly mode = 'in-memory' as const;
  private snapshot: PersistedProgress = { ...DEFAULT_PROGRESS };

  async load(): Promise<PersistedProgress | null> {
    return {
      collectedPresentIds: [...this.snapshot.collectedPresentIds],
      treeLit: this.snapshot.treeLit,
      workshopDoorOpen: this.snapshot.workshopDoorOpen,
      toggledLanternIds: [...this.snapshot.toggledLanternIds],
    };
  }

  async save(progress: PersistedProgress): Promise<void> {
    this.snapshot = {
      collectedPresentIds: [...progress.collectedPresentIds],
      treeLit: progress.treeLit,
      workshopDoorOpen: progress.workshopDoorOpen,
      toggledLanternIds: [...progress.toggledLanternIds],
    };
  }

  async reset(): Promise<void> {
    this.snapshot = { ...DEFAULT_PROGRESS };
  }
}

export const progressPersistence: ProgressPersistenceAdapter =
  new InMemoryProgressAdapter();
