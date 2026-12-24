import { BookOpen, Eye, Gift, MapPin, Pause, Snowflake, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../game/audio';
import { getLocationMeta, getStoryChapter, useGameStore } from '../game/store';
import { TimeOfDayMode } from '../game/types';
import { PRESENTS_DATA } from '../game/worldData';

const TIME_ORDER: TimeOfDayMode[] = ['morning', 'afternoon', 'evening', 'night'];

export function GameHUD() {
  const screen = useGameStore((s) => s.screen);
  const currentLocationId = useGameStore((s) => s.currentLocationId);
  const collected = useGameStore((s) => s.collectedPresentIds);
  const metNpcIds = useGameStore((s) => s.metNpcIds);
  const unlockedEntries = useGameStore((s) => s.unlockedEntryIds);
  const treeLit = useGameStore((s) => s.treeLit);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const activeInteractable = useGameStore((s) => s.activeInteractable);
  const infoModal = useGameStore((s) => s.infoModal);
  const dialogueModal = useGameStore((s) => s.dialogueModal);
  const journalOpen = useGameStore((s) => s.journalOpen);
  const toasts = useGameStore((s) => s.toasts);
  const audio = useGameStore((s) => s.audio);
  const timeOfDay = useGameStore((s) => s.graphics.timeOfDay);

  const setScreen = useGameStore((s) => s.setScreen);
  const setInfoModal = useGameStore((s) => s.setInfoModal);
  const setDialogueModal = useGameStore((s) => s.setDialogueModal);
  const openJournal = useGameStore((s) => s.openJournal);
  const updateAudio = useGameStore((s) => s.updateAudio);
  const setTimeOfDay = useGameStore((s) => s.setTimeOfDay);
  const toggleCameraMode = useGameStore((s) => s.toggleCameraMode);
  const triggerInteract = useGameStore((s) => s.triggerInteract);

  if (screen !== 'playing') return null;

  const location = getLocationMeta(currentLocationId);
  const chapter = getStoryChapter({ collectedPresentIds: collected, metNpcIds, treeLit });
  const totalPresents = PRESENTS_DATA.length;
  const pct = (collected.length / totalPresents) * 100;
  const muted = !audio.musicEnabled && !audio.sfxEnabled && !audio.ambientEnabled;

  const toggleMute = () => {
    audioEngine.unlock();
    const nextEnabled = muted;
    const next = {
      ...audio,
      musicEnabled: nextEnabled,
      sfxEnabled: nextEnabled,
      ambientEnabled: nextEnabled,
    };
    updateAudio(next);
    audioEngine.applySettings(next);
  };

  const cycleTime = () => {
    audioEngine.unlock();
    audioEngine.playInteract();
    const idx = TIME_ORDER.indexOf(timeOfDay);
    setTimeOfDay(TIME_ORDER[(idx + 1) % TIME_ORDER.length]);
  };

  const isDay = timeOfDay === 'morning' || timeOfDay === 'afternoon';
  const isFirstPerson = cameraMode === 'first-person';

  return (
    <div className="cwv-hud">
      {/* Top-Left Location & Progress */}
      <div className="cwv-hud-top-left">
        <div className="cwv-location-header">
          <Snowflake size={18} className="cwv-gold-icon" />
          <div className="cwv-location-text">
            <div className="cwv-location-name">{location.name}</div>
            <div className="cwv-location-rule" />
            <div className="cwv-location-sub">{location.subtitle}</div>
          </div>
        </div>

        <div className="cwv-presents-badge" role="status" aria-live="polite">
          <Gift size={18} className="cwv-gift-icon" />
          <div className="cwv-presents-content">
            <div className="cwv-presents-label">
              GIFTS FOUND: <strong>{collected.length}/{totalPresents}</strong>
              <span className="cwv-sep">&bull;</span>
              LORE: <strong>{unlockedEntries.length}</strong>
            </div>
            <div className="cwv-presents-bar">
              <div className="cwv-presents-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="cwv-chapter-pill" title={chapter.title}>
          {chapter.objective}
        </div>

        {treeLit && <div className="cwv-lit-pill">&#10022; TREE ILLUMINATED</div>}
      </div>

      {/* Top-Right Compact Controls */}
      <div className="cwv-hud-top-right">
        <button
          type="button"
          className="cwv-icon-btn cwv-cam-pill"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.playInteract();
            toggleCameraMode();
          }}
          aria-label={`Switch camera mode. Current: ${cameraMode}`}
          title={`Camera: ${isFirstPerson ? 'First-Person' : 'Third-Person'} (press V)`}
        >
          <Eye size={15} />
          <span className="cwv-cam-tag">{isFirstPerson ? '1P' : '3P'}</span>
        </button>
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.playInteract();
            openJournal('encyclopedia');
          }}
          aria-label="Open Encyclopedia and Journal"
          title="Encyclopedia & Journal (J)"
        >
          <BookOpen size={17} />
        </button>
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.playInteract();
            openJournal('map');
          }}
          aria-label="Open Village Map"
          title="Village Map & Fast Travel"
        >
          <MapPin size={17} />
        </button>
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={cycleTime}
          aria-label={`Time of day: ${timeOfDay}. Click to cycle.`}
          title={`Time: ${timeOfDay.toUpperCase()} (click to change)`}
        >
          {isDay ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
          title={muted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.playInteract();
            setScreen('paused');
          }}
          aria-label="Pause Game"
          title="Pause (Esc)"
        >
          <Pause size={17} />
        </button>
      </div>

      {/* Toast Notifications */}
      <div className="cwv-toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className={`cwv-toast cwv-toast-${t.tone ?? 'info'}`}>
            <div className="cwv-toast-title">{t.title}</div>
            {t.subtitle && <div className="cwv-toast-sub">{t.subtitle}</div>}
          </div>
        ))}
      </div>

      {/* Contextual World Interaction Prompt */}
      {activeInteractable && !infoModal && !dialogueModal && !journalOpen && (
        <button
          type="button"
          className="cwv-interact-prompt"
          onClick={() => {
            audioEngine.unlock();
            triggerInteract();
          }}
        >
          <kbd className="cwv-interact-key">E</kbd>
          <span>{activeInteractable.prompt}</span>
        </button>
      )}

      {/* Character Dialogue Modal */}
      {dialogueModal && (
        <div className="cwv-modal-backdrop" onClick={() => setDialogueModal(null)}>
          <div className="cwv-ornamental-card cwv-dialogue-card" onClick={(e) => e.stopPropagation()}>
            <div className="cwv-dialogue-head">
              <div className="cwv-card-eyebrow">{dialogueModal.role.toUpperCase()}</div>
              {dialogueModal.badge && <span className="cwv-period-tag">{dialogueModal.badge}</span>}
            </div>
            <h2 className="cwv-card-title">{dialogueModal.speaker}</h2>
            <div className="cwv-dialogue-lines">
              {dialogueModal.lines.map((line, i) => (
                <p key={i} className="cwv-card-copy">
                  {line}
                </p>
              ))}
            </div>
            {dialogueModal.choices && dialogueModal.choices.length > 0 && (
              <div className="cwv-dialogue-choices">
                {dialogueModal.choices.map((choice, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="cwv-choice-btn"
                    onClick={() => {
                      audioEngine.playInteract();
                      setDialogueModal({
                        ...dialogueModal,
                        lines: choice.nextLines,
                        entryId: choice.entryId ?? dialogueModal.entryId,
                        choices: dialogueModal.choices?.filter((c) => c.label !== choice.label),
                      });
                    }}
                  >
                    &rsaquo; {choice.label}
                  </button>
                ))}
              </div>
            )}
            <div className="cwv-dialogue-actions">
              {dialogueModal.entryId && (
                <button
                  type="button"
                  className="cwv-menu-btn"
                  style={{ justifyContent: 'center' }}
                  onClick={() => openJournal('encyclopedia', dialogueModal.entryId)}
                >
                  <BookOpen size={14} />
                  <span>READ IN ENCYCLOPEDIA</span>
                </button>
              )}
              <button
                type="button"
                className="cwv-menu-btn cwv-menu-btn-primary cwv-card-close"
                onClick={() => setDialogueModal(null)}
              >
                CONTINUE (E / ESC)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contextual Information Modal */}
      {infoModal && (
        <div className="cwv-modal-backdrop" onClick={() => setInfoModal(null)}>
          <div className="cwv-ornamental-card" onClick={(e) => e.stopPropagation()}>
            <div className="cwv-card-eyebrow">{infoModal.subtitle}</div>
            <h2 className="cwv-card-title">{infoModal.title}</h2>
            <p className="cwv-card-copy">{infoModal.body}</p>
            {infoModal.entryId && (
              <button
                type="button"
                className="cwv-menu-btn"
                style={{ justifyContent: 'center' }}
                onClick={() => openJournal('encyclopedia', infoModal.entryId)}
              >
                <BookOpen size={14} />
                <span>EXPLORE FULL HISTORY</span>
              </button>
            )}
            <button
              type="button"
              className="cwv-menu-btn cwv-menu-btn-primary cwv-card-close"
              onClick={() => setInfoModal(null)}
            >
              CLOSE (E / ESC)
            </button>
          </div>
        </div>
      )}

      {/* Bottom-Left Keycap Hints */}
      <div className="cwv-hud-hints">
        <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>SPACE</kbd> Jump</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>SHIFT</kbd> Sprint</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>V</kbd> Camera</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>E</kbd> Interact</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>J</kbd> Journal</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>ESC</kbd> Pause</span>
      </div>
    </div>
  );
}
