import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GRAPHICS_PRESETS } from '../types';
import { runtimeInput, useGameStore } from '../store';

/**
 * Pure GPU-animated snowfall particle system.
 * Uses a custom ShaderMaterial with per-flake size, speed, wind sway, and
 * soft radial feathering — zero CPU buffer updates per frame!
 * Respects graphics presets, particleDensity slider, and reducedMotion.
 */
export function Snowfall() {
  const quality = useGameStore((s) => s.graphicsQuality);
  const particleDensity = useGameStore((s) => s.graphics.particleDensity);
  const reducedMotion = useGameStore((s) => s.graphics.reducedMotion);
  const timeOfDay = useGameStore((s) => s.graphics.timeOfDay);

  const count = Math.max(
    180,
    Math.round(GRAPHICS_PRESETS[quality].snowCount * Math.max(0.25, particleDensity))
  );
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3); // speed, size, phase
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 116;
      positions[i * 3 + 1] = Math.random() * 34;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 116;
      seeds[i * 3] = 0.9 + Math.random() * 1.9; // fall speed
      seeds[i * 3 + 1] = 2.6 + Math.random() * 5.2; // flake size
      seeds[i * 3 + 2] = Math.random() * Math.PI * 2; // wind phase
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    return geo;
  }, [count]);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.8 },
        uColor: { value: new THREE.Color('#eef5fd') },
        uCenter: { value: new THREE.Vector3(0, 0, 0) },
      },
      vertexShader: `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform vec3 uCenter;
        varying float vAlpha;
        void main() {
          float speed = aSeed.x;
          float size = aSeed.y;
          float phase = aSeed.z;

          vec3 p = position;
          // Wrap volume smoothly around player position
          float box = 110.0;
          float halfBox = box * 0.5;
          p.x = mod(p.x + sin(uTime * 0.55 + phase) * 1.8 + uTime * (0.45 + speed * 0.2) - uCenter.x + halfBox, box) - halfBox + uCenter.x;
          p.z = mod(p.z + cos(uTime * 0.42 + phase * 1.3) * 1.5 + uTime * 0.25 - uCenter.z + halfBox, box) - halfBox + uCenter.z;
          p.y = mod(p.y - uTime * speed, 34.0);

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          float dist = length(mvPosition.xyz);
          gl_PointSize = clamp(size * (120.0 / max(dist, 2.5)), 1.4, 9.0);
          vAlpha = smoothstep(55.0, 12.0, dist) * smoothstep(0.0, 2.5, p.y) * smoothstep(34.0, 29.0, p.y);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c) * 2.0;
          if (d > 1.0) discard;
          float soft = pow(1.0 - d, 1.6);
          gl_FragColor = vec4(uColor, soft * vAlpha * uOpacity);
        }
      `,
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  useFrame((state) => {
    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = reducedMotion ? state.clock.elapsedTime * 0.28 : state.clock.elapsedTime;
    mat.uniforms.uCenter.value.set(runtimeInput.playerX, 0, runtimeInput.playerZ);
    mat.uniforms.uOpacity.value = timeOfDay === 'morning' ? 0.68 : timeOfDay === 'afternoon' ? 0.62 : 0.84;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <primitive object={shaderMaterial} ref={matRef} attach="material" />
    </points>
  );
}
