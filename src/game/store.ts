import { create } from 'zustand';
import { progressPersistence } from './persistence';
import {
  AudioSettings,
  GameScreen,
  GraphicsQuality,
  InfoModalContent,
  InteractableDef,
  LocationId,
  ToastMessage,
} from './types';
import { PRESENTS_DATA, VILLAGE_LOCATIONS } from './worldData';

let toastCounter = 1;

export interface GameState {
  screen: GameScreen;
  loadingProgress: number;
  loadingLabel: string;
  settingsOpen: boolean;
  creditsOpen: boolean;
  graphicsQuality: GraphicsQuality;
  audio: AudioSettings;
  isPointerLocked: boolean;

  currentLocationId: LocationId;
  collectedPresentIds: string[];
  treeLit: boolean;
  treeCelebrationActive: boolean;
  workshopDoorOpen: boolean;
  toggledLanternIds: string[];

  activeInteractable: InteractableDef | null;
  infoModal: InfoModalContent | null;
  toasts: ToastMessage[];

  setScreen: (screen: GameScreen) => void;
  setLoading: (progress: number, label: string) => void;
  setSettingsOpen: (open: boolean) => void;
  setCreditsOpen: (open: boolean) => void;
  setGraphicsQuality: (q: GraphicsQuality) => void;
  updateAudio: (partial: Partial<AudioSettings>) => void;
  setPointerLocked: (locked: boolean) => void;

  setCurrentLocation: (id: LocationId) => void;
  setActiveInteractable: (item: InteractableDef | null) => void;
  setInfoModal: (modal: InfoModalContent | null) => void;

  collectPresent: (id: string) => void;
  toggleWorkshopDoor: () => void;
  toggleLanternGroup: (id: string) => void;
  triggerTreeCelebration: () => void;
  finishTreeCelebration: () => void;

  pushToast: (title: string, subtitle?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: number) => void;

  resetProgress: () => void;
  triggerInteract: () => void;
}

/** Shared mutable refs for zero-React-rerender 60fps simulation loops */
export const runtimeInput = {
  moveX: 0,
  moveY: 0,
  sprint: false,
  yaw: 0,
  pitch: 0.28,
  playerX: 0,
  playerY: 0,
  playerZ: 34,
  playerHeading: Math.PI, // Facing north (-Z) toward Town Square
  isMoving: false,
  isRunning: false,
  footstepCallback: null as (() => void) | null,
  interactHandler: null as (() => void) | null,
  resetPlayerFlag: false,
};

const defaultAudio: AudioSettings = {
  masterVolume: 0.8,
  musicVolume: 0.65,
  sfxVolume: 0.78,
  musicEnabled: true,
  sfxEnabled: true,
};

