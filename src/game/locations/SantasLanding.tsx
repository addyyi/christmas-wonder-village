import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';
import { getTerrainHeight } from '../worldData';
import { FenceSegment, StreetLantern } from '../assets/Props';
import { ChristmasElfNPC } from '../assets/Characters';

/**
 * Location 5: Santa's Landing (Reference 08)
 * Elevated hillside timber deck & launch ramp, ornate curved burgundy-and-brass
 * sleigh with carriage lanterns, log-and-stone reindeer stable, hay bales,
 * North Pole myth vs geography signpost, fenced paddock, stable elf, and 4 animated reindeer.
 */
export function SantasLanding() {
  const mats = useMemo(() => getMaterials(), []);
  const highLights = useGameStore((s) => s.graphicsQuality === 'high');
  const baseY = getTerrainHeight(36, -24);

  return (
    <group position={[36, baseY, -24]} name="location_santas_landing">
      {/* Elevated Timber Launch Platform */}
      <group position={[-6.6, 0.35, -0.6]}>
        <mesh position={[0, 0.3, 0]} material={mats.timberPlank} castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.55, 6.2]} />
        </mesh>
        {/* Sloped Launch Ramp facing toward Town Square (-X/+Z) */}
        <mesh
          position={[0, -0.18, 4.4]}
          rotation={[0.26, 0, 0]}
          material={mats.timberPlank}
          receiveShadow
        >
          <boxGeometry args={[3.4, 0.2, 3.2]} />
        </mesh>
        {/* Stone corner lantern pillars */}
        {[
          [-3.1, -3.0],
          [3.1, -3.0],
          [-3.1, 3.0],
          [3.1, 3.0],
        ].map(([px, pz], i) => (
          <mesh key={i} position={[px, 0.85, pz]} material={mats.stone} castShadow>
            <boxGeometry args={[0.68, 1.3, 0.68]} />
          </mesh>
        ))}

        {/* ORNATE SANTA'S SLEIGH */}
        <SantasSleigh position={[0, 0.62, 0]} rotationY={-0.38} mats={mats} />
      </group>

      {/* Iconic North Pole Striped Signpost (educates myth vs geography!) */}
      <group position={[-10.6, 0, 5.1]} name="north_pole_signpost">
        <mesh position={[0, 1.5, 0]} material={mats.candyStripe} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 3.0, 10]} />
        </mesh>
        <mesh position={[0, 3.08, 0]} material={mats.brass}>
          <sphereGeometry args={[0.2, 10, 10]} />
        </mesh>
        <mesh position={[0.45, 2.5, 0]} rotation={[0, 0.2, 0]} material={mats.timberDark}>
          <boxGeometry args={[1.2, 0.34, 0.08]} />
        </mesh>
        <mesh position={[-0.4, 2.1, 0.05]} rotation={[0, -0.25, 0]} material={mats.santaRed}>
          <boxGeometry args={[1.1, 0.32, 0.08]} />
        </mesh>
      </group>

      {/* Lanterns framing launch deck */}
      <StreetLantern position={[-9.7, 0.4, -3.6]} lanternId="sl_1" height={3.5} />
      <StreetLantern position={[-3.5, 0.4, 2.4]} lanternId="sl_2" height={3.5} />

      {/* Log-and-Stone Reindeer Stable */}
      <group position={[6.2, 0, -4.4]} rotation={[0, -0.22, 0]} name="reindeer_stable">
        <mesh position={[0, 0.85, 0]} material={mats.stone} castShadow receiveShadow>
          <boxGeometry args={[8.8, 1.7, 6.2]} />
        </mesh>
        <mesh position={[0, 2.9, 0]} material={mats.timber} castShadow receiveShadow>
          <boxGeometry args={[8.6, 2.5, 6.0]} />
        </mesh>
        {/* Snow-laden gabled roof */}
        <mesh position={[0, 5.15, 1.85]} rotation={[0.5, 0, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[9.8, 0.26, 4.4]} />
        </mesh>
        <mesh position={[0, 5.38, 1.9]} rotation={[0.5, 0, 0]} material={mats.snowRoof}>
          <boxGeometry args={[9.9, 0.28, 4.5]} />
        </mesh>
        <mesh position={[0, 5.15, -1.85]} rotation={[-0.5, 0, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[9.8, 0.26, 4.4]} />
        </mesh>
        <mesh position={[0, 5.38, -1.9]} rotation={[-0.5, 0, 0]} material={mats.snowRoof}>
          <boxGeometry args={[9.9, 0.28, 4.5]} />
        </mesh>
        {/* Stall doors & warm lantern */}
        {[-2.4, 0, 2.4].map((sx, i) => (
          <mesh key={i} position={[sx, 1.2, 3.12]} material={mats.timberDark}>
            <boxGeometry args={[1.65, 2.1, 0.14]} />
          </mesh>
        ))}
        <mesh position={[0, 2.8, 3.25]} material={mats.lanternGlow}>
          <boxGeometry args={[0.28, 0.36, 0.28]} />
        </mesh>
        {highLights && (
          <pointLight position={[0, 2.8, 3.8]} color="#ffbb5c" intensity={12} distance={14} decay={2} />
        )}
      </group>

      {/* Golden hay bales (shared material) */}
      {[
        [2.6, 0.35, 1.2],
        [3.7, 0.35, 1.8],
        [-2.0, 0.35, 3.2],
      ].map(([hx, hy, hz], i) => (
        <mesh key={i} position={[hx, hy, hz]} rotation={[0, i * 0.5, 0]} material={mats.hay} castShadow receiveShadow>
          <boxGeometry args={[1.15, 0.68, 0.72]} />
        </mesh>
      ))}

      {/* Fenced reindeer paddock */}
      <FenceSegment start={[0.5, 0, 6.2]} end={[10.5, 0, 6.2]} />
      <FenceSegment start={[10.5, 0, 6.2]} end={[11.2, 0, -1.2]} />
      <FenceSegment start={[0.5, 0, 6.2]} end={[0.5, 0, 2.0]} />

      {/* Stable caretaker elf */}
      <ChristmasElfNPC position={[1.8, 0, 2.6]} rotationY={-0.7} activity="pack" variant="red" phase={3.1} />

      {/* Four Articulated Animated Reindeer (with harness bells & anatomical details) */}
      <Reindeer position={[3.2, 0, 3.8]} rotY={-0.6} phase={0} hasRedNose />
      <Reindeer position={[6.0, 0, 2.4]} rotY={-1.1} phase={1.7} />
      <Reindeer position={[8.2, 0, 4.1]} rotY={-2.1} phase={3.2} />
      <Reindeer position={[-1.4, 0, -2.5]} rotY={-0.4} phase={4.5} />
    </group>
  );
}

