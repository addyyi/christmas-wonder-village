import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';

/** Shared module-level unit geometries reused across all street props */
const PROP_BOX = new THREE.BoxGeometry(1, 1, 1);
const PROP_CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
const PROP_SPHERE = new THREE.SphereGeometry(1, 6, 6);
const PROP_CONE = new THREE.ConeGeometry(1, 1, 6);
const PROP_TORUS = new THREE.TorusGeometry(0.24, 0.065, 6, 12);

const DIMMED_GLASS_MAT = new THREE.MeshStandardMaterial({
  color: '#424c5c',
  emissive: '#000000',
  emissiveIntensity: 0,
  roughness: 0.4,
});
const LIT_GLASS_MAT = new THREE.MeshStandardMaterial({
  color: '#ffe6b0',
  emissive: '#ffb84d',
  emissiveIntensity: 2.2,
  roughness: 0.2,
});
const CAMPFIRE_STONE_GEO = new THREE.DodecahedronGeometry(0.19, 0);
const FLAME_OUTER_MAT = new THREE.MeshBasicMaterial({ color: '#ff7f2a', transparent: true, opacity: 0.9 });
const FLAME_INNER_MAT = new THREE.MeshBasicMaterial({ color: '#ffe085', transparent: true, opacity: 0.95 });

