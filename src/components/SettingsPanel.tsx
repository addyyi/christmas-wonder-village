import { audioEngine } from '../game/audio';
import { useGameStore } from '../game/store';
import { GraphicsQuality, TimeOfDayMode } from '../game/types';

export function SettingsPanel() {
  const settingsOpen = useGameStore((s) => s.settingsOpen);
  const setSettingsOpen = useGameStore((s) => s.setSettingsOpen);
  const graphics = useGameStore((s) => s.graphics);
  const setGraphicsQuality = useGameStore((s) => s.setGraphicsQuality);
  const updateGraphics = useGameStore((s) => s.updateGraphics);
  const setTimeOfDay = useGameStore((s) => s.setTimeOfDay);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const setCameraMode = useGameStore((s) => s.setCameraMode);
  const audio = useGameStore((s) => s.audio);
  const updateAudio = useGameStore((s) => s.updateAudio);

  if (!settingsOpen) return null;

  const qualities: GraphicsQuality[] = ['low', 'balanced', 'high'];
  const times: TimeOfDayMode[] = ['morning', 'afternoon', 'evening', 'night'];
  const shadowResOptions: Array<512 | 1024 | 2048> = [512, 1024, 2048];

  return (
    <div className="cwv-modal-backdrop" onClick={() => setSettingsOpen(false)}>
      <div className="cwv-ornamental-card cwv-settings-card" onClick={(e) => e.stopPropagation()}>
        <div className="cwv-card-eyebrow">CHRISTMAS WONDER VILLAGE</div>
        <h2 className="cwv-card-title">SETTINGS</h2>
        <div className="cwv-pause-divider" />

        <div className="cwv-pause-section">
          <div className="cwv-section-label">CAMERA PERSPECTIVE (OR PRESS V)</div>
          <div className="cwv-segmented">
            <button
              type="button"
              className={`cwv-seg-btn ${cameraMode === 'third-person' ? 'active' : ''}`}
              onClick={() => setCameraMode('third-person')}
            >
              THIRD-PERSON
            </button>
            <button
              type="button"
              className={`cwv-seg-btn ${cameraMode === 'first-person' ? 'active' : ''}`}
              onClick={() => setCameraMode('first-person')}
            >
              FIRST-PERSON
            </button>
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={graphics.headBobEnabled}
                onChange={(e) => updateGraphics({ headBobEnabled: e.target.checked })}
              />
              <span>First-Person Head Bob</span>
            </label>
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">TIME OF DAY</div>
          <div className="cwv-segmented cwv-seg-4">
            {times.map((t) => (
              <button
                key={t}
                type="button"
                className={`cwv-seg-btn ${graphics.timeOfDay === t ? 'active' : ''}`}
                onClick={() => setTimeOfDay(t)}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">GRAPHICS PRESET</div>
          <div className="cwv-segmented">
            {qualities.map((q) => (
              <button
                key={q}
                type="button"
                className={`cwv-seg-btn ${graphics.quality === q ? 'active' : ''}`}
                onClick={() => setGraphicsQuality(q)}
              >
                {q.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="cwv-slider-row">
            <span>RES SCALE</span>
            <input
              type="range"
              min={65}
              max={175}
              step={5}
              value={Math.round(graphics.resolutionScale * 100)}
              className="cwv-gold-slider"
              onChange={(e) => updateGraphics({ resolutionScale: Number(e.target.value) / 100 })}
            />
            <span className="cwv-pct">{Math.round(graphics.resolutionScale * 100)}%</span>
          </div>
          <div className="cwv-slider-row">
            <span>SNOW</span>
            <input
              type="range"
              min={25}
              max={125}
              step={5}
              value={Math.round(graphics.particleDensity * 100)}
              className="cwv-gold-slider"
              onChange={(e) => updateGraphics({ particleDensity: Number(e.target.value) / 100 })}
            />
            <span className="cwv-pct">{Math.round(graphics.particleDensity * 100)}%</span>
          </div>
          <div className="cwv-slider-row">
            <span>VIEW DIST</span>
            <input
              type="range"
              min={110}
              max={210}
              step={10}
              value={graphics.viewDistance}
              className="cwv-gold-slider"
              onChange={(e) => updateGraphics({ viewDistance: Number(e.target.value) })}
            />
            <span className="cwv-pct">{graphics.viewDistance}m</span>
          </div>
          <div className="cwv-section-label" style={{ marginTop: 4 }}>SHADOW RESOLUTION</div>
          <div className="cwv-segmented">
            {shadowResOptions.map((res) => (
              <button
                key={res}
                type="button"
                className={`cwv-seg-btn ${graphics.shadowsEnabled && graphics.shadowResolution === res ? 'active' : ''}`}
                onClick={() => updateGraphics({ shadowsEnabled: true, shadowResolution: res })}
              >
                {res}px
              </button>
            ))}
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={graphics.shadowsEnabled}
                onChange={(e) => updateGraphics({ shadowsEnabled: e.target.checked })}
              />
              <span>Dynamic Shadows</span>
            </label>
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={graphics.effectsEnabled}
                onChange={(e) => updateGraphics({ effectsEnabled: e.target.checked })}
              />
              <span>Celebration Sparkles &amp; Effects</span>
            </label>
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={graphics.reducedMotion}
                onChange={(e) => updateGraphics({ reducedMotion: e.target.checked })}
              />
              <span>Reduced Motion (gentle camera &amp; snow)</span>
            </label>
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">AUDIO CHANNELS</div>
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
              <span>Music Box Melody</span>
            </label>
          </div>
          <div className="cwv-toggle-row">
            <label>
              <input
                type="checkbox"
                checked={audio.ambientEnabled}
                onChange={(e) => {
                  const next = { ...audio, ambientEnabled: e.target.checked };
                  updateAudio(next);
                  audioEngine.applySettings(next);
                }}
              />
              <span>Winter Wind Ambience</span>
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
              <span>Footsteps, Bells &amp; SFX</span>
            </label>
          </div>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">DATA PERSISTENCE</div>
          <p className="cwv-card-copy cwv-card-muted">
            Session mode (in-memory adapter v2). Zero browser LocalStorage or IndexedDB writes.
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
