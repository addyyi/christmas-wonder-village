import { Component, ReactNode, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store';
import { Terrain } from './Terrain';
import { LightingSystem } from './LightingSystem';
import { Snowfall } from './Snowfall';
import { PineVegetation } from './PineVegetation';
import { PlayerController } from './PlayerController';
import { FollowCamera } from './FollowCamera';
import { CollectibleSystem } from './CollectibleSystem';
import { InteractionSystem } from './InteractionSystem';
import { AtmosphereFX } from './AtmosphereFX';
import { TownSquare } from '../locations/TownSquare';
import { SantasWorkshop } from '../locations/SantasWorkshop';
import { CandyCaneStreet } from '../locations/CandyCaneStreet';
import { FrozenLake } from '../locations/FrozenLake';
import { SantasLanding } from '../locations/SantasLanding';
import { HistoryMuseum, SantasHouse } from '../locations/MuseumAndHouse';

function PerfProbe() {
  const { gl } = useThree();
  const perfRef = useRef({ calls: 0, triangles: 0, geometries: 0, textures: 0, programs: 0, fps: 60 });
  const frameRef = useRef(0);
  const accumRef = useRef(0);

  useFrame((_, delta) => {
    frameRef.current++;
    accumRef.current += delta;
    if (frameRef.current < 30) return;
    const avgDt = accumRef.current / frameRef.current;
    const info = gl.info;
    const p = perfRef.current;
    p.calls = info.render.calls;
    p.triangles = info.render.triangles;
    p.geometries = info.memory.geometries;
    p.textures = info.memory.textures;
    p.programs = info.programs?.length ?? 0;
    p.fps = avgDt > 0 ? Math.round(1 / avgDt) : 60;
    (window as unknown as Record<string, unknown>).__CWV_PERF__ = p;
    frameRef.current = 0;
    accumRef.current = 0;
  });
  return null;
}

/**
 * Smoothly lowers internal canvas DPR if frame times slip below ~44 FPS and
 * restores up to the user's configured resolutionScale when comfortably at ~56+ FPS.
 */
function AdaptiveDpr({ targetDpr }: { targetDpr: number }) {
  const { setDpr, gl } = useThree();
  const accumRef = useRef(0);
  const framesRef = useRef(0);
  const curDprRef = useRef(targetDpr);

  useEffect(() => {
    curDprRef.current = targetDpr;
    setDpr(targetDpr);
  }, [targetDpr, setDpr]);

  useFrame((_, delta) => {
    if (delta > 0.25) return;
    accumRef.current += delta;
    framesRef.current++;
    if (framesRef.current < 45) return;
    const fps = framesRef.current / accumRef.current;
    accumRef.current = 0;
    framesRef.current = 0;

    let next = curDprRef.current;
    if (fps < 44 && next > 0.72) {
      next = Math.max(0.72, next - 0.1);
    } else if (fps > 56 && next < targetDpr) {
      next = Math.min(targetDpr, next + 0.05);
    }
    if (Math.abs(next - curDprRef.current) >= 0.04) {
      curDprRef.current = next;
      setDpr(next);
      gl.setPixelRatio(next);
    }
  });
  return null;
}

function ReadyNotifier() {
  const setLoading = useGameStore((s) => s.setLoading);
  const setScreen = useGameStore((s) => s.setScreen);

  useEffect(() => {
    let pct = 25;
    setLoading(pct, 'Generating snow-covered alpine valley...');
    const timer = window.setInterval(() => {
      pct += 26;
      if (pct >= 100) {
        window.clearInterval(timer);
        setLoading(100, 'Wonder Village ready');
        window.setTimeout(() => {
          if (useGameStore.getState().screen === 'loading') {
            setScreen('menu');
          }
        }, 200);
      } else {
        setLoading(
          pct,
          pct < 60
            ? 'Illuminating Town Square, Museum and cottages...'
            : 'Preparing Santa, elves, snowfall and reindeer...'
        );
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, [setLoading, setScreen]);

  return null;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' };
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="cwv-error-screen">
          <h2>3D Scene Unavailable</h2>
          <p>{this.state.message || 'WebGL failed to initialize in this browser.'}</p>
          <p style={{ fontSize: '0.82rem', opacity: 0.72 }}>
            Try enabling hardware acceleration or switching to a WebGL-capable browser.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export function GameCanvas() {
  const graphics = useGameStore((s) => s.graphics);
  const clampedDpr = Math.max(0.65, Math.min(1.75, graphics.resolutionScale));

  return (
    <SceneErrorBoundary>
      <div className="cwv-canvas-wrap">
        <Canvas
          shadows={graphics.shadowsEnabled}
          dpr={clampedDpr}
          camera={{ fov: 50, near: 0.25, far: 300, position: [6, 8, 34] }}
          gl={{
            antialias: graphics.quality !== 'low',
            stencil: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
            powerPreference: 'high-performance',
          }}
        >
          <Suspense fallback={null}>
            <LightingSystem />
            <Terrain />
            <PineVegetation />

            {/* Seven Interconnected Village Locations + Entrance */}
            <TownSquare />
            <HistoryMuseum />
            <SantasHouse />
            <SantasWorkshop />
            <CandyCaneStreet />
            <FrozenLake />
            <SantasLanding />

            {/* Gameplay Systems */}
            <CollectibleSystem />
            <InteractionSystem />
            <PlayerController />
            <FollowCamera />
            <Snowfall />
            <AtmosphereFX />
            <AdaptiveDpr targetDpr={clampedDpr} />
            <PerfProbe />
            <ReadyNotifier />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
