import { BookOpen, LogOut, RotateCcw, Settings, Volume2 } from 'lucide-react';
import { audioEngine } from '../game/audio';
import { useGameStore } from '../game/store';
import { GraphicsQuality, TimeOfDayMode } from '../game/types';

export function PauseMenu() {
  const screen = useGameStore((s) => s.screen);
  const graphicsQuality = useGameStore((s) => s.graphicsQuality);
  const timeOfDay = useGameStore((s) => s.graphics.timeOfDay);
  const audio = useGameStore((s) => s.audio);
  const setScreen = useGameStore((s) => s.setScreen);
  const setSettingsOpen = useGameStore((s) => s.setSettingsOpen);
  const openJournal = useGameStore((s) => s.openJournal);
  const setGraphicsQuality = useGameStore((s) => s.setGraphicsQuality);
  const setTimeOfDay = useGameStore((s) => s.setTimeOfDay);
  const updateAudio = useGameStore((s) => s.updateAudio);
  const resetProgress = useGameStore((s) => s.resetProgress);

  if (screen !== 'paused') return null;

  const qualities: GraphicsQuality[] = ['low', 'balanced', 'high'];
  const times: TimeOfDayMode[] = ['morning', 'afternoon', 'evening', 'night'];

  return (
    <div className="cwv-modal-backdrop cwv-pause-backdrop">
      <div className="cwv-ornamental-card cwv-pause-card">
        <div className="cwv-card-eyebrow">CHRISTMAS WONDER VILLAGE</div>
        <h2 className="cwv-card-title cwv-pause-title">PAUSE</h2>
        <div className="cwv-pause-divider" />

        <div className="cwv-pause-actions">
          <button
            type="button"
            className="cwv-menu-btn cwv-menu-btn-primary"
            onClick={() => {
              audioEngine.playInteract();
              setScreen('playing');
            }}
          >
            <span className="cwv-diamond" />
            <span>RESUME</span>
          </button>

          <button
            type="button"
            className="cwv-menu-btn"
            onClick={() => {
              audioEngine.playInteract();
              setScreen('playing');
              openJournal('encyclopedia');
            }}
          >
            <BookOpen size={15} />
            <span>JOURNAL &amp; ENCYCLOPEDIA</span>
          </button>

          <button
            type="button"
            className="cwv-menu-btn"
            onClick={() => {
              audioEngine.playInteract();
              setSettingsOpen(true);
            }}
          >
            <Settings size={15} />
            <span>SETTINGS</span>
          </button>
        </div>

        <div className="cwv-pause-section">
          <div className="cwv-section-label">TIME OF DAY</div>
          <div className="cwv-segmented cwv-seg-4">
            {times.map((t) => (
              <button
                key={t}
                type="button"
                className={`cwv-seg-btn ${timeOfDay === t ? 'active' : ''}`}
                onClick={() => setTimeOfDay(t)}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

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
          <div className="cwv-section-label">AUDIO CONTROLS</div>
          <div className="cwv-slider-row">
            <span><Volume2 size={13} /> MASTER</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(audio.masterVolume * 100)}
              className="cwv-gold-slider"
              onChange={(e) => {
                const next = { ...audio, masterVolume: Number(e.target.value) / 100 };
                updateAudio(next);
                audioEngine.applySettings(next);
              }}
            />
            <span className="cwv-pct">{Math.round(audio.masterVolume * 100)}%</span>
          </div>
          <div className="cwv-slider-row">
            <span>MUSIC</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(audio.musicVolume * 100)}
              className="cwv-gold-slider"
              onChange={(e) => {
                const next = { ...audio, musicVolume: Number(e.target.value) / 100 };
                updateAudio(next);
                audioEngine.applySettings(next);
              }}
            />
            <span className="cwv-pct">{Math.round(audio.musicVolume * 100)}%</span>
          </div>
          <div className="cwv-slider-row">
            <span>AMBIENT</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(audio.ambientVolume * 100)}
              className="cwv-gold-slider"
              onChange={(e) => {
                const next = { ...audio, ambientVolume: Number(e.target.value) / 100 };
                updateAudio(next);
                audioEngine.applySettings(next);
              }}
            />
            <span className="cwv-pct">{Math.round(audio.ambientVolume * 100)}%</span>
          </div>
          <div className="cwv-slider-row">
            <span>SFX</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(audio.sfxVolume * 100)}
              className="cwv-gold-slider"
              onChange={(e) => {
                const next = { ...audio, sfxVolume: Number(e.target.value) / 100 };
                updateAudio(next);
                audioEngine.applySettings(next);
              }}
            />
            <span className="cwv-pct">{Math.round(audio.sfxVolume * 100)}%</span>
          </div>
        </div>

        <div className="cwv-pause-footer-actions">
          <button
            type="button"
            className="cwv-ghost-btn"
            onClick={() => {
              audioEngine.playInteract();
              resetProgress();
              setScreen('playing');
            }}
          >
            <RotateCcw size={14} />
            <span>RESTART PROGRESS</span>
          </button>
          <button
            type="button"
            className="cwv-ghost-btn"
            onClick={() => {
              audioEngine.playInteract();
              setScreen('menu');
            }}
          >
            <LogOut size={14} />
            <span>RETURN TO MAIN MENU</span>
          </button>
        </div>

        <div className="cwv-pause-hint">
          <kbd>ESC</kbd> RESUME GAME
        </div>
      </div>
    </div>
  );
}
