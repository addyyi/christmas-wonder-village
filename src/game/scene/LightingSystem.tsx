import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { GRAPHICS_PRESETS } from '../types';
import { useGameStore } from '../store';

/**
 * Blue-hour alpine lighting system matching Reference 15:
 * Gradient midnight sky dome, twinkling stars, crescent moon,
 * cool directional moonlight casting shadows, soft sky/ground hemisphere fill,
 * and restrained valley distance fog.
 */
export function LightingSystem() {
  const quality = useGameStore((s) => s.graphicsQuality);
  const treeLit = useGameStore((s) => s.treeLit);
  const preset = GRAPHICS_PRESETS[quality];

  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#0c1729') },
        midColor: { value: new THREE.Color('#1d3250') },
        horizonColor: { value: new THREE.Color('#3b5575') },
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
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.05, 0.25, h));
          col = mix(col, topColor, smoothstep(0.22, 0.78, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, []);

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
      skyMaterial.dispose();
      starGeo.dispose();
    };
  }, [skyMaterial, starGeo]);

  return (
    <group name="lighting_system">
      {/* Blue-hour alpine fog */}
      <fog attach="fog" args={['#243854', 36, preset.fogFar]} />

      {/* Sky dome */}
      <mesh material={skyMaterial} scale={[220, 220, 220]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>

      {/* Stars */}
      <points geometry={starGeo}>
        <pointsMaterial
          color="#dce8f8"
          size={0.85}
          sizeAttenuation
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </points>

      {/* Crescent Moon in the north-east alpine sky */}
      <group position={[62, 68, -110]}>
        <mesh>
          <sphereGeometry args={[5.5, 24, 24]} />
          <meshBasicMaterial color="#e8f1fc" />
        </mesh>
        <mesh position={[2.3, 1.1, 2.5]}>
          <sphereGeometry args={[4.9, 24, 24]} />
          <meshBasicMaterial color="#162842" />
        </mesh>
      </group>

      {/* Cool moonlight / warm snow bounce hemisphere */}
      <hemisphereLight
        args={['#7ba0cc', '#27344a', treeLit ? 0.95 : 0.78]}
      />

      {/* Ambient base lift for readable winter shadows */}
      <ambientLight intensity={treeLit ? 0.34 : 0.28} color="#90aed1" />

      {/* Primary directional moonlight */}
      <directionalLight
        position={[48, 56, -32]}
        intensity={treeLit ? 1.55 : 1.38}
        color="#b8d1f2"
        castShadow={preset.shadows}
        shadow-mapSize={[preset.shadowMapSize, preset.shadowMapSize]}
        shadow-camera-near={10}
        shadow-camera-far={180}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
        shadow-bias={-0.0005}
      />

      {/* Gentle cool rim fill from opposite side */}
      <directionalLight position={[-40, 22, 48]} intensity={0.38} color="#6d90ba" />
    </group>
  );
}
