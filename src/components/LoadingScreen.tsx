import { Snowflake } from 'lucide-react';
import { useGameStore } from '../game/store';

export function LoadingScreen() {
  const screen = useGameStore((s) => s.screen);
  const progress = useGameStore((s) => s.loadingProgress);
  const label = useGameStore((s) => s.loadingLabel);

  if (screen !== 'loading') return null;

  return (
    <div className="cwv-loading-screen">
      <div className="cwv-loading-card">
        <Snowflake size={28} className="cwv-gold-icon cwv-spin-slow" />
        <div className="cwv-card-eyebrow">CHRISTMAS</div>
        <h1 className="cwv-loading-title">WONDER VILLAGE</h1>
        <div className="cwv-loading-bar">
          <div className="cwv-loading-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="cwv-loading-label">{label}</div>
      </div>
    </div>
  );
}
