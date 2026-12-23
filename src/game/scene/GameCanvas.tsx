import { Component, ReactNode, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { GRAPHICS_PRESETS } from '../types';
import { useGameStore } from '../store';
import { getMaterials } from '../textures';
import { Terrain } from './Terrain';
import { LightingSystem } from './LightingSystem';
import { Snowfall } from './Snowfall';
import { PineVegetation } from './PineVegetation';
import { PlayerController } from './PlayerController';
import { FollowCamera } from './FollowCamera';
import { CollectibleSystem } from './CollectibleSystem';
import { InteractionSystem } from './InteractionSystem';
import { TownSquare } from '../locations/TownSquare';
import { SantasWorkshop } from '../locations/SantasWorkshop';
import { CandyCaneStreet } from '../locations/CandyCaneStreet';
import { FrozenLake } from '../locations/FrozenLake';
import { SantasLanding } from '../locations/SantasLanding';

function ReadyNotifier() {
  const setLoading = useGameStore((s) => s.setLoading);
  const setScreen = useGameStore((s) => s.setScreen);

  useEffect(() => {
    let pct = 20;
    setLoading(pct, 'Generating snow-covered alpine valley...');
    const timer = window.setInterval(() => {
      pct += 28;
      if (pct >= 100) {
        window.clearInterval(timer);
        setLoading(100, 'Wonder Village ready');
        window.setTimeout(() => {
          if (useGameStore.getState().screen === 'loading') {
            setScreen('menu');
          }
        }, 250);
      } else {
        setLoading(
          pct,
          pct < 60
            ? 'Illuminating Town Square and cottages...'
            : 'Preparing snowfall and reindeer stable...'
        );
      }
    }, 180);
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
        </div>
      );
    }
    return this.props.children;
  }
}

export function GameCanvas() {
  const quality = useGameStore((s) => s.graphicsQuality);
  const preset = GRAPHICS_PRESETS[quality];

  useEffect(() => {
    return () => {
      getMaterials().dispose();
    };
  }, []);

  return (
    <SceneErrorBoundary>
      <div className="cwv-canvas-wrap">
        <Canvas
          shadows={preset.shadows}
          dpr={preset.dpr}
          camera={{ fov: 50, near: 0.25, far: 300, position: [6, 8, 34] }}
          gl={{
            antialias: quality !== 'low',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            powerPreference: 'high-performance',
          }}
        >
          <color attach="background" args={['#132238']} />
          <Suspense fallback={null}>
            <LightingSystem />
            <Terrain />
            <PineVegetation />

            {/* Five Interconnected Village Locations + Entrance */}
            <TownSquare />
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
            <ReadyNotifier />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
