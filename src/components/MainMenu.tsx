import { Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../game/audio';
import { useGameStore } from '../game/store';

export function MainMenu() {
  const screen = useGameStore((s) => s.screen);
  const audio = useGameStore((s) => s.audio);
  const setScreen = useGameStore((s) => s.setScreen);
  const setSettingsOpen = useGameStore((s) => s.setSettingsOpen);
  const setCreditsOpen = useGameStore((s) => s.setCreditsOpen);
  const creditsOpen = useGameStore((s) => s.creditsOpen);
  const updateAudio = useGameStore((s) => s.updateAudio);

  if (screen !== 'menu') return null;

  const enterVillage = () => {
    audioEngine.unlock();
    audioEngine.playInteract();
    setScreen('playing');
  };

  const toggleMute = () => {
    audioEngine.unlock();
    const nextEnabled = !(audio.musicEnabled || audio.sfxEnabled);
    const next = { ...audio, musicEnabled: nextEnabled, sfxEnabled: nextEnabled };
    updateAudio(next);
    audioEngine.applySettings(next);
  };

  return (
    <div className="cwv-menu-overlay">
      <div className="cwv-menu-vignette" />
      <div className="cwv-menu-panel">
        <div className="cwv-menu-title-block">
          <div className="cwv-eyebrow">
            <span className="cwv-ornament-line" />
            <span>CHRISTMAS</span>
            <span className="cwv-ornament-line" />
          </div>
          <h1 className="cwv-hero-title">
            WONDER
            <br />
            VILLAGE
          </h1>
          <div className="cwv-subtitle-row">
            <span className="cwv-hairline" />
            <span>A WINTER ADVENTURE</span>
            <span className="cwv-hairline" />
          </div>
        </div>

        <nav className="cwv-menu-nav" aria-label="Main Menu">
          <button
            type="button"
            className="cwv-menu-btn cwv-menu-btn-primary"
            onClick={enterVillage}
          >
            <span className="cwv-diamond" />
            <span>ENTER VILLAGE</span>
          </button>

          <button
            type="button"
            className="cwv-menu-btn"
            onClick={() => {
              audioEngine.unlock();
              audioEngine.playInteract();
              useGameStore.getState().openJournal('encyclopedia');
            }}
          >
            <span className="cwv-dot" />
            <span>ENCYCLOPEDIA</span>
          </button>

          <button
            type="button"
            className="cwv-menu-btn"
            onClick={() => {
              audioEngine.unlock();
              audioEngine.playInteract();
              setSettingsOpen(true);
            }}
          >
            <span className="cwv-dot" />
            <span>SETTINGS</span>
          </button>

          <div className="cwv-menu-audio-row">
            <button
              type="button"
              className="cwv-menu-audio-toggle"
              onClick={toggleMute}
              aria-label="Toggle Sound"
            >
              {audio.musicEnabled || audio.sfxEnabled ? (
                <Volume2 size={15} />
              ) : (
                <VolumeX size={15} />
              )}
              <span>SOUND &amp; AUDIO</span>
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(audio.masterVolume * 100)}
              onChange={(e) => {
                audioEngine.unlock();
                const v = Number(e.target.value) / 100;
                const next = { ...audio, masterVolume: v };
                updateAudio(next);
                audioEngine.applySettings(next);
              }}
              aria-label="Master Volume"
              className="cwv-gold-slider"
            />
          </div>

          <button
            type="button"
            className="cwv-menu-btn"
            onClick={() => {
              audioEngine.unlock();
              audioEngine.playInteract();
              setCreditsOpen(true);
            }}
          >
            <span className="cwv-dot" />
            <span>CREDITS</span>
          </button>
        </nav>

        <div className="cwv-menu-footer">
          <span className="cwv-version">v2.0 &bull; WONDER EDITION</span>
          <div className="cwv-hints">
            <kbd>WASD</kbd> Move <span className="cwv-sep">&bull;</span>{' '}
            <kbd>E</kbd> Interact <span className="cwv-sep">&bull;</span>{' '}
            <kbd>J</kbd> Journal
          </div>
        </div>
      </div>

      {creditsOpen && (
        <div className="cwv-modal-backdrop" onClick={() => setCreditsOpen(false)}>
          <div className="cwv-ornamental-card" onClick={(e) => e.stopPropagation()}>
            <div className="cwv-card-eyebrow">CHRISTMAS WONDER VILLAGE</div>
            <h2 className="cwv-card-title">CREDITS</h2>
            <p className="cwv-card-copy">
              An interactive 3D alpine winter exploration game built with React,
              TypeScript, Three.js, and React Three Fiber.
            </p>
            <p className="cwv-card-copy cwv-card-muted">
              All 3D environments, procedural PBR textures, and original Web Audio
              ambience are generated directly in-repo with zero external copyrighted assets.
              Session progress is stored in memory to respect the cloud-only development policy.
            </p>
            <button
              type="button"
              className="cwv-menu-btn cwv-menu-btn-primary cwv-card-close"
              onClick={() => setCreditsOpen(false)}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
