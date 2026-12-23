import { audioEngine } from '../game/audio';
import { useGameStore } from '../game/store';
import { GraphicsQuality } from '../game/types';

export function SettingsPanel() {
  const settingsOpen = useGameStore((s) => s.settingsOpen);
  const setSettingsOpen = useGameStore((s) => s.setSettingsOpen);
  const graphicsQuality = useGameStore((s) => s.graphicsQuality);
  const setGraphicsQuality = useGameStore((s) => s.setGraphicsQuality);
  const audio = useGameStore((s) => s.audio);
  const updateAudio = useGameStore((s) => s.updateAudio);

  if (!settingsOpen) return null;

  const qualities: GraphicsQuality[] = ['low', 'balanced', 'high'];

  return (
    <div className="cwv-modal-backdrop" onClick={() => setSettingsOpen(false)}>
      <div className="cwv-ornamental-card" onClick={(e) => e.stopPropagation()}>
        <div className="cwv-card-eyebrow">CHRISTMAS WONDER VILLAGE</div>
        <h2 className="cwv-card-title">SETTINGS</h2>
        <div className="cwv-pause-divider" />

        <div className="cwv-pause-section">
          <div className="cwv-section-label">GRAPHICS QUALITY</div>
          <div className="cwv-segmented">
            {qualities.map((q) => (
              <button
                key={q}
                type="button"
                className={`cwv-seg-btn ${graphicsQuality === q ? 'active' : ''}`}
                onClick={() => setGraphicsQuality(q)}
              >
                {q.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">AUDIO TOGGLES</div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={audio.musicEnabled}
                onChange={(e) => {
                  const next = { ...audio, musicEnabled: e.target.checked };
                  updateAudio(next);
                  audioEngine.applySettings(next);
                }}
              />
              <span>Festive Music &amp; Wind Ambience</span>
            </label>
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={audio.sfxEnabled}
                onChange={(e) => {
                  const next = { ...audio, sfxEnabled: e.target.checked };
                  updateAudio(next);
                  audioEngine.applySettings(next);
                }}
              />
              <span>Footsteps &amp; Interaction Sound Effects</span>
            </label>
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">DATA PERSISTENCE</div>
          <p className="cwv-card-copy cwv-card-muted">
            Session mode (in-memory). Zero browser LocalStorage or IndexedDB writes.
          </p>
        </div>

        <button
          type="button"
          className="cwv-menu-btn cwv-menu-btn-primary cwv-card-close"
          onClick={() => setSettingsOpen(false)}
        >
          DONE
        </button>
      </div>
    </div>
  );
}
