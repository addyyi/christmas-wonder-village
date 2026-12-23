import { Gift, Pause, Snowflake, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../game/audio';
import { getLocationMeta, useGameStore } from '../game/store';
import { PRESENTS_DATA } from '../game/worldData';

export function GameHUD() {
  const screen = useGameStore((s) => s.screen);
  const currentLocationId = useGameStore((s) => s.currentLocationId);
  const collected = useGameStore((s) => s.collectedPresentIds);
  const treeLit = useGameStore((s) => s.treeLit);
  const activeInteractable = useGameStore((s) => s.activeInteractable);
  const infoModal = useGameStore((s) => s.infoModal);
  const toasts = useGameStore((s) => s.toasts);
  const audio = useGameStore((s) => s.audio);
  const setScreen = useGameStore((s) => s.setScreen);
  const setInfoModal = useGameStore((s) => s.setInfoModal);
  const updateAudio = useGameStore((s) => s.updateAudio);
  const triggerInteract = useGameStore((s) => s.triggerInteract);

  if (screen !== 'playing') return null;

  const location = getLocationMeta(currentLocationId);
  const totalPresents = PRESENTS_DATA.length;
  const pct = (collected.length / totalPresents) * 100;
  const muted = !audio.musicEnabled && !audio.sfxEnabled;

  const toggleMute = () => {
    audioEngine.unlock();
    const nextEnabled = muted;
    const next = { ...audio, musicEnabled: nextEnabled, sfxEnabled: nextEnabled };
    updateAudio(next);
    audioEngine.applySettings(next);
  };

  return (
    <div className="cwv-hud">
      {/* Top-Left Location & Presents Counter (Reference 17) */}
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
              PRESENTS DISCOVERED: <strong>{collected.length}</strong> / {totalPresents}
            </div>
            <div className="cwv-presents-bar">
              <div className="cwv-presents-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {treeLit && (
          <div className="cwv-lit-pill">
            &#10022; TREE ILLUMINATED
          </div>
        )}
      </div>

      {/* Top-Right Compact Controls */}
      <div className="cwv-hud-top-right">
        <button
          type="button"
          className="cwv-icon-btn"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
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
        >
          <Pause size={18} />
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

      {/* Contextual World Interaction Prompt (Reference 17) */}
      {activeInteractable && !infoModal && (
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

      {/* Contextual Information Modal (Sleigh / Notice Board / Stall) */}
      {infoModal && (
        <div className="cwv-modal-backdrop" onClick={() => setInfoModal(null)}>
          <div className="cwv-ornamental-card" onClick={(e) => e.stopPropagation()}>
            <div className="cwv-card-eyebrow">{infoModal.subtitle}</div>
            <h2 className="cwv-card-title">{infoModal.title}</h2>
            <p className="cwv-card-copy">{infoModal.body}</p>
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

      {/* Bottom-Left Keycap Hints (Desktop) */}
      <div className="cwv-hud-hints">
        <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>SHIFT</kbd> Sprint</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>E</kbd> Interact</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>DRAG</kbd> Look</span>
        <span className="cwv-sep">&bull;</span>
        <span><kbd>ESC</kbd> Pause</span>
      </div>
    </div>
  );
}
