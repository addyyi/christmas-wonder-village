import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { runtimeInput } from '../store';

/**
 * Articulated Christmas Characters sharing MaterialLibrary materials (very low memory & draw overhead):
 * - Santa Claus (traditional red fur-trimmed coat, full beard, eyebrows, blinking eyes, black belt & boots, waving & turning toward player)
 * - Mrs. Claus (burgundy winter dress, white apron, shawl, hair bun, friendly gentle nod & wave)
 * - Christmas Elves (green/red tunics, pointed hat with brass bell, apron, active hammering/packing/greeting animations)
 */

export function SantaClausNPC({ position }: { position: [number, number, number] }) {
  const mats = useMemo(() => getMaterials(), []);
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);

  const skinMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e6b89c', roughness: 0.72 }), []);
  const bootMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.65 }), []);
  useEffect(() => () => { skinMat.dispose(); bootMat.dispose(); }, [skinMat, bootMat]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dx = runtimeInput.playerX - position[0];
    const dz = runtimeInput.playerZ - position[2];
    const dist = Math.hypot(dx, dz);

    if (rootRef.current) {
      const targetYaw = dist < 11 ? Math.atan2(dx, dz) : 0.35;
      let diff = targetYaw - rootRef.current.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      rootRef.current.rotation.y += diff * Math.min(1, delta * 3.2);
      rootRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.015;
    }
    if (headRef.current) {
      headRef.current.rotation.x = Math.sin(t * 1.1) * 0.06;
      headRef.current.rotation.y = Math.sin(t * 0.65) * 0.14;
    }
    if (rightArmRef.current) {
      // Friendly wave when player approaches
      const waveAmp = dist < 7.5 ? 0.38 : 0.12;
      rightArmRef.current.rotation.z = dist < 7.5 ? -2.25 + Math.sin(t * 5.2) * waveAmp : -0.18 + Math.sin(t * 1.5) * 0.05;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.18 + Math.sin(t * 1.2 + 0.8) * 0.04;
    }
    // Natural eye blink every ~4 seconds
    const blink = (t % 4.1) > 3.94 ? 0.12 : 1;
    if (leftEyeRef.current) leftEyeRef.current.scale.y = blink;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = blink;
  });

  return (
    <group ref={rootRef} position={position} name="npc_santa_claus">
      {/* Boots */}
      <mesh position={[-0.19, 0.16, 0.04]} material={bootMat} castShadow>
        <boxGeometry args={[0.21, 0.32, 0.32]} />
      </mesh>
      <mesh position={[0.19, 0.16, 0.04]} material={bootMat} castShadow>
        <boxGeometry args={[0.21, 0.32, 0.32]} />
      </mesh>
      {/* Trousers */}
      <mesh position={[-0.18, 0.56, 0]} material={mats.santaRed} castShadow>
        <cylinderGeometry args={[0.13, 0.12, 0.56, 9]} />
      </mesh>
      <mesh position={[0.18, 0.56, 0]} material={mats.santaRed} castShadow>
        <cylinderGeometry args={[0.13, 0.12, 0.56, 9]} />
      </mesh>
      {/* White coat hem */}
      <mesh position={[0, 0.84, 0]} material={mats.furWhite} castShadow>
        <cylinderGeometry args={[0.45, 0.48, 0.16, 12]} />
      </mesh>
      {/* Round belly / red coat */}
      <mesh position={[0, 1.26, 0.03]} scale={[1.08, 1.0, 0.96]} material={mats.santaRed} castShadow>
        <sphereGeometry args={[0.43, 12, 10]} />
      </mesh>
      {/* Wide black leather belt & gold buckle */}
      <mesh position={[0, 1.16, 0.03]} rotation={[Math.PI / 2, 0, 0]} material={bootMat}>
        <torusGeometry args={[0.425, 0.055, 6, 14]} />
      </mesh>
      <mesh position={[0, 1.16, 0.46]} material={mats.brass}>
        <boxGeometry args={[0.18, 0.15, 0.05]} />
      </mesh>
      {/* White fur shoulder collar & center trim */}
      <mesh position={[0, 1.63, 0.0]} rotation={[Math.PI / 2, 0, 0]} material={mats.furWhite}>
        <torusGeometry args={[0.22, 0.08, 7, 14]} />
      </mesh>
      <mesh position={[0, 1.28, 0.42]} material={mats.furWhite}>
        <boxGeometry args={[0.11, 0.72, 0.06]} />
      </mesh>

      {/* Head, rosy cheeks, eyes, beard & Santa hat */}
      <group ref={headRef} position={[0, 1.88, 0]}>
        <mesh material={skinMat} castShadow>
          <sphereGeometry args={[0.22, 12, 12]} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.01, 0.21]} material={skinMat}>
          <sphereGeometry args={[0.048, 7, 7]} />
        </mesh>
        {/* Blinking eyes */}
        <mesh ref={leftEyeRef} position={[-0.075, 0.05, 0.19]} material={bootMat}>
          <sphereGeometry args={[0.024, 6, 6]} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.075, 0.05, 0.19]} material={bootMat}>
          <sphereGeometry args={[0.024, 6, 6]} />
        </mesh>
        {/* White eyebrows */}
        <mesh position={[-0.075, 0.1, 0.185]} rotation={[0, 0, 0.15]} material={mats.furWhite}>
          <boxGeometry args={[0.08, 0.025, 0.03]} />
        </mesh>
        <mesh position={[0.075, 0.1, 0.185]} rotation={[0, 0, -0.15]} material={mats.furWhite}>
          <boxGeometry args={[0.08, 0.025, 0.03]} />
        </mesh>
        {/* Full flowing white beard & mustache */}
        <mesh position={[0, -0.14, 0.14]} scale={[1.0, 1.25, 0.78]} material={mats.furWhite} castShadow>
          <sphereGeometry args={[0.21, 10, 10]} />
        </mesh>
        <mesh position={[-0.065, -0.06, 0.21]} rotation={[0, 0, 0.3]} material={mats.furWhite}>
          <capsuleGeometry args={[0.036, 0.08, 4, 6]} />
        </mesh>
        <mesh position={[0.065, -0.06, 0.21]} rotation={[0, 0, -0.3]} material={mats.furWhite}>
          <capsuleGeometry args={[0.036, 0.08, 4, 6]} />
        </mesh>
        {/* Classic red cap with white fur brim & pom-pom */}
        <mesh position={[0, 0.12, -0.01]} rotation={[Math.PI / 2 - 0.12, 0, 0]} material={mats.furWhite}>
          <torusGeometry args={[0.215, 0.055, 7, 14]} />
        </mesh>
        <mesh position={[0, 0.32, -0.04]} rotation={[-0.25, 0, 0]} material={mats.santaRed} castShadow>
          <coneGeometry args={[0.2, 0.42, 10]} />
        </mesh>
        <mesh position={[0, 0.48, -0.18]} material={mats.furWhite}>
          <sphereGeometry args={[0.065, 8, 8]} />
        </mesh>
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.45, 1.54, 0]}>
        <mesh position={[0, -0.22, 0]} material={mats.santaRed} castShadow>
          <capsuleGeometry args={[0.1, 0.36, 5, 8]} />
        </mesh>
        <mesh position={[0, -0.44, 0]} material={mats.furWhite}>
          <cylinderGeometry args={[0.105, 0.105, 0.09, 8]} />
        </mesh>
        <mesh position={[0, -0.52, 0]} material={bootMat}>
          <sphereGeometry args={[0.085, 7, 7]} />
        </mesh>
      </group>

      {/* Right Arm (waves warmly!) */}
      <group ref={rightArmRef} position={[0.45, 1.54, 0]}>
        <mesh position={[0, -0.22, 0]} material={mats.santaRed} castShadow>
          <capsuleGeometry args={[0.1, 0.36, 5, 8]} />
        </mesh>
        <mesh position={[0, -0.44, 0]} material={mats.furWhite}>
          <cylinderGeometry args={[0.105, 0.105, 0.09, 8]} />
        </mesh>
        <mesh position={[0, -0.52, 0]} material={bootMat}>
          <sphereGeometry args={[0.085, 7, 7]} />
        </mesh>
      </group>

      {/* Subtle golden interaction ground beacon */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.72, 0.88, 24]} />
        <meshBasicMaterial color="#e0be6f" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

