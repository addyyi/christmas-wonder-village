import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store';
import { PRESENTS_DATA } from '../worldData';

/**
 * Five unique collectible hidden Christmas presents placed across the 5 village locations.
 * Each has a gentle floating bob, subtle warm golden beacon ring, and bow topper.
 */
export function CollectibleSystem() {
  const collectedIds = useGameStore((s) => s.collectedPresentIds);

  return (
    <group name="collectible_presents">
      {PRESENTS_DATA.map((p) => {
        if (collectedIds.includes(p.id)) return null;
        return (
          <PresentPickup
            key={p.id}
            position={p.position}
            wrapColor={p.wrapColor}
            ribbonColor={p.ribbonColor}
          />
        );
      })}
    </group>
  );
}

function PresentPickup({
  position,
  wrapColor,
  ribbonColor,
}: {
  position: [number, number, number];
  wrapColor: string;
  ribbonColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + 0.42 + Math.sin(t * 2.4) * 0.08;
      groupRef.current.rotation.y = t * 0.85;
    }
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 3.0) * 0.14;
      ringRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      <group ref={groupRef} position={[0, position[1] + 0.42, 0]}>
        {/* Gift Box */}
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.56, 0.68]} />
          <meshStandardMaterial
            color={wrapColor}
            emissive={wrapColor}
            emissiveIntensity={0.35}
            roughness={0.48}
          />
        </mesh>
        {/* Cross ribbons */}
        <mesh>
          <boxGeometry args={[0.72, 0.58, 0.11]} />
          <meshStandardMaterial color={ribbonColor} metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.11, 0.58, 0.72]} />
          <meshStandardMaterial color={ribbonColor} metalness={0.55} roughness={0.3} />
        </mesh>
        {/* Decorative top bow loops */}
        <mesh position={[-0.12, 0.34, 0]} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[0.1, 0.032, 6, 10]} />
          <meshStandardMaterial color={ribbonColor} metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh position={[0.12, 0.34, 0]} rotation={[0, 0, -0.5]}>
          <torusGeometry args={[0.1, 0.032, 6, 10]} />
          <meshStandardMaterial color={ribbonColor} metalness={0.55} roughness={0.3} />
        </mesh>
      </group>

      {/* Subtle golden ground beacon ring */}
      <mesh
        ref={ringRef}
        position={[0, position[1] + 0.08, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.55, 0.72, 24]} />
        <meshBasicMaterial color="#e0be6f" transparent opacity={0.62} />
      </mesh>
    </group>
  );
}
