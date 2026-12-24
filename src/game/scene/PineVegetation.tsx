import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import {
  getCreekDist,
  getLakeSignedDist,
  getRoadFactor,
  getTerrainHeight,
  seededRandom,
} from '../worldData';

interface TreePlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  variant: number;
}

/**
 * Varied alpine evergreen forest matching Reference 10:
 * Tall narrow spruce, conical firs, and snow-dusted saplings placed cleanly
 * around the perimeter, hills, lakeside, and landing ridge using InstancedMesh
 * for very low draw calls.
 */
export function PineVegetation() {
  const mats = useMemo(() => getMaterials(), []);
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const foliage1Ref = useRef<THREE.InstancedMesh>(null);
  const foliage2Ref = useRef<THREE.InstancedMesh>(null);
  const foliage3Ref = useRef<THREE.InstancedMesh>(null);
  const snow1Ref = useRef<THREE.InstancedMesh>(null);
  const snow2Ref = useRef<THREE.InstancedMesh>(null);
  const snow3Ref = useRef<THREE.InstancedMesh>(null);

  const placements = useMemo<TreePlacement[]>(() => {
    const rand = seededRandom(8842);
    const list: TreePlacement[] = [];

    const isClear = (x: number, z: number): boolean => {
      // Clear Town Square & central village plaza
      if (Math.hypot(x, z) < 22) return false;
      // Clear roads
      if (getRoadFactor(x, z) > 0.08) return false;
      // Clear lake & creek
      if (getLakeSignedDist(x, z) < 0.14) return false;
      if (getCreekDist(x, z) < 2.2) return false;
      // Clear Entrance corridor
      if (Math.abs(x) < 17 && z > 18 && z < 48) return false;
      // Clear Workshop footprint & front porch
      if (x > -44 && x < -25 && z > -30 && z < -11) return false;
      // Clear Candy Cane Street zone
      if (x > 10 && x < 42 && z > 7 && z < 38) return false;
      // Clear Santa's Landing deck & paddock
      if (x > 25 && x < 49 && z > -35 && z < -14) return false;
      // Clear Clocktower Hall
      if (x > -13 && x < 13 && z > -32 && z < -15) return false;
      // Clear Christmas History Museum (17.5, -24.5)
      if (x > 10 && x < 26 && z > -32 && z < -14) return false;
      // Clear Santa's House (35, -2)
      if (x > 26 && x < 44 && z > -10 && z < 7) return false;
      // Clear boathouse
      if (x > -48 && x < -35 && z > 14 && z < 28) return false;
      return true;
    };

    // Hero accent trees framing entrance & square edges
    const heroSpots: Array<[number, number, number]> = [
      [-8.5, 39, 1.15],
      [8.5, 39, 1.1],
      [-10.5, 44, 1.35],
      [10.5, 44, 1.25],
      [-21, 14, 1.2],
      [-17, 37, 1.3],
      [-37, 39, 1.4],
      [-45, 31, 1.25],
      [25, -8, 1.2],
      [22, -16, 1.05],
      [-20, -28, 1.35],
      [-47, -14, 1.45],
      [48, -12, 1.35],
    ];
    heroSpots.forEach(([x, z, s], i) => {
      list.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        scale: s,
        rotY: i * 1.17,
        variant: i % 3,
      });
    });

    // Dense surrounding forest ring
    for (let i = 0; i < 480 && list.length < 185; i++) {
      const x = (rand() - 0.5) * 145;
      const z = (rand() - 0.5) * 145;
      const r = Math.hypot(x, z);
      if (r < 24 || r > 76) continue;
      if (!isClear(x, z)) continue;
      // Keep spacing
      if (list.some((p) => Math.hypot(p.x - x, p.z - z) < 3.8)) continue;
      const distFactor = r > 50 ? 1.15 + rand() * 0.65 : 0.72 + rand() * 0.65;
      list.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        scale: distFactor,
        rotY: rand() * Math.PI * 2,
        variant: Math.floor(rand() * 3),
      });
    }

    return list;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    placements.forEach((p, i) => {
      const s = p.scale;
      const stretchY = p.variant === 0 ? 1.22 : p.variant === 1 ? 0.96 : 1.05;
      const spreadX = p.variant === 0 ? 0.85 : p.variant === 1 ? 1.12 : 1.0;

      // Trunk
      dummy.position.set(p.x, p.y + 1.1 * s * stretchY, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(s, s * stretchY, s);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      // Foliage Tier 1 (bottom wide)
      dummy.position.set(p.x, p.y + 2.8 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX, s * stretchY, s * spreadX);
      dummy.updateMatrix();
      foliage1Ref.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 3.05 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX * 0.9, s * stretchY * 0.55, s * spreadX * 0.9);
      dummy.updateMatrix();
      snow1Ref.current?.setMatrixAt(i, dummy.matrix);

      // Foliage Tier 2 (middle)
      dummy.position.set(p.x, p.y + 4.7 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX * 0.78, s * stretchY * 0.88, s * spreadX * 0.78);
      dummy.updateMatrix();
      foliage2Ref.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 4.92 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX * 0.7, s * stretchY * 0.48, s * spreadX * 0.7);
      dummy.updateMatrix();
      snow2Ref.current?.setMatrixAt(i, dummy.matrix);

      // Foliage Tier 3 (top crown)
      dummy.position.set(p.x, p.y + 6.4 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX * 0.52, s * stretchY * 0.76, s * spreadX * 0.52);
      dummy.updateMatrix();
      foliage3Ref.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y + 6.62 * s * stretchY, p.z);
      dummy.scale.set(s * spreadX * 0.46, s * stretchY * 0.42, s * spreadX * 0.46);
      dummy.updateMatrix();
      snow3Ref.current?.setMatrixAt(i, dummy.matrix);
    });

    [trunkRef, foliage1Ref, foliage2Ref, foliage3Ref, snow1Ref, snow2Ref, snow3Ref].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true;
    });
  }, [placements]);

  const count = placements.length;

  return (
    <group name="pine_vegetation">
      <instancedMesh ref={trunkRef} args={[undefined, undefined, count]} material={mats.timberDark} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.28, 2.4, 7]} />
      </instancedMesh>
      <instancedMesh ref={foliage1Ref} args={[undefined, undefined, count]} material={mats.pineDark} castShadow receiveShadow>
        <coneGeometry args={[2.3, 3.2, 8]} />
      </instancedMesh>
      <instancedMesh ref={snow1Ref} args={[undefined, undefined, count]} material={mats.snowRoof} receiveShadow>
        <coneGeometry args={[2.18, 2.1, 8]} />
      </instancedMesh>
      <instancedMesh ref={foliage2Ref} args={[undefined, undefined, count]} material={mats.pine} castShadow receiveShadow>
        <coneGeometry args={[2.1, 3.0, 8]} />
      </instancedMesh>
      <instancedMesh ref={snow2Ref} args={[undefined, undefined, count]} material={mats.snowRoof} receiveShadow>
        <coneGeometry args={[1.95, 1.9, 8]} />
      </instancedMesh>
      <instancedMesh ref={foliage3Ref} args={[undefined, undefined, count]} material={mats.pine} castShadow receiveShadow>
        <coneGeometry args={[1.7, 2.9, 7]} />
      </instancedMesh>
      <instancedMesh ref={snow3Ref} args={[undefined, undefined, count]} material={mats.snowRoof} receiveShadow>
        <coneGeometry args={[1.55, 1.85, 7]} />
      </instancedMesh>
    </group>
  );
}
