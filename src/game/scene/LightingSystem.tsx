import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { TimeOfDayMode } from '../types';
import { useGameStore } from '../store';

interface TimePreset {
  bg: string;
  fog: string;
  top: string;
  mid: string;
  horizon: string;
  keyColor: string;
  keyIntensity: number;
  keyPos: [number, number, number];
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  rimColor: string;
  rimIntensity: number;
  starOpacity: number;
  isMoon: boolean;
  orbColor: string;
}

const TIME_PRESETS: Record<TimeOfDayMode, TimePreset> = {
  morning: {
    bg: '#8fb4d9',
    fog: '#b9d1ea',
    top: '#3f76b3',
    mid: '#7ba7d4',
    horizon: '#e8d9c8',
    keyColor: '#fff1d9',
    keyIntensity: 2.1,
    keyPos: [55, 38, 46],
    hemiSky: '#c7dff5',
    hemiGround: '#6f7e8c',
    hemiIntensity: 1.05,
    ambientColor: '#dbe9f7',
    ambientIntensity: 0.45,
    rimColor: '#a2c2e6',
    rimIntensity: 0.55,
    starOpacity: 0.0,
    isMoon: false,
    orbColor: '#fff3cf',
  },
  afternoon: {
    bg: '#6d98c4',
    fog: '#a3bfd9',
    top: '#2e639e',
    mid: '#6795c4',
    horizon: '#dbe3ec',
    keyColor: '#fff7e6',
    keyIntensity: 2.35,
    keyPos: [-45, 58, 52],
    hemiSky: '#d3e5f7',
    hemiGround: '#5d6b78',
    hemiIntensity: 1.08,
    ambientColor: '#d0e0f0',
    ambientIntensity: 0.46,
    rimColor: '#90b4db',
    rimIntensity: 0.5,
    starOpacity: 0.0,
    isMoon: false,
    orbColor: '#fff8de',
  },
  evening: {
    bg: '#1c304c',
    fog: '#2c4463',
    top: '#0f1f38',
    mid: '#233d61',
    horizon: '#536c8a',
    keyColor: '#d1e3fb',
    keyIntensity: 1.65,
    keyPos: [44, 52, 42],
    hemiSky: '#90b4de',
    hemiGround: '#3c495d',
    hemiIntensity: 0.98,
    ambientColor: '#9ab6d6',
    ambientIntensity: 0.42,
    rimColor: '#7ea2cc',
    rimIntensity: 0.55,
    starOpacity: 0.72,
    isMoon: true,
    orbColor: '#eef4fc',
  },
  night: {
    bg: '#0c1626',
    fog: '#18283e',
    top: '#060d19',
    mid: '#122238',
    horizon: '#283c57',
    keyColor: '#adc9ed',
    keyIntensity: 1.25,
    keyPos: [48, 56, 36],
    hemiSky: '#688cb8',
    hemiGround: '#242e3e',
    hemiIntensity: 0.78,
    ambientColor: '#7795b8',
    ambientIntensity: 0.34,
    rimColor: '#5678a1',
    rimIntensity: 0.48,
    starOpacity: 0.95,
    isMoon: true,
    orbColor: '#e8f1fc',
  },
};

/**
 * Dynamic Day/Night Alpine Lighting System with four presets:
 * Morning, Afternoon, Evening (Blue Hour), and Night.
 * Places key directional light in front-3/4 angle so village facades & snow banks
 * read with crisp winter depth rather than flat silhouettes.
 */
export function LightingSystem() {
  const shadowsEnabled = useGameStore((s) => s.graphics.shadowsEnabled);
  const shadowResolution = useGameStore((s) => s.graphics.shadowResolution);
  const viewDistance = useGameStore((s) => s.graphics.viewDistance);
  const timeOfDay = useGameStore((s) => s.graphics.timeOfDay);
  const treeLit = useGameStore((s) => s.treeLit);

  const p = TIME_PRESETS[timeOfDay];

  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(p.top) },
        midColor: { value: new THREE.Color(p.mid) },
        horizonColor: { value: new THREE.Color(p.horizon) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.08, 0.25, h));
          col = mix(col, topColor, smoothstep(0.20, 0.78, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    skyMaterial.uniforms.topColor.value.set(p.top);
    skyMaterial.uniforms.midColor.value.set(p.mid);
    skyMaterial.uniforms.horizonColor.value.set(p.horizon);
  }, [skyMaterial, p.top, p.mid, p.horizon]);

  useEffect(() => {
    return () => {
      skyMaterial.dispose();
    };
  }, [skyMaterial]);

  const starGeo = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.sin(i * 12.9898) * 43758.5453;
      const v = Math.sin(i * 78.233) * 43758.5453;
      const theta = (u - Math.floor(u)) * Math.PI * 2;
      const phi = Math.acos(0.18 + (v - Math.floor(v)) * 0.8);
      const r = 195;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      starGeo.dispose();
    };
  }, [starGeo]);

  return (
    <group name="lighting_system">
      <color attach="background" args={[p.bg]} />
      <fog attach="fog" args={[p.fog, 38, Math.max(100, viewDistance)]} />

      {/* Gradient Sky Dome */}
      <mesh material={skyMaterial} scale={[220, 220, 220]}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>

      {/* Stars (visible evening & night) */}
      {p.starOpacity > 0.01 && (
        <points geometry={starGeo}>
          <pointsMaterial
            color="#dce8f8"
            size={0.95}
            sizeAttenuation
            transparent
            opacity={p.starOpacity}
            depthWrite={false}
          />
        </points>
      )}

      {/* Crescent Moon or Low Winter Sun */}
      <group position={p.isMoon ? [62, 68, -110] : [75, 48, -95]}>
        <mesh>
          <sphereGeometry args={[p.isMoon ? 5.5 : 7.5, 18, 18]} />
          <meshBasicMaterial color={p.orbColor} />
        </mesh>
        {p.isMoon && (
          <mesh position={[2.3, 1.1, 2.5]}>
            <sphereGeometry args={[4.9, 18, 18]} />
            <meshBasicMaterial color={p.top} />
          </mesh>
        )}
      </group>

      {/* Sky / snow bounce fill */}
      <hemisphereLight
        args={[p.hemiSky, p.hemiGround, treeLit ? p.hemiIntensity + 0.14 : p.hemiIntensity]}
      />

      {/* Base lift so alpine facades remain crisp and readable */}
      <ambientLight intensity={treeLit ? p.ambientIntensity + 0.06 : p.ambientIntensity} color={p.ambientColor} />

      {/* Primary Key Light */}
      <directionalLight
        position={p.keyPos}
        intensity={treeLit ? p.keyIntensity + 0.15 : p.keyIntensity}
        color={p.keyColor}
        castShadow={shadowsEnabled}
        shadow-mapSize={[shadowResolution, shadowResolution]}
        shadow-camera-near={12}
        shadow-camera-far={165}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />

      {/* Cool rear rim light for depth separation */}
      <directionalLight position={[-42, 24, -46]} intensity={p.rimIntensity} color={p.rimColor} />
    </group>
  );
}
