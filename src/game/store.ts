import { create } from 'zustand';
import { PERSISTENCE_VERSION, progressPersistence } from './persistence';
import {
  AudioSettings,
  CameraMode,
  DialogueModalContent,
  GameScreen,
  GRAPHICS_PRESETS,
  GraphicsQuality,
  GraphicsSettings,
  InfoModalContent,
  InteractableDef,
  JournalTab,
  LocationId,
  TimeOfDayMode,
  ToastMessage,
  detectDefaultQuality,
} from './types';
import { PRESENTS_DATA, VILLAGE_LOCATIONS } from './worldData';

let toastCounter = 1;

export interface GameState {
  screen: GameScreen;
  loadingProgress: number;
  loadingLabel: string;
  settingsOpen: boolean;
  creditsOpen: boolean;
  journalOpen: boolean;
  journalTab: JournalTab;
  journalEntryId: string | null;

  graphicsQuality: GraphicsQuality;
  graphics: GraphicsSettings;
  audio: AudioSettings;
  cameraMode: CameraMode;
  isPointerLocked: boolean;
  showGiftHintsOnMap: boolean;

  currentLocationId: LocationId;
  visitedLocationIds: string[];
  collectedPresentIds: string[];
  revealedGiftHintIds: string[];
  treeLit: boolean;
  treeCelebrationActive: boolean;
  workshopDoorOpen: boolean;
  museumDoorOpen: boolean;
  houseDoorOpen: boolean;
  toggledLanternIds: string[];

  // Christmas simulator activities
  toysCrafted: number;
  reindeerFed: number;
  deskInspected: boolean;
  bellRungCount: number;

  unlockedEntryIds: string[];
  savedEntryIds: string[];
  metNpcIds: string[];
  inspectedExhibitIds: string[];
  quizAnsweredCorrectIds: string[];
  unlockedAchievementIds: string[];

  activeInteractable: InteractableDef | null;
  infoModal: InfoModalContent | null;
  dialogueModal: DialogueModalContent | null;
  toasts: ToastMessage[];

  setScreen: (screen: GameScreen) => void;
  setLoading: (progress: number, label: string) => void;
  setSettingsOpen: (open: boolean) => void;
  setCreditsOpen: (open: boolean) => void;
  openJournal: (tab?: JournalTab, entryId?: string | null) => void;
  closeJournal: () => void;
  setJournalTab: (tab: JournalTab) => void;
  setJournalEntryId: (id: string | null) => void;

  setGraphicsQuality: (q: GraphicsQuality) => void;
  updateGraphics: (partial: Partial<GraphicsSettings>) => void;
  setTimeOfDay: (mode: TimeOfDayMode) => void;
  setCameraMode: (mode: CameraMode, silent?: boolean) => void;
  toggleCameraMode: () => void;
  setShowGiftHintsOnMap: (show: boolean) => void;
  updateAudio: (partial: Partial<AudioSettings>) => void;
  setPointerLocked: (locked: boolean) => void;

  setCurrentLocation: (id: LocationId) => void;
  setActiveInteractable: (item: InteractableDef | null) => void;
  setInfoModal: (modal: InfoModalContent | null) => void;
  setDialogueModal: (modal: DialogueModalContent | null) => void;

  collectPresent: (id: string) => void;
  revealGiftHint: (id: string) => void;
  toggleWorkshopDoor: () => void;
  toggleMuseumDoor: () => void;
  toggleHouseDoor: () => void;
  toggleLanternGroup: (id: string) => void;
  triggerTreeCelebration: () => void;
  finishTreeCelebration: () => void;

  craftToy: () => void;
  feedReindeer: () => void;
  inspectSantasDesk: () => void;
  ringWishingBell: () => void;

  unlockEntries: (ids: string[], notify?: boolean) => void;
  toggleSavedEntry: (id: string) => void;
  markNpcMet: (npcId: string, entryIds?: string[]) => void;
  markExhibitInspected: (exhibitId: string, entryIds?: string[]) => void;
  recordQuizCorrect: (questionId: string) => void;
  unlockAchievement: (id: string, title: string, desc: string) => void;

