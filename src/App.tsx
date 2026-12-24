import { useEffect } from 'react';
import { GameCanvas } from './game/scene/GameCanvas';
import { MainMenu } from './components/MainMenu';
import { GameHUD } from './components/GameHUD';
import { PauseMenu } from './components/PauseMenu';
import { SettingsPanel } from './components/SettingsPanel';
import { MobileControls } from './components/MobileControls';
import { LoadingScreen } from './components/LoadingScreen';
import { JournalModal } from './components/JournalModal';
import { audioEngine } from './game/audio';
import { useGameStore } from './game/store';

export function App() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.code === 'Escape') {
        const store = useGameStore.getState();
        if (store.journalOpen) {
          store.closeJournal();
        } else if (store.dialogueModal) {
          store.setDialogueModal(null);
        } else if (store.infoModal) {
          store.setInfoModal(null);
        } else if (store.settingsOpen) {
          store.setSettingsOpen(false);
        } else if (store.creditsOpen) {
          store.setCreditsOpen(false);
        } else if (store.screen === 'playing') {
          if (document.pointerLockElement) {
            document.exitPointerLock();
          } else {
            store.setScreen('paused');
          }
        } else if (store.screen === 'paused') {
          store.setScreen('playing');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      audioEngine.dispose();
    };
  }, []);

  return (
    <main className="cwv-app">
      <GameCanvas />
      <LoadingScreen />
      <MainMenu />
      <GameHUD />
      <MobileControls />
      <JournalModal />
      <PauseMenu />
      <SettingsPanel />
    </main>
  );
}

export default App;
