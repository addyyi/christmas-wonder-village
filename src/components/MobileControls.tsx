import { useRef, useState } from 'react';
import { ArrowUp, Eye, Footprints, Hand } from 'lucide-react';
import { audioEngine } from '../game/audio';
import { runtimeInput, useGameStore } from '../game/store';

/**
 * Responsive touch controls for mobile/tablet viewports:
 * - Left virtual joystick for movement
 * - Right swipe pad for camera rotation
 * - Camera switch (1P/3P), Jump, Sprint & Interact action buttons
 */
export function MobileControls() {
  const screen = useGameStore((s) => s.screen);
  const cameraMode = useGameStore((s) => s.cameraMode);
  const toggleCameraMode = useGameStore((s) => s.toggleCameraMode);
  const activeInteractable = useGameStore((s) => s.activeInteractable);
  const triggerInteract = useGameStore((s) => s.triggerInteract);
  const triggerJump = useGameStore((s) => s.triggerJump);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const originRef = useRef<{ x: number; y: number } | null>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  if (screen !== 'playing') return null;

  const handleJoyStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    originRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleJoyMove = (e: React.TouchEvent) => {
    if (!originRef.current) return;
    const t = e.touches[0];
    const maxR = 40;
    const dx = t.clientX - originRef.current.x;
    const dy = t.clientY - originRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = dist > maxR ? maxR / dist : 1;
    const cx = dx * clamped;
    const cy = dy * clamped;
    setKnob({ x: cx, y: cy });
    runtimeInput.moveX = cx / maxR;
    runtimeInput.moveY = cy / maxR;
  };

  const handleJoyEnd = () => {
    originRef.current = null;
    setKnob({ x: 0, y: 0 });
    runtimeInput.moveX = 0;
    runtimeInput.moveY = 0;
  };

  const handleSwipeStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleSwipeMove = (e: React.TouchEvent) => {
    if (!swipeRef.current) return;
    const t = e.touches[0];
    const dx = t.clientX - swipeRef.current.x;
    const dy = t.clientY - swipeRef.current.y;
    swipeRef.current = { x: t.clientX, y: t.clientY };
    const isFp = cameraMode === 'first-person';
    runtimeInput.yaw -= dx * 0.0065;
    runtimeInput.pitch = isFp
      ? Math.max(-0.95, Math.min(0.95, runtimeInput.pitch - dy * 0.0045))
      : Math.max(0.08, Math.min(0.85, runtimeInput.pitch + dy * 0.005));
  };

  const handleSwipeEnd = () => {
    swipeRef.current = null;
  };

  return (
    <div className="cwv-mobile-controls">
      {/* Right camera swipe region */}
      <div
        className="cwv-swipe-zone"
        onTouchStart={handleSwipeStart}
        onTouchMove={handleSwipeMove}
        onTouchEnd={handleSwipeEnd}
      />

      {/* Left virtual joystick */}
      <div
        className="cwv-joystick-base"
        onTouchStart={handleJoyStart}
        onTouchMove={handleJoyMove}
        onTouchEnd={handleJoyEnd}
      >
        <div
          className="cwv-joystick-knob"
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        />
      </div>

      {/* Action buttons */}
      <div className="cwv-mobile-actions">
        <button
          type="button"
          className="cwv-touch-btn"
          onClick={() => {
            audioEngine.unlock();
            audioEngine.playInteract();
            toggleCameraMode();
          }}
          aria-label="Switch Camera Perspective"
        >
          <Eye size={18} />
        </button>
        <button
          type="button"
          className="cwv-touch-btn"
          onClick={() => {
            audioEngine.unlock();
            triggerJump();
          }}
          aria-label="Jump"
        >
          <ArrowUp size={20} />
        </button>
        <button
          type="button"
          className="cwv-touch-btn"
          onTouchStart={() => {
            runtimeInput.sprint = true;
          }}
          onTouchEnd={() => {
            runtimeInput.sprint = false;
          }}
          aria-label="Sprint"
        >
          <Footprints size={20} />
        </button>
        <button
          type="button"
          className={`cwv-touch-btn ${activeInteractable ? 'cwv-touch-btn-active' : ''}`}
          onClick={() => {
            audioEngine.unlock();
            triggerInteract();
          }}
          aria-label="Interact"
        >
          <Hand size={20} />
        </button>
      </div>
    </div>
  );
}