function syncPersistence(state: GameState) {
  void progressPersistence.save({
    collectedPresentIds: state.collectedPresentIds,
    treeLit: state.treeLit,
    workshopDoorOpen: state.workshopDoorOpen,
    toggledLanternIds: state.toggledLanternIds,
  });
}

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'loading',
  loadingProgress: 0,
  loadingLabel: 'Preparing alpine valley...',
  settingsOpen: false,
  creditsOpen: false,
  graphicsQuality: 'balanced',
  audio: defaultAudio,
  isPointerLocked: false,

  currentLocationId: 'entrance',
  collectedPresentIds: [],
  treeLit: false,
  treeCelebrationActive: false,
  workshopDoorOpen: false,
  toggledLanternIds: [],

  activeInteractable: null,
  infoModal: null,
  toasts: [],

  setScreen: (screen) => {
    set({ screen });
    if (screen !== 'playing') {
      set({ activeInteractable: null });
    }
  },
  setLoading: (loadingProgress, loadingLabel) => set({ loadingProgress, loadingLabel }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setCreditsOpen: (creditsOpen) => set({ creditsOpen }),
  setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),
  updateAudio: (partial) => set((s) => ({ audio: { ...s.audio, ...partial } })),
  setPointerLocked: (isPointerLocked) => set({ isPointerLocked }),

  setCurrentLocation: (currentLocationId) => {
    if (get().currentLocationId !== currentLocationId) {
      set({ currentLocationId });
    }
  },
  setActiveInteractable: (activeInteractable) => {
    const prev = get().activeInteractable;
    if (prev?.id !== activeInteractable?.id || prev?.prompt !== activeInteractable?.prompt) {
      set({ activeInteractable });
    }
  },
  setInfoModal: (infoModal) => set({ infoModal }),

  collectPresent: (id) => {
    const state = get();
    if (state.collectedPresentIds.includes(id)) return;
    const next = [...state.collectedPresentIds, id];
    set({ collectedPresentIds: next });
    const present = PRESENTS_DATA.find((p) => p.id === id);
    if (next.length >= PRESENTS_DATA.length) {
      get().pushToast(
        'ALL PRESENTS DISCOVERED',
        'Return to the Town Square Christmas Tree to light the village!',
        'celebration'
      );
    } else {
      get().pushToast(
        `PRESENT FOUND (${next.length} / ${PRESENTS_DATA.length})`,
        present?.label ?? 'Holiday gift added to your pack.',
        'gold'
      );
    }
    syncPersistence(get());
  },

  toggleWorkshopDoor: () => {
    const open = !get().workshopDoorOpen;
    set({ workshopDoorOpen: open });
    get().pushToast(
      open ? "SANTA'S WORKSHOP OPENED" : "SANTA'S WORKSHOP CLOSED",
      open ? 'Step inside to explore the toy benches and fireplace.' : undefined,
      'info'
    );
    syncPersistence(get());
  },

  toggleLanternGroup: (id) => {
    const cur = get().toggledLanternIds;
    const exists = cur.includes(id);
    const next = exists ? cur.filter((x) => x !== id) : [...cur, id];
    set({ toggledLanternIds: next });
    get().pushToast(exists ? 'LANTERN ILLUMINATED' : 'LANTERN DIMMED', undefined, 'info');
    syncPersistence(get());
  },

  triggerTreeCelebration: () => {
    const s = get();
    if (s.treeLit) return;
    if (s.collectedPresentIds.length < PRESENTS_DATA.length) {
      const rem = PRESENTS_DATA.length - s.collectedPresentIds.length;
      s.pushToast(
        'TREE CEREMONY LOCKED',
        `Discover ${rem} more hidden present${rem === 1 ? '' : 's'} around the village first.`,
        'info'
      );
      return;
    }
    set({ treeLit: true, treeCelebrationActive: true });
    s.pushToast(
      'MERRY CHRISTMAS!',
      'The Wonder Village Tree is illuminated across the alpine valley.',
      'celebration'
    );
    syncPersistence(get());
  },

  finishTreeCelebration: () => set({ treeCelebrationActive: false }),

  pushToast: (title, subtitle, tone = 'info') => {
    const id = toastCounter++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, title, subtitle, tone }] }));
    globalThis.setTimeout(() => {
      get().dismissToast(id);
    }, tone === 'celebration' ? 6500 : 3800);
  },

  dismissToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  resetProgress: () => {
    void progressPersistence.reset();
    runtimeInput.resetPlayerFlag = true;
    set({
      collectedPresentIds: [],
      treeLit: false,
      treeCelebrationActive: false,
      workshopDoorOpen: false,
      toggledLanternIds: [],
      activeInteractable: null,
      infoModal: null,
      currentLocationId: 'entrance',
    });
    get().pushToast('PROGRESS RESET', 'All five presents have been hidden again.', 'info');
  },

  triggerInteract: () => {
    if (runtimeInput.interactHandler) runtimeInput.interactHandler();
  },
}));

export function getLocationMeta(id: LocationId) {
  return VILLAGE_LOCATIONS.find((l) => l.id === id) ?? VILLAGE_LOCATIONS[0];
}