  pushToast: (title: string, subtitle?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: number) => void;

  resetProgress: () => void;
  triggerInteract: () => void;
  triggerJump: () => void;
  teleportPlayer: (x: number, z: number) => void;
}

/** Shared mutable refs for zero-React-rerender 60fps simulation loops */
export const runtimeInput = {
  moveX: 0,
  moveY: 0,
  sprint: false,
  jumpRequested: false,
  yaw: 0,
  pitch: 0.25,
  playerX: 0,
  playerY: 0,
  playerZ: 34,
  playerHeading: Math.PI,
  isMoving: false,
  isRunning: false,
  isGrounded: true,
  verticalVel: 0,
  walkSpeedRatio: 0,
  cameraBlend: 1, // 1 = third-person, 0 = first-person
  footstepCallback: null as (() => void) | null,
  interactHandler: null as (() => void) | null,
  resetPlayerFlag: false,
  snapCameraFlag: false,
  teleportTarget: null as { x: number; z: number } | null,
  pickupBurst: null as { x: number; y: number; z: number; time: number; color: string } | null,
};

const defaultQuality = detectDefaultQuality();
const defaultPreset = GRAPHICS_PRESETS[defaultQuality];

const defaultGraphics: GraphicsSettings = {
  quality: defaultQuality,
  shadowsEnabled: defaultPreset.shadows,
  shadowResolution: defaultPreset.shadowMapSize,
  resolutionScale: defaultPreset.dpr[1],
  particleDensity: defaultQuality === 'low' ? 0.5 : defaultQuality === 'high' ? 1.15 : 0.85,
  effectsEnabled: defaultPreset.enableSparkles,
  viewDistance: defaultPreset.fogFar,
  reducedMotion: false,
  timeOfDay: 'evening',
  headBobEnabled: true,
};

const defaultAudio: AudioSettings = {
  masterVolume: 0.8,
  musicVolume: 0.55,
  sfxVolume: 0.78,
  ambientVolume: 0.5,
  musicEnabled: true,
  sfxEnabled: true,
  ambientEnabled: true,
};

