import { useEffect } from 'react';
import { GameCanvas } from './game/scene/GameCanvas';
import { MainMenu } from './components/MainMenu';
import { GameHUD } from './components/GameHUD';
import { PauseMenu } from './components/PauseMenu';
import { SettingsPanel } from './components/SettingsPanel';
import { MobileControls } from './components/MobileControls';
import { LoadingScreen } from './components/LoadingScreen';
import { audioEngine } from './game/audio';
import { useGameStore } from './game/store';

export function App() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.code === 'Escape' || e.keyCode === 27) {
        const store = useGameStore.getState();
        if (store.infoModal) {
          e.preventDefault();
          store.setInfoModal(null);
        } else if (store.settingsOpen) {
          e.preventDefault();
          store.setSettingsOpen(false);
        } else if (store.creditsOpen) {
          e.preventDefault();
          store.setCreditsOpen(false);
        } else if (store.screen === 'playing') {
          e.preventDefault();
          if (document.pointerLockElement) {
            document.exitPointerLock();
          } else {
            store.setScreen('paused');
          }
        } else if (store.screen === 'paused') {
          e.preventDefault();
          store.setScreen('playing');
        }
      }
    };
    const onVisibilityChange = () => {
      audioEngine.setHidden(document.hidden);
    };
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      audioEngine.dispose();
    };
  }, []);

  return (
    <main className="cwv-app" tabIndex={-1}>
      <GameCanvas />
      <LoadingScreen />
      <MainMenu />
      <GameHUD />
      <MobileControls />
      <PauseMenu />
      <SettingsPanel />
    </main>
  );
}

export default App;
