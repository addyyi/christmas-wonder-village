import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';
import { GRAPHICS_PRESETS } from '../types';

/** Cast-iron Victorian alpine street lamp post with warm lantern glow */
export function StreetLantern({
  position,
  lanternId,
  withLight = false,
  lightTier = 'extra',
  height = 3.9,
}: {
  position: [number, number, number];
  lanternId?: string;
  withLight?: boolean;
  lightTier?: 'extra' | 'high';
  height?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  const dimmed = useGameStore((s) =>
    lanternId ? s.toggledLanternIds.includes(lanternId) : false
  );
  const treeLit = useGameStore((s) => s.treeLit);
  const quality = useGameStore((s) => s.graphicsQuality);
  const preset = GRAPHICS_PRESETS[quality];
  const allowLight =
    withLight &&
    !dimmed &&
    (lightTier === 'high' ? preset.enableHighQualityLights : preset.enableExtraLights);

  return (
    <group position={position}>
      {/* Base plinth */}
      <mesh position={[0, 0.22, 0]} material={mats.stoneDark} castShadow>
        <cylinderGeometry args={[0.22, 0.3, 0.44, 8]} />
      </mesh>
      {/* Iron post */}
      <mesh position={[0, height / 2, 0]} material={mats.iron} castShadow>
        <cylinderGeometry args={[0.065, 0.1, height, 8]} />
      </mesh>
      {/* Cross collar */}
      <mesh position={[0, height - 0.1, 0]} material={mats.iron}>
        <cylinderGeometry args={[0.16, 0.08, 0.18, 8]} />
      </mesh>
      {/* Glass lantern housing */}
      <mesh position={[0, height + 0.18, 0]}>
        <cylinderGeometry args={[0.22, 0.15, 0.44, 6]} />
        <meshStandardMaterial
          color={dimmed ? '#424c5c' : '#ffe6b0'}
          emissive={dimmed ? '#000000' : '#ffb84d'}
          emissiveIntensity={dimmed ? 0 : treeLit ? 2.8 : 2.1}
          roughness={0.2}
        />
      </mesh>
      {/* Lantern cap */}
      <mesh position={[0, height + 0.46, 0]} material={mats.iron}>
        <coneGeometry args={[0.28, 0.26, 6]} />
      </mesh>
      {allowLight && (
        <pointLight
          position={[0, height + 0.18, 0]}
          color="#ffb757"
          intensity={treeLit ? 12 : 9}
          distance={14}
          decay={2}
        />
      )}
    </group>
  );
}

/** Wooden festive Christmas market stall matching Reference 06 */
export function MarketStall({
  position,
  rotationY = 0,
  awningColor = '#6f1f26',
  seed = 1,
}: {
  position: [number, number, number];
  rotationY?: number;
  awningColor?: string;
  seed?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Counter base */}
      <mesh position={[0, 0.55, 0]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[3.0, 1.1, 1.5]} />
      </mesh>
      {/* Counter top plank */}
      <mesh position={[0, 1.14, 0.12]} material={mats.timberPlank} receiveShadow>
        <boxGeometry args={[3.16, 0.1, 1.72]} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 1.72, -0.68]} material={mats.timberDark} castShadow>
        <boxGeometry args={[2.96, 1.25, 0.12]} />
      </mesh>
      {/* 4 corner posts */}
      {[
        [-1.42, -0.65],
        [1.42, -0.65],
        [-1.42, 0.65],
        [1.42, 0.65],
      ].map(([px, pz], i) => (
        <mesh key={i} position={[px, 1.78, pz]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.14, 1.45, 0.14]} />
        </mesh>
      ))}
      {/* Gabled roof */}
      <mesh position={[0, 2.66, 0.44]} rotation={[0.42, 0, 0]} castShadow>
        <boxGeometry args={[3.4, 0.12, 1.45]} />
        <meshStandardMaterial color={awningColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.75, 0.48]} rotation={[0.42, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[3.46, 0.14, 1.48]} />
      </mesh>
      <mesh position={[0, 2.66, -0.44]} rotation={[-0.42, 0, 0]} castShadow>
        <boxGeometry args={[3.4, 0.12, 1.45]} />
        <meshStandardMaterial color={awningColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.75, -0.48]} rotation={[-0.42, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[3.46, 0.14, 1.48]} />
      </mesh>

      {/* Pine garland & warm fairy bulbs along front fascia */}
      <mesh position={[0, 2.28, 0.72]} rotation={[0, 0, Math.PI / 2]} material={mats.pine}>
        <cylinderGeometry args={[0.09, 0.09, 2.95, 6]} />
      </mesh>
      {[-1.1, -0.55, 0, 0.55, 1.1].map((lx, i) => (
        <mesh key={i} position={[lx, 2.2, 0.78]} material={mats.lanternGlow}>
          <sphereGeometry args={[0.055, 6, 6]} />
        </mesh>
      ))}

      {/* Festive wreath on front counter */}
      <mesh position={[0, 0.65, 0.78]} material={mats.pine}>
        <torusGeometry args={[0.24, 0.065, 6, 12]} />
      </mesh>

      {/* Wares displayed on counter */}
      <mesh position={[-0.85, 1.32, 0.15]} material={mats.burgundy}>
        <boxGeometry args={[0.36, 0.28, 0.34]} />
      </mesh>
      <mesh position={[-0.35, 1.3, 0.22]} material={mats.brass}>
        <cylinderGeometry args={[0.12, 0.15, 0.24, 8]} />
      </mesh>
      <mesh position={[0.45, 1.28, 0.18]} material={mats.shutterGreen}>
        <boxGeometry args={[0.42, 0.22, 0.32]} />
      </mesh>
      <mesh position={[1.0, 1.34, 0.12]}>
        <boxGeometry args={[0.28, 0.32, 0.28]} />
        <meshStandardMaterial color={seed % 2 === 0 ? '#a87c3e' : '#7b2a30'} roughness={0.6} />
      </mesh>

      {/* Subtle warm bulb hanging under canopy */}
      <mesh position={[0, 2.15, 0]} material={mats.lanternGlow}>
        <sphereGeometry args={[0.09, 8, 8]} />
      </mesh>
    </group>
  );
}