function syncPersistence(state: GameState) {
  void progressPersistence.save({
    version: PERSISTENCE_VERSION,
    collectedPresentIds: state.collectedPresentIds,
    treeLit: state.treeLit,
    workshopDoorOpen: state.workshopDoorOpen,
    museumDoorOpen: state.museumDoorOpen,
    houseDoorOpen: state.houseDoorOpen,
    toggledLanternIds: state.toggledLanternIds,
    visitedLocationIds: state.visitedLocationIds,
    unlockedEntryIds: state.unlockedEntryIds,
    savedEntryIds: state.savedEntryIds,
    metNpcIds: state.metNpcIds,
    inspectedExhibitIds: state.inspectedExhibitIds,
    quizAnsweredCorrectIds: state.quizAnsweredCorrectIds,
    unlockedAchievementIds: state.unlockedAchievementIds,
    toysCrafted: state.toysCrafted,
    reindeerFed: state.reindeerFed,
    deskInspected: state.deskInspected,
    bellRungCount: state.bellRungCount,
    revealedGiftHintIds: state.revealedGiftHintIds,
    cameraMode: state.cameraMode,
    headBobEnabled: state.graphics.headBobEnabled,
    showGiftHintsOnMap: state.showGiftHintsOnMap,
    graphicsQuality: state.graphicsQuality,
    timeOfDay: state.graphics.timeOfDay,
  });
}

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'loading',
  loadingProgress: 0,
  loadingLabel: 'Preparing alpine valley...',
  settingsOpen: false,
  creditsOpen: false,
  journalOpen: false,
  journalTab: 'encyclopedia',
  journalEntryId: null,

  graphicsQuality: defaultQuality,
  graphics: defaultGraphics,
  audio: defaultAudio,
  cameraMode: 'third-person',
  isPointerLocked: false,
  showGiftHintsOnMap: false,

  currentLocationId: 'entrance',
  visitedLocationIds: ['entrance'],
  collectedPresentIds: [],
  revealedGiftHintIds: [],
  treeLit: false,
  treeCelebrationActive: false,
  workshopDoorOpen: false,
  museumDoorOpen: false,
  houseDoorOpen: false,
  toggledLanternIds: [],

  toysCrafted: 0,
  reindeerFed: 0,
  deskInspected: false,
  bellRungCount: 0,

  unlockedEntryIds: ['what_is_christmas'],
  savedEntryIds: [],
  metNpcIds: [],
  inspectedExhibitIds: [],
  quizAnsweredCorrectIds: [],
  unlockedAchievementIds: [],

  activeInteractable: null,
  infoModal: null,
  dialogueModal: null,
  toasts: [],

  setScreen: (screen) => {
    const prev = get().screen;
    if (screen === 'playing' && (prev === 'menu' || prev === 'loading')) {
      runtimeInput.snapCameraFlag = true;
    }
    set({ screen });
    if (screen !== 'playing') {
      set({ activeInteractable: null });
    }
  },
  setLoading: (loadingProgress, loadingLabel) => set({ loadingProgress, loadingLabel }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setCreditsOpen: (creditsOpen) => set({ creditsOpen }),
  openJournal: (tab, entryId) => {
    if (document.pointerLockElement) document.exitPointerLock();
    set((s) => ({
      journalOpen: true,
      journalTab: tab ?? s.journalTab,
      journalEntryId: entryId !== undefined ? entryId : s.journalEntryId,
      dialogueModal: null,
      infoModal: null,
      activeInteractable: null,
    }));
  },
  closeJournal: () => set({ journalOpen: false }),
  setJournalTab: (journalTab) => set({ journalTab }),
  setJournalEntryId: (journalEntryId) => set({ journalEntryId }),

  setGraphicsQuality: (graphicsQuality) => {
    const p = GRAPHICS_PRESETS[graphicsQuality];
    set((s) => ({
      graphicsQuality,
      graphics: {
        ...s.graphics,
        quality: graphicsQuality,
        shadowsEnabled: p.shadows,
        shadowResolution: p.shadowMapSize,
        resolutionScale: p.dpr[1],
        particleDensity: graphicsQuality === 'low' ? 0.5 : graphicsQuality === 'high' ? 1.15 : 0.85,
        effectsEnabled: p.enableSparkles,
        viewDistance: p.fogFar,
      },
    }));
    syncPersistence(get());
  },

  updateGraphics: (partial) => {
    set((s) => ({ graphics: { ...s.graphics, ...partial } }));
    syncPersistence(get());
  },

  setTimeOfDay: (timeOfDay) => {
    set((s) => ({ graphics: { ...s.graphics, timeOfDay } }));
    if (timeOfDay !== 'evening') {
      get().unlockAchievement(
        'time_traveler',
        'Twilight to Dawn',
        'Experienced a different time of day in Wonder Village.'
      );
    }
    syncPersistence(get());
  },

  setCameraMode: (cameraMode, silent = false) => {
    if (get().cameraMode === cameraMode) return;
    set({ cameraMode });
    if (!silent) {
      get().pushToast(
        cameraMode === 'first-person' ? 'FIRST-PERSON VIEW' : 'THIRD-PERSON VIEW',
        cameraMode === 'first-person'
          ? 'Immersed at eye level — press V to switch back.'
          : 'Explorer view active — press V to switch to first-person.',
        'info'
      );
    }
    syncPersistence(get());
  },

  toggleCameraMode: () => {
    const next: CameraMode = get().cameraMode === 'third-person' ? 'first-person' : 'third-person';
    get().setCameraMode(next);
  },

  setShowGiftHintsOnMap: (showGiftHintsOnMap) => {
    set({ showGiftHintsOnMap });
    syncPersistence(get());
  },

  updateAudio: (partial) => set((s) => ({ audio: { ...s.audio, ...partial } })),
  setPointerLocked: (isPointerLocked) => set({ isPointerLocked }),

  setCurrentLocation: (currentLocationId) => {
    const s = get();
    if (s.currentLocationId === currentLocationId) return;
    const nextVisited = s.visitedLocationIds.includes(currentLocationId)
      ? s.visitedLocationIds
      : [...s.visitedLocationIds, currentLocationId];
    set({ currentLocationId, visitedLocationIds: nextVisited });
    if (nextVisited.length >= VILLAGE_LOCATIONS.length) {
      get().unlockAchievement(
        'world_explorer',
        'Village Wayfarer',
        'Visited every location in Christmas Wonder Village!'
      );
    }
    syncPersistence(get());
  },

  setActiveInteractable: (activeInteractable) => {
    const prev = get().activeInteractable;
    if (prev?.id !== activeInteractable?.id || prev?.prompt !== activeInteractable?.prompt) {
      set({ activeInteractable });
    }
  },
  setInfoModal: (infoModal) => set({ infoModal }),
  setDialogueModal: (dialogueModal) => set({ dialogueModal }),

  collectPresent: (id) => {
    const state = get();
    if (state.collectedPresentIds.includes(id)) return;
    const next = [...state.collectedPresentIds, id];
    set({ collectedPresentIds: next });
    const present = PRESENTS_DATA.find((p) => p.id === id);

    if (present) {
      runtimeInput.pickupBurst = {
        x: present.position[0],
        y: present.position[1] + 0.55,
        z: present.position[2],
        time: performance.now(),
        color: present.ribbonColor,
      };
    }

    if (present?.unlockEntryId) {
      get().unlockEntries([present.unlockEntryId], false);
    }
    if (next.length === 1) {
      get().unlockAchievement('first_gift', 'Gift Seeker', 'Found your first hidden present!');
    }
    if (next.length >= PRESENTS_DATA.length) {
      get().unlockAchievement(
        'all_gifts',
        'Keeper of the Five Gifts',
        'All five hidden gifts discovered!'
      );
      get().pushToast(
        'ALL 5 GIFTS FOUND',
        'Return to the Town Square Christmas Tree to light the village!',
        'celebration'
      );
    } else {
      get().pushToast(
        `GIFT FOUND (${next.length} / ${PRESENTS_DATA.length})`,
        present?.label ?? 'Holiday gift added to your pack.',
        'gold'
      );
    }
    syncPersistence(get());
  },

  revealGiftHint: (id) => {
    const cur = get().revealedGiftHintIds;
    if (cur.includes(id)) return;
    set({ revealedGiftHintIds: [...cur, id] });
    syncPersistence(get());
  },

  toggleWorkshopDoor: () => {
    const open = !get().workshopDoorOpen;
    set({ workshopDoorOpen: open });
    if (open) {
      get().unlockEntries(['santa_elves_lore'], false);
    }
    get().pushToast(
      open ? "SANTA'S WORKSHOP OPENED" : "SANTA'S WORKSHOP CLOSED",
      open ? 'Step inside to visit the elves, hearth, and toy benches.' : undefined,
      'info'
    );
    syncPersistence(get());
  },

  toggleMuseumDoor: () => {
    const open = !get().museumDoorOpen;
    set({ museumDoorOpen: open });
    get().pushToast(
      open ? 'HISTORY MUSEUM OPENED' : 'HISTORY MUSEUM CLOSED',
      open ? 'Step inside to inspect the historical Christmas gallery!' : undefined,
      'info'
    );
  },

  toggleHouseDoor: () => {
    const open = !get().houseDoorOpen;
    set({ houseDoorOpen: open });
    if (open) {
      get().unlockEntries(['mrs_claus_origins', 'santa_claus_overview'], false);
    }
    get().pushToast(
      open ? "SANTA'S RESIDENCE OPENED" : "SANTA'S RESIDENCE CLOSED",
      open ? 'Warm yourself by the hearth and inspect Santa’s desk!' : undefined,
      'info'
    );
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
    get().unlockEntries(['christmas_tree_history', 'christmas_tree_britain_us'], false);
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
    get().unlockAchievement(
      'tree_lighter',
      'Beacon of Winter',
      'Illuminated the Town Square Christmas Tree!'
    );
    s.pushToast(
      'MERRY CHRISTMAS!',
      'The Wonder Village Tree is illuminated across the alpine valley.',
      'celebration'
    );
    syncPersistence(get());
  },

  finishTreeCelebration: () => set({ treeCelebrationActive: false }),

  craftToy: () => {
    const next = get().toysCrafted + 1;
    set({ toysCrafted: next });
    get().unlockEntries(['santa_elves_lore'], false);
    if (next >= 3) {
      get().unlockAchievement(
        'workshop_helper',
        'Workshop Helper',
        'Helped the elves assemble and wrap 3 festive toys!'
      );
      get().pushToast('TOY WRAPPED & PACKED', `Master helper! ${next} toys crafted for the sleigh.`, 'gold');
    } else {
      get().pushToast('TOY ASSEMBLED', `Crafted toy ${next} / 3 at Santa’s Workbench.`, 'gold');
    }
    syncPersistence(get());
  },

  feedReindeer: () => {
    const next = get().reindeerFed + 1;
    set({ reindeerFed: next });
    get().unlockEntries(['reindeer_biology', 'eight_reindeer_and_myth'], false);
    if (next >= 1) {
      get().unlockAchievement(
        'reindeer_friend',
        'Reindeer Friend',
        'Shared winter hay with the herd at Santa’s Landing!'
      );
    }
    get().pushToast(
      'REINDEER FED',
      `The herd happily munches winter lichen & hay (${next} fed).`,
      'gold'
    );
    syncPersistence(get());
  },

  inspectSantasDesk: () => {
    const first = !get().deskInspected;
    set({ deskInspected: true });
    get().unlockEntries(['santa_claus_overview', 'moore_poem_1823', 'christmas_cards_history'], false);
    if (first) {
      get().pushToast(
        'LETTER LEDGER INSPECTED',
        'Read Santa’s wish ledger & unlocked card/letter history!',
        'gold'
      );
    }
    syncPersistence(get());
  },

  ringWishingBell: () => {
    const next = get().bellRungCount + 1;
    set({ bellRungCount: next });
    get().pushToast(
      'FESTIVE BELLS CHIME',
      next === 1
        ? 'Warm golden tones echo across Wonder Village!'
        : `Village wishing bell rung ${next} times.`,
      'info'
    );
    syncPersistence(get());
  },

  unlockEntries: (ids, notify = true) => {
    const cur = get().unlockedEntryIds;
    const added = ids.filter((id) => !cur.includes(id));
    if (added.length === 0) return;
    const next = [...cur, ...added];
    set({ unlockedEntryIds: next });
    if (notify) {
      get().pushToast(
        'ENCYCLOPEDIA DISCOVERY',
        `Unlocked ${added.length} new journal ${added.length === 1 ? 'entry' : 'entries'} — press [J] to read.`,
        'gold'
      );
    }
    if (next.length >= 6) {
      get().unlockAchievement(
        'encyclopedia_reader',
        'Curious Archivist',
        'Unlocked 6 or more entries in the Christmas Encyclopedia!'
      );
    }
    syncPersistence(get());
  },

  toggleSavedEntry: (id) => {
    const cur = get().savedEntryIds;
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    set({ savedEntryIds: next });
    syncPersistence(get());
  },

  markNpcMet: (npcId, entryIds) => {
    const cur = get().metNpcIds;
    if (!cur.includes(npcId)) {
      set({ metNpcIds: [...cur, npcId] });
    }
    if (npcId === 'santa') {
      get().unlockAchievement('met_santa', 'Audience with Santa', 'Greeted Santa Claus in Town Square!');
    }
    if (entryIds?.length) get().unlockEntries(entryIds, true);
    syncPersistence(get());
  },

  markExhibitInspected: (exhibitId, entryIds) => {
    const cur = get().inspectedExhibitIds;
    if (!cur.includes(exhibitId)) {
      set({ inspectedExhibitIds: [...cur, exhibitId] });
    }
    if (entryIds?.length) get().unlockEntries(entryIds, true);
    syncPersistence(get());
  },

  recordQuizCorrect: (questionId) => {
    const cur = get().quizAnsweredCorrectIds;
    if (cur.includes(questionId)) return;
    const next = [...cur, questionId];
    set({ quizAnsweredCorrectIds: next });
    if (next.length >= 5) {
      get().unlockAchievement(
        'quiz_master',
        'Winter Historian',
        'Answered 5 encyclopedia quiz questions correctly!'
      );
    }
    syncPersistence(get());
  },

  unlockAchievement: (id, title, _desc) => {
    const cur = get().unlockedAchievementIds;
    if (cur.includes(id)) return;
    set({ unlockedAchievementIds: [...cur, id] });
    get().pushToast('ACHIEVEMENT UNLOCKED', title, 'gold');
    syncPersistence(get());
  },

  pushToast: (title, subtitle, tone = 'info') => {
    const id = toastCounter++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, title, subtitle, tone }] }));
    window.setTimeout(() => {
      get().dismissToast(id);
    }, tone === 'celebration' ? 6000 : 3800);
  },

  dismissToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  resetProgress: () => {
    void progressPersistence.reset();
    runtimeInput.resetPlayerFlag = true;
    runtimeInput.snapCameraFlag = true;
    set({
      collectedPresentIds: [],
      revealedGiftHintIds: [],
      treeLit: false,
      treeCelebrationActive: false,
      workshopDoorOpen: false,
      museumDoorOpen: false,
      houseDoorOpen: false,
      toggledLanternIds: [],
      toysCrafted: 0,
      reindeerFed: 0,
      deskInspected: false,
      bellRungCount: 0,
      visitedLocationIds: ['entrance'],
      unlockedEntryIds: ['what_is_christmas'],
      savedEntryIds: [],
      metNpcIds: [],
      inspectedExhibitIds: [],
      quizAnsweredCorrectIds: [],
      unlockedAchievementIds: [],
      activeInteractable: null,
      infoModal: null,
      dialogueModal: null,
      journalOpen: false,
      currentLocationId: 'entrance',
    });
    get().pushToast('PROGRESS RESET', 'All five presents and discoveries have been reset.', 'info');
  },

  triggerInteract: () => {
    if (runtimeInput.interactHandler) runtimeInput.interactHandler();
  },

  triggerJump: () => {
    runtimeInput.jumpRequested = true;
  },

  teleportPlayer: (x, z) => {
    runtimeInput.teleportTarget = { x, z };
    runtimeInput.snapCameraFlag = true;
    set({ journalOpen: false, screen: 'playing' });
  },
}));