/** Cast-iron Victorian alpine street lamp post with warm lantern glow */
export function StreetLantern({
  position,
  lanternId,
  withLight = false,
  height = 3.9,
}: {
  position: [number, number, number];
  lanternId?: string;
  withLight?: boolean;
  height?: number;
}) {
  const mats = useMemo(() => getMaterials(), []);
  const dimmed = useGameStore((s) =>
    lanternId ? s.toggledLanternIds.includes(lanternId) : false
  );
  const treeLit = useGameStore((s) => s.treeLit);
  const highLights = useGameStore((s) => s.graphicsQuality === 'high');

  return (
    <group position={position}>
      <mesh geometry={PROP_CYL} position={[0, 0.22, 0]} scale={[0.26, 0.44, 0.26]} material={mats.stoneDark} />
      <mesh geometry={PROP_CYL} position={[0, height / 2, 0]} scale={[0.08, height, 0.08]} material={mats.iron} />
      <mesh geometry={PROP_CYL} position={[0, height - 0.1, 0]} scale={[0.14, 0.18, 0.14]} material={mats.iron} />
      <mesh
        geometry={PROP_CYL}
        position={[0, height + 0.18, 0]}
        scale={[0.19, 0.44, 0.19]}
        material={dimmed ? DIMMED_GLASS_MAT : LIT_GLASS_MAT}
      />
      <mesh geometry={PROP_CONE} position={[0, height + 0.46, 0]} scale={[0.28, 0.26, 0.28]} material={mats.iron} />
      {withLight && highLights && !dimmed && (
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

/** Wooden festive Christmas market stall using shared unit geometries & instanced bulbs */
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
  const awningMat = awningColor === '#6f1f26' ? mats.burgundy : mats.shutterGreen;
  const bulbRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    if (!bulbRef.current) return;
    const dummy = new THREE.Object3D();
    [-1.1, -0.55, 0, 0.55, 1.1].forEach((lx, i) => {
      dummy.position.set(lx, 2.2, 0.78);
      dummy.scale.setScalar(0.055);
      dummy.updateMatrix();
      bulbRef.current!.setMatrixAt(i, dummy.matrix);
    });
    bulbRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={PROP_BOX} position={[0, 0.55, 0]} scale={[3.0, 1.1, 1.5]} material={mats.timber} castShadow receiveShadow />
      <mesh geometry={PROP_BOX} position={[0, 1.14, 0.12]} scale={[3.16, 0.1, 1.72]} material={mats.timberPlank} receiveShadow />
      <mesh geometry={PROP_BOX} position={[0, 1.72, -0.68]} scale={[2.96, 1.25, 0.12]} material={mats.timberDark} />
      {[
        [-1.42, -0.65],
        [1.42, -0.65],
        [-1.42, 0.65],
        [1.42, 0.65],
      ].map(([px, pz], i) => (
        <mesh key={i} geometry={PROP_BOX} position={[px, 1.78, pz]} scale={[0.14, 1.45, 0.14]} material={mats.timberDark} />
      ))}
      <mesh geometry={PROP_BOX} position={[0, 2.66, 0.44]} rotation={[0.42, 0, 0]} scale={[3.4, 0.12, 1.45]} material={awningMat} castShadow />
      <mesh geometry={PROP_BOX} position={[0, 2.75, 0.48]} rotation={[0.42, 0, 0]} scale={[3.46, 0.14, 1.48]} material={mats.snowRoof} />
      <mesh geometry={PROP_BOX} position={[0, 2.66, -0.44]} rotation={[-0.42, 0, 0]} scale={[3.4, 0.12, 1.45]} material={awningMat} castShadow />
      <mesh geometry={PROP_BOX} position={[0, 2.75, -0.48]} rotation={[-0.42, 0, 0]} scale={[3.46, 0.14, 1.48]} material={mats.snowRoof} />

      <mesh geometry={PROP_CYL} position={[0, 2.28, 0.72]} rotation={[0, 0, Math.PI / 2]} scale={[0.09, 2.95, 0.09]} material={mats.pine} />
      <instancedMesh ref={bulbRef} args={[PROP_SPHERE, mats.lanternGlow, 5]} />

      <mesh geometry={PROP_TORUS} position={[0, 0.65, 0.78]} material={mats.pine} />
      <mesh geometry={PROP_BOX} position={[-0.85, 1.32, 0.15]} scale={[0.36, 0.28, 0.34]} material={mats.burgundy} />
      <mesh geometry={PROP_CYL} position={[-0.35, 1.3, 0.22]} scale={[0.13, 0.24, 0.13]} material={mats.brass} />
      <mesh geometry={PROP_BOX} position={[0.45, 1.28, 0.18]} scale={[0.42, 0.22, 0.32]} material={mats.shutterGreen} />
      <mesh geometry={PROP_BOX} position={[1.0, 1.34, 0.12]} scale={[0.28, 0.32, 0.28]} material={seed % 2 === 0 ? mats.hay : mats.santaRed} />
      <mesh geometry={PROP_SPHERE} position={[0, 2.15, 0]} scale={0.09} material={mats.lanternGlow} />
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
      <mesh geometry={PROP_BOX} position={[0, 0.45, 0]} scale={[1.9, 0.08, 0.52]} material={mats.timber} castShadow receiveShadow />
      <mesh geometry={PROP_BOX} position={[0, 0.82, -0.22]} rotation={[-0.18, 0, 0]} scale={[1.9, 0.42, 0.07]} material={mats.timber} />
      <mesh geometry={PROP_BOX} position={[-0.78, 0.23, 0]} scale={[0.09, 0.46, 0.48]} material={mats.iron} />
      <mesh geometry={PROP_BOX} position={[0.78, 0.23, 0]} scale={[0.09, 0.46, 0.48]} material={mats.iron} />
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
      <mesh geometry={PROP_CYL} position={[0, 0.9, 0]} scale={[0.1, 1.8, 0.1]} material={mats.candyStripe} castShadow />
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
  const highLights = useGameStore((s) => s.graphicsQuality === 'high');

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
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} geometry={CAMPFIRE_STONE_GEO} position={[Math.cos(a) * 0.58, 0.12, Math.sin(a) * 0.58]} material={mats.stoneDark} />
        );
      })}
      <mesh geometry={PROP_CYL} position={[0, 0.14, 0]} rotation={[0, 0.5, Math.PI / 2]} scale={[0.1, 1.0, 0.1]} material={mats.timberDark} />
      <mesh geometry={PROP_CYL} position={[0, 0.14, 0]} rotation={[0, -0.5, Math.PI / 2]} scale={[0.1, 1.0, 0.1]} material={mats.timberDark} />
      <group ref={flameRef} position={[0, 0.2, 0]}>
        <mesh geometry={PROP_CONE} position={[0, 0.36, 0]} scale={[0.32, 0.85, 0.32]} material={FLAME_OUTER_MAT} />
        <mesh geometry={PROP_CONE} position={[0, 0.28, 0]} scale={[0.19, 0.58, 0.19]} material={FLAME_INNER_MAT} />
      </group>
      {withLight && highLights && (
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
      <mesh geometry={PROP_SPHERE} position={[0, 0.66, 0]} scale={[0.78, 0.29, 0.62]} material={mats.snowRoof} receiveShadow />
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
      <mesh geometry={PROP_BOX} position={[-len / 2, 0.55, 0]} scale={[0.14, 1.15, 0.14]} material={mats.timberDark} />
      <mesh geometry={PROP_BOX} position={[len / 2, 0.55, 0]} scale={[0.14, 1.15, 0.14]} material={mats.timberDark} />
      <mesh geometry={PROP_BOX} position={[0, 0.88, 0]} scale={[len, 0.1, 0.08]} material={mats.timber} />
      <mesh geometry={PROP_BOX} position={[0, 0.45, 0]} scale={[len, 0.1, 0.08]} material={mats.timber} />
    </group>
  );
}