export function MrsClausNPC({ position, rotationY = -Math.PI / 2 }: { position: [number, number, number]; rotationY?: number }) {
  const mats = useMemo(() => getMaterials(), []);
  const rootRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const skinMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e4b79b', roughness: 0.72 }), []);
  const hairMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d9d7d4', roughness: 0.9 }), []);
  useEffect(() => () => { skinMat.dispose(); hairMat.dispose(); }, [skinMat, hairMat]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dx = runtimeInput.playerX - position[0];
    const dz = runtimeInput.playerZ - position[2];
    const dist = Math.hypot(dx, dz);

    if (rootRef.current) {
      const targetYaw = dist < 10 ? Math.atan2(dx, dz) : rotationY;
      let diff = targetYaw - rootRef.current.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      rootRef.current.rotation.y += diff * Math.min(1, delta * 3);
      rootRef.current.position.y = position[1] + Math.sin(t * 1.9 + 1.2) * 0.012;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = dist < 7 ? -2.0 + Math.sin(t * 4.5) * 0.28 : -0.15;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={[0, rotationY, 0]} name="npc_mrs_claus">
      {/* Burgundy winter skirt */}
      <mesh position={[0, 0.56, 0]} material={mats.burgundy} castShadow>
        <cylinderGeometry args={[0.28, 0.48, 1.12, 12]} />
      </mesh>
      {/* White crisp apron aligned outside skirt slope */}
      <mesh position={[0, 0.62, 0.365]} rotation={[-0.175, 0, 0]} material={mats.furWhite}>
        <boxGeometry args={[0.38, 0.86, 0.05]} />
      </mesh>
      {/* Upper bodice & shawl */}
      <mesh position={[0, 1.28, 0]} material={mats.burgundy} castShadow>
        <capsuleGeometry args={[0.23, 0.34, 6, 10]} />
      </mesh>
      <mesh position={[0, 1.48, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.furWhite}>
        <torusGeometry args={[0.22, 0.06, 6, 12]} />
      </mesh>
      {/* Head, silver hair bun & glasses */}
      <group position={[0, 1.72, 0]}>
        <mesh material={skinMat} castShadow>
          <sphereGeometry args={[0.19, 10, 10]} />
        </mesh>
        <mesh position={[0, 0.05, -0.05]} material={hairMat}>
          <sphereGeometry args={[0.2, 10, 10]} />
        </mesh>
        <mesh position={[0, 0.12, -0.22]} material={hairMat}>
          <sphereGeometry args={[0.09, 8, 8]} />
        </mesh>
        <mesh position={[0, 0.18, -0.02]} material={mats.santaRed}>
          <torusGeometry args={[0.13, 0.03, 5, 10]} />
        </mesh>
        {/* Spectacles */}
        <mesh position={[-0.065, 0.02, 0.175]} material={mats.brass}>
          <torusGeometry args={[0.04, 0.008, 5, 10]} />
        </mesh>
        <mesh position={[0.065, 0.02, 0.175]} material={mats.brass}>
          <torusGeometry args={[0.04, 0.008, 5, 10]} />
        </mesh>
      </group>
      {/* Arms */}
      <group position={[-0.3, 1.4, 0]} rotation={[0, 0, 0.18]}>
        <mesh position={[0, -0.2, 0]} material={mats.burgundy} castShadow>
          <capsuleGeometry args={[0.07, 0.3, 4, 7]} />
        </mesh>
        <mesh position={[0, -0.4, 0]} material={skinMat}>
          <sphereGeometry args={[0.065, 6, 6]} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.3, 1.4, 0]}>
        <mesh position={[0, -0.2, 0]} material={mats.burgundy} castShadow>
          <capsuleGeometry args={[0.07, 0.3, 4, 7]} />
        </mesh>
        <mesh position={[0, -0.4, 0]} material={skinMat}>
          <sphereGeometry args={[0.065, 6, 6]} />
        </mesh>
      </group>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.76, 20]} />
        <meshBasicMaterial color="#e0be6f" transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