export function getLocationMeta(id: LocationId) {
  return VILLAGE_LOCATIONS.find((l) => l.id === id) ?? VILLAGE_LOCATIONS[0];
}

export interface StoryChapterInfo {
  chapter: number;
  title: string;
  objective: string;
}

export function getStoryChapter(state: Pick<GameState, 'collectedPresentIds' | 'metNpcIds' | 'treeLit'>): StoryChapterInfo {
  if (state.treeLit) {
    return {
      chapter: 5,
      title: 'Chapter 5 — Christmas Celebration',
      objective: 'Explore Santa’s village, craft toys, feed reindeer & read history!',
    };
  }
  if (state.collectedPresentIds.length >= PRESENTS_DATA.length) {
    return {
      chapter: 5,
      title: 'Chapter 5 — Return to the Tree',
      objective: 'All 5 gifts found! Light the Town Square Tree [E].',
    };
  }
  if (state.collectedPresentIds.length > 0) {
    return {
      chapter: 3,
      title: 'Chapter 3 — The Lost Christmas Gifts',
      objective: `Discover the remaining ${PRESENTS_DATA.length - state.collectedPresentIds.length} hidden gift(s) around the village.`,
    };
  }
  if (state.metNpcIds.includes('santa')) {
    return {
      chapter: 3,
      title: 'Chapter 3 — The Lost Christmas Gifts',
      objective: 'Find 5 hidden gifts across the village (check Journal [J] for clues).',
    };
  }
  if (state.metNpcIds.length > 0) {
    return {
      chapter: 2,
      title: 'Chapter 2 — Meet Santa Claus',
      objective: 'Speak with Santa Claus beside the Town Square Tree.',
    };
  }
  return {
    chapter: 1,
    title: 'Chapter 1 — Welcome to Christmas Village',
    objective: 'Follow the lantern road north to meet Santa in Town Square.',
  };
}