function SantasSleigh({
  position,
  rotationY,
  mats,
}: {
  position: [number, number, number];
  rotationY: number;
  mats: ReturnType<typeof getMaterials>;
}) {
  const runnerShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.7, 0);
    s.lineTo(1.5, 0);
    s.quadraticCurveTo(2.15, 0.05, 2.15, 0.65);
    s.quadraticCurveTo(2.1, 0.92, 1.85, 0.86);
    s.quadraticCurveTo(1.95, 0.55, 1.45, 0.14);
    s.lineTo(-1.7, 0.14);
    s.closePath();
    return s;
  }, []);

  const highLights = useGameStore((s) => s.graphicsQuality === 'high');
  return (
    <group position={position} rotation={[0, rotationY, 0]} name="santas_sleigh">
      {/* Ornate curved brass runners */}
      {[-0.85, 0.85].map((rz, i) => (
        <mesh key={i} position={[0, 0, rz]} material={mats.brass} castShadow>
          <extrudeGeometry args={[runnerShape, { depth: 0.09, bevelEnabled: false }]} />
        </mesh>
      ))}
      {/* Runner support struts */}
      {[-0.9, 0.8].map((sx, i) =>
        [-0.8, 0.8].map((sz, j) => (
          <mesh key={`${i}_${j}`} position={[sx, 0.36, sz]} material={mats.brass}>
            <cylinderGeometry args={[0.055, 0.055, 0.65, 6]} />
          </mesh>
        ))
      )}
      {/* Sleigh cabin floor & carved wood side panels */}
      <mesh position={[0, 0.72, 0]} material={mats.timberDark} castShadow>
        <boxGeometry args={[2.8, 0.24, 1.85]} />
      </mesh>
      <mesh position={[0, 1.15, 0.88]} material={mats.timber} castShadow>
        <boxGeometry args={[2.6, 0.72, 0.14]} />
      </mesh>
      <mesh position={[0, 1.15, -0.88]} material={mats.timber} castShadow>
        <boxGeometry args={[2.6, 0.72, 0.14]} />
      </mesh>
      {/* Swept high backrest */}
      <mesh position={[-1.26, 1.45, 0]} rotation={[0, 0, 0.28]} material={mats.timberDark} castShadow>
        <boxGeometry args={[0.22, 1.35, 1.88]} />
      </mesh>
      {/* Tufted burgundy velvet seat & back */}
      <mesh position={[-0.65, 1.0, 0]} material={mats.burgundy}>
        <boxGeometry args={[1.25, 0.42, 1.62]} />
      </mesh>
      <mesh position={[-1.12, 1.42, 0]} rotation={[0, 0, 0.25]} material={mats.burgundy}>
        <boxGeometry args={[0.22, 0.95, 1.62]} />
      </mesh>
      {/* Front brass scrollwork prow */}
      <mesh position={[1.38, 1.15, 0]} rotation={[0, 0, -0.35]} material={mats.timberDark} castShadow>
        <boxGeometry args={[0.22, 0.95, 1.86]} />
      </mesh>
      {/* Twin carriage lanterns */}
      {[-0.95, 0.95].map((lz, i) => (
        <group key={i} position={[1.15, 1.62, lz]}>
          <mesh material={mats.lanternGlow}>
            <sphereGeometry args={[0.13, 8, 8]} />
          </mesh>
          <mesh position={[0, 0.14, 0]} material={mats.brass}>
            <coneGeometry args={[0.16, 0.16, 6]} />
          </mesh>
        </group>
      ))}
      {highLights && (
        <pointLight position={[1.15, 1.8, 0]} color="#ffbe60" intensity={10} distance={10} decay={2} />
      )}
    </group>
  );
}

