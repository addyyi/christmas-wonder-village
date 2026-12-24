import { Component, ReactNode, Suspense, useEffect } from 'react';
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
  useFrame(() => {
    const info = gl.info;
    (window as unknown as Record<string, unknown>).__CWV_PERF__ = {
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs?.length ?? 0,
    };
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
            <PerfProbe />
            <ReadyNotifier />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