/** Park bench with cast-iron legs and timber slats */
export function ParkBench({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.45, 0]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.08, 0.52]} />
      </mesh>
      <mesh position={[0, 0.82, -0.22]} rotation={[-0.18, 0, 0]} material={mats.timber} castShadow>
        <boxGeometry args={[1.9, 0.42, 0.07]} />
      </mesh>
      <mesh position={[-0.78, 0.23, 0]} material={mats.iron} castShadow>
        <boxGeometry args={[0.09, 0.46, 0.48]} />
      </mesh>
      <mesh position={[0.78, 0.23, 0]} material={mats.iron} castShadow>
        <boxGeometry args={[0.09, 0.46, 0.48]} />
      </mesh>
    </group>
  );
}

/** Striped candy cane street ornament */
export function CandyCane({
  position,
  rotationY = 0,
  scale = 1,
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.9, 0]} material={mats.candyStripe} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.8, 10]} />
      </mesh>
      <mesh position={[0.24, 1.8, 0]} rotation={[0, 0, 0]} material={mats.candyStripe}>
        <torusGeometry args={[0.24, 0.1, 8, 14, Math.PI]} />
      </mesh>
    </group>
  );
}

/** Flickering outdoor campfire / brazier */
export function Campfire({
  position,
  withLight = true,
  scale = 1,
}: {
  position: [number, number, number];
  withLight?: boolean;
  scale?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  const flameRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const quality = useGameStore((s) => s.graphicsQuality);
  const allowLight = withLight && GRAPHICS_PRESETS[quality].enableExtraLights;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const flick = 0.9 + Math.sin(t * 11) * 0.12 + Math.cos(t * 7.3) * 0.08;
    if (flameRef.current) {
      flameRef.current.scale.set(1, flick, 1);
      flameRef.current.rotation.y = Math.sin(t * 3) * 0.25;
    }
    if (lightRef.current) {
      lightRef.current.intensity = (14 + Math.sin(t * 10) * 3) * scale;
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Stone ring */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.58, 0.12, Math.sin(a) * 0.58]} material={mats.stoneDark}>
            <dodecahedronGeometry args={[0.19, 0]} />
          </mesh>
        );
      })}
      {/* Crossed logs */}
      <mesh position={[0, 0.14, 0]} rotation={[0, 0.5, Math.PI / 2]} material={mats.timberDark}>
        <cylinderGeometry args={[0.09, 0.11, 1.0, 6]} />
      </mesh>
      <mesh position={[0, 0.14, 0]} rotation={[0, -0.5, Math.PI / 2]} material={mats.timberDark}>
        <cylinderGeometry args={[0.09, 0.11, 1.0, 6]} />
      </mesh>
      {/* Flame cones */}
      <group ref={flameRef} position={[0, 0.2, 0]}>
        <mesh position={[0, 0.36, 0]}>
          <coneGeometry args={[0.32, 0.85, 7]} />
          <meshBasicMaterial color="#ff7f2a" transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <coneGeometry args={[0.19, 0.58, 6]} />
          <meshBasicMaterial color="#ffe085" transparent opacity={0.95} />
        </mesh>
      </group>
      {allowLight && (
        <pointLight
          ref={lightRef}
          position={[0, 0.85, 0]}
          color="#ff9944"
          intensity={14}
          distance={14}
          decay={2}
        />
      )}
    </group>
  );
}

/** Snow-capped alpine boulder */
export function SnowBoulder({
  position,
  scale = 1,
  rotationY = 0,
}: {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.35, 0]} scale={[1.2, 0.72, 0.95]} material={mats.stoneDark} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.85, 1]} />
      </mesh>
      <mesh position={[0, 0.66, 0]} scale={[1.02, 0.38, 0.82]} material={mats.snowRoof} receiveShadow>
        <sphereGeometry args={[0.76, 10, 8]} />
      </mesh>
    </group>
  );
}

/** Split-rail alpine timber fence segment */
export function FenceSegment({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const mats = useMemo(() => getMaterials(), []);
  const dx = end[0] - start[0];
  const dz = end[2] - start[2];
  const len = Math.hypot(dx, dz);
  const rotY = -Math.atan2(dz, dx);
  const midX = (start[0] + end[0]) / 2;
  const midY = (start[1] + end[1]) / 2;
  const midZ = (start[2] + end[2]) / 2;

  return (
    <group position={[midX, midY, midZ]} rotation={[0, rotY, 0]}>
      <mesh position={[-len / 2, 0.55, 0]} material={mats.timberDark} castShadow>
        <boxGeometry args={[0.14, 1.15, 0.14]} />
      </mesh>
      <mesh position={[len / 2, 0.55, 0]} material={mats.timberDark} castShadow>
        <boxGeometry args={[0.14, 1.15, 0.14]} />
      </mesh>
      <mesh position={[0, 0.88, 0]} material={mats.timber} castShadow>
        <boxGeometry args={[len, 0.1, 0.08]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={mats.timber} castShadow>
        <boxGeometry args={[len, 0.1, 0.08]} />
      </mesh>
    </group>
  );
}