function Reindeer({
  position,
  rotY,
  phase,
  hasRedNose = false,
}: {
  position: [number, number, number];
  rotY: number;
  phase: number;
  hasRedNose?: boolean;
}) {
  const mats = useMemo(() => getMaterials(), []);
  const neckRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const coatMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#6b5340', roughness: 0.92 }),
    []
  );
  const chestMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#c4b6a3', roughness: 0.95 }),
    []
  );
  const antlerMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3b2e23', roughness: 0.85 }),
    []
  );
  const hoofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1c1816', roughness: 0.72 }),
    []
  );
  useEffect(() => {
    return () => {
      coatMat.dispose();
      chestMat.dispose();
      antlerMat.dispose();
      hoofMat.dispose();
    };
  }, [coatMat, chestMat, antlerMat, hoofMat]);

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase;
    if (neckRef.current) {
      neckRef.current.rotation.z = Math.sin(t * 0.7) * 0.14 - 0.08;
      neckRef.current.rotation.y = Math.sin(t * 0.42) * 0.12;
    }
    if (bodyRef.current) {
      bodyRef.current.scale.y = 1 + Math.sin(t * 1.9) * 0.018;
    }
  });

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <group ref={bodyRef}>
        {/* Torso */}
        <mesh position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]} material={coatMat} castShadow>
          <capsuleGeometry args={[0.34, 0.95, 6, 10]} />
        </mesh>
        {/* Lighter winter chest fur */}
        <mesh position={[0.42, 1.14, 0]} material={chestMat}>
          <sphereGeometry args={[0.3, 8, 8]} />
        </mesh>
        {/* Festive leather/red harness collar + brass bell */}
        <mesh position={[0.52, 1.24, 0]} rotation={[0, Math.PI / 2, 0.35]} material={mats.santaRed}>
          <torusGeometry args={[0.29, 0.04, 6, 14]} />
        </mesh>
        <mesh position={[0.66, 0.99, 0]} material={mats.brass}>
          <sphereGeometry args={[0.06, 7, 7]} />
        </mesh>
      </group>
      {/* Four slender legs + dark hooves */}
      {[
        [-0.45, -0.2],
        [-0.45, 0.2],
        [0.45, -0.2],
        [0.45, 0.2],
      ].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0, lz]}>
          <mesh position={[0, 0.54, 0]} material={coatMat} castShadow>
            <cylinderGeometry args={[0.065, 0.045, 0.98, 6]} />
          </mesh>
          <mesh position={[0, 0.05, 0]} material={hoofMat}>
            <cylinderGeometry args={[0.052, 0.068, 0.1, 6]} />
          </mesh>
        </group>
      ))}
      {/* Articulated neck, head, eyes, ears, nose & branching antlers */}
      <group ref={neckRef} position={[0.58, 1.32, 0]}>
        <mesh position={[0.18, 0.36, 0]} rotation={[0, 0, -0.42]} material={coatMat} castShadow>
          <cylinderGeometry args={[0.14, 0.2, 0.78, 7]} />
        </mesh>
        <mesh position={[0.44, 0.74, 0]} rotation={[0, 0, Math.PI / 2 - 0.18]} material={coatMat} castShadow>
          <capsuleGeometry args={[0.14, 0.28, 6, 8]} />
        </mesh>
        {/* Ears */}
        <mesh position={[0.3, 0.86, -0.14]} rotation={[-0.6, 0, 0.2]} material={coatMat}>
          <coneGeometry args={[0.045, 0.18, 5]} />
        </mesh>
        <mesh position={[0.3, 0.86, 0.14]} rotation={[0.6, 0, 0.2]} material={coatMat}>
          <coneGeometry args={[0.045, 0.18, 5]} />
        </mesh>
        {/* Eyes */}
        <mesh position={[0.47, 0.79, -0.11]} material={hoofMat}>
          <sphereGeometry args={[0.024, 6, 6]} />
        </mesh>
        <mesh position={[0.47, 0.79, 0.11]} material={hoofMat}>
          <sphereGeometry args={[0.024, 6, 6]} />
        </mesh>
        {/* Muzzle nose (Rudolph folklore tribute on lead reindeer) */}
        <mesh position={[0.67, 0.7, 0]}>
          <sphereGeometry args={[hasRedNose ? 0.068 : 0.055, 8, 8]} />
          {hasRedNose ? (
            <meshStandardMaterial color="#d42b2b" emissive="#ff3333" emissiveIntensity={1.6} roughness={0.28} />
          ) : (
            <primitive object={hoofMat} attach="material" />
          )}
        </mesh>
        {/* Branching Antlers */}
        {[-0.12, 0.12].map((az, i) => (
          <group key={i} position={[0.36, 0.9, az]} rotation={[i === 0 ? -0.35 : 0.35, 0, -0.2]}>
            <mesh position={[0, 0.28, 0]} material={antlerMat}>
              <cylinderGeometry args={[0.024, 0.038, 0.62, 5]} />
            </mesh>
            <mesh position={[0.13, 0.38, 0]} rotation={[0, 0, -0.75]} material={antlerMat}>
              <cylinderGeometry args={[0.017, 0.026, 0.34, 5]} />
            </mesh>
            <mesh position={[-0.08, 0.48, 0]} rotation={[0, 0, 0.65]} material={antlerMat}>
              <cylinderGeometry args={[0.015, 0.022, 0.26, 5]} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Tail */}
      <mesh position={[-0.78, 1.18, 0]} material={chestMat}>
        <sphereGeometry args={[0.12, 6, 6]} />
      </mesh>
    </group>
  );
}