export function ChristmasElfNPC({
  position,
  rotationY = 0,
  activity = 'wave',
  variant = 'green',
  phase = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
  activity?: 'work' | 'pack' | 'wave';
  variant?: 'green' | 'red';
  phase?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  const armRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const skinMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e5b89a', roughness: 0.72 }), []);
  const bootMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3b281c', roughness: 0.8 }), []);
  useEffect(() => () => { skinMat.dispose(); bootMat.dispose(); }, [skinMat, bootMat]);

  const tunicMat = variant === 'green' ? mats.elfGreen : mats.santaRed;
  const trimMat = variant === 'green' ? mats.santaRed : mats.elfGreen;

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase;
    if (armRef.current) {
      if (activity === 'work') {
        armRef.current.rotation.x = -0.9 + Math.sin(t * 7.5) * 0.45;
      } else if (activity === 'pack') {
        armRef.current.rotation.x = -0.6 + Math.sin(t * 3.0) * 0.35;
      } else {
        armRef.current.rotation.z = -2.1 + Math.sin(t * 5.0) * 0.25;
      }
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 1.4) * 0.18;
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]} name={`npc_elf_${activity}`}>
      {/* Petite boots */}
      <mesh position={[-0.1, 0.1, 0.04]} material={bootMat}>
        <boxGeometry args={[0.12, 0.2, 0.22]} />
      </mesh>
      <mesh position={[0.1, 0.1, 0.04]} material={bootMat}>
        <boxGeometry args={[0.12, 0.2, 0.22]} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.1, 0.36, 0]} material={mats.furWhite}>
        <cylinderGeometry args={[0.06, 0.055, 0.38, 7]} />
      </mesh>
      <mesh position={[0.1, 0.36, 0]} material={mats.furWhite}>
        <cylinderGeometry args={[0.06, 0.055, 0.38, 7]} />
      </mesh>
      {/* Tunic */}
      <mesh position={[0, 0.72, 0]} material={tunicMat} castShadow>
        <cylinderGeometry args={[0.18, 0.25, 0.48, 9]} />
      </mesh>
      <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]} material={bootMat}>
        <torusGeometry args={[0.205, 0.028, 5, 10]} />
      </mesh>
      <mesh position={[0, 0.68, 0.22]} material={mats.brass}>
        <boxGeometry args={[0.09, 0.08, 0.04]} />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]} material={trimMat}>
        <torusGeometry args={[0.15, 0.04, 5, 10]} />
      </mesh>
      {/* Head & pointed elf hat with golden bell */}
      <group ref={headRef} position={[0, 1.12, 0]}>
        <mesh material={skinMat} castShadow>
          <sphereGeometry args={[0.145, 9, 9]} />
        </mesh>
        <mesh position={[0, 0.02, 0.14]} material={skinMat}>
          <sphereGeometry args={[0.028, 6, 6]} />
        </mesh>
        <mesh position={[-0.05, 0.04, 0.13]} material={bootMat}>
          <sphereGeometry args={[0.016, 5, 5]} />
        </mesh>
        <mesh position={[0.05, 0.04, 0.13]} material={bootMat}>
          <sphereGeometry args={[0.016, 5, 5]} />
        </mesh>
        <mesh position={[0, 0.22, -0.02]} rotation={[-0.22, 0, 0]} material={tunicMat}>
          <coneGeometry args={[0.15, 0.34, 8]} />
        </mesh>
        <mesh position={[0, 0.36, -0.1]} material={mats.brass}>
          <sphereGeometry args={[0.04, 6, 6]} />
        </mesh>
      </group>
      {/* Arms */}
      <group position={[-0.22, 0.9, 0]}>
        <mesh position={[0, -0.14, 0]} material={tunicMat}>
          <capsuleGeometry args={[0.045, 0.2, 4, 6]} />
        </mesh>
      </group>
      <group ref={armRef} position={[0.22, 0.9, 0]}>
        <mesh position={[0, -0.14, 0]} material={tunicMat}>
          <capsuleGeometry args={[0.045, 0.2, 4, 6]} />
        </mesh>
        {activity === 'work' && (
          <mesh position={[0, -0.26, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={mats.iron}>
            <boxGeometry args={[0.06, 0.16, 0.06]} />
          </mesh>
        )}
      </group>
    </group>
  );
}
