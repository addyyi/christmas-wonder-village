import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GRAPHICS_PRESETS } from '../types';
import { useGameStore } from '../store';

/**
 * GPU-friendly continuous multi-layer snowfall particle system.
 * Adapts particle density dynamically to Low / Balanced / High graphics presets.
 */
export function Snowfall() {
  const quality = useGameStore((s) => s.graphicsQuality);
  const count = GRAPHICS_PRESETS[quality].snowCount;
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, speeds, drifts } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const drf = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 130;
      positions[i * 3 + 1] = Math.random() * 34;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 130;
      spd[i] = 1.0 + Math.random() * 1.8;
      drf[i] = Math.random() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: spd, drifts: drf };
  }, [count]);

  const spriteTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, 'rgba(245,250,255,0.95)');
    grad.addColorStop(0.45, 'rgba(225,238,252,0.55)');
    grad.addColorStop(1, 'rgba(225,238,252,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      spriteTex.dispose();
    };
  }, [spriteTex]);

  useFrame((state, delta) => {
    if (document.hidden) return;
    const pts = pointsRef.current;
    if (!pts) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pos = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] -= speeds[i] * dt;
      arr[idx] += Math.sin(t * 0.45 + drifts[i]) * 0.45 * dt + 0.25 * dt;
      if (arr[idx + 1] < 0) {
        arr[idx + 1] = 32 + Math.random() * 4;
      }
      if (arr[idx] > 65) arr[idx] = -65;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        map={spriteTex}
        size={0.34}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
        color="#eaf2fb"
      />
    </points>
  );
}
