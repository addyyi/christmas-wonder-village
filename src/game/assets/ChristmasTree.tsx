import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';

/**
 * Centerpiece 14m Christmas Tree in Town Square.
 * Performance-optimized:
 * - InstancedMesh for all 96 spiral fairy bulbs (1 draw call instead of 96!)
 * - InstancedMesh for all 48 metallic baubles (1 draw call instead of 48!)
 * - Thinner, natural scalloped snow dusting so rich evergreen boughs shine
 * - Faceted multi-point golden star topper + pulsing ceremony glow
 */
export function ChristmasTree() {
  const mats = useMemo(() => getMaterials(), []);
  const treeLit = useGameStore((s) => s.treeLit);
  const treeCelebrationActive = useGameStore((s) => s.treeCelebrationActive);
  const finishTreeCelebration = useGameStore((s) => s.finishTreeCelebration);
  const effectsEnabled = useGameStore((s) => s.graphics.effectsEnabled);

  const starRef = useRef<THREE.Group>(null);
  const glowLightRef = useRef<THREE.PointLight>(null);
  const ceremonyProgress = useRef(0);
  const sparkleRef = useRef<THREE.Points>(null);
  const bulbMeshRef = useRef<THREE.InstancedMesh>(null);
  const ornamentMeshRef = useRef<THREE.InstancedMesh>(null);
  const bulbMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const { ornamentData, bulbPositions, baseGifts } = useMemo(() => {
    const ornaments: Array<{ pos: [number, number, number]; color: string; r: number }> = [];
    const bulbs: Array<[number, number, number]> = [];
    const colors = ['#c43138', '#e0be6f', '#d9e3ed', '#9f2a33'];

    const turns = 7.5;
    const bulbCount = 96;
    for (let i = 0; i < bulbCount; i++) {
      const t = i / (bulbCount - 1);
      const y = 2.0 + t * 10.6;
      const maxR = (1 - t * 0.87) * 3.88;
      const a = t * Math.PI * 2 * turns;
      bulbs.push([Math.cos(a) * maxR, y, Math.sin(a) * maxR]);
      if (i % 2 === 0 && t < 0.92) {
        const oa = a + 0.35;
        const or = maxR * 0.96;
        ornaments.push({
          pos: [Math.cos(oa) * or, y - 0.14, Math.sin(oa) * or],
          color: colors[i % colors.length],
          r: 0.16 + ((i * 7) % 3) * 0.035,
        });
      }
    }

    const gifts: Array<{
      pos: [number, number, number];
      size: [number, number, number];
      rotY: number;
      color: string;
      ribbon: string;
    }> = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2;
      const dist = 2.8 + (i % 3) * 0.42;
      const h = 0.42 + (i % 4) * 0.13;
      gifts.push({
        pos: [Math.cos(a) * dist, 0.72 + h / 2 - (dist > 3.1 ? 0.7 : 0), Math.sin(a) * dist],
        size: [0.58 + (i % 3) * 0.12, h, 0.52 + ((i + 1) % 3) * 0.1],
        rotY: a + 0.4,
        color: i % 3 === 0 ? '#7d2027' : i % 3 === 1 ? '#29493a' : '#c69d52',
        ribbon: i % 2 === 0 ? '#e3c375' : '#e6eef5',
      });
    }

    return { ornamentData: ornaments, bulbPositions: bulbs, baseGifts: gifts };
  }, []);

  // Populate instanced fairy bulbs and ornaments once
  useEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    if (bulbMeshRef.current) {
      bulbPositions.forEach((bp, i) => {
        dummy.position.set(bp[0], bp[1], bp[2]);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        bulbMeshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      bulbMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ornamentMeshRef.current) {
      ornamentData.forEach((o, i) => {
        dummy.position.set(o.pos[0], o.pos[1], o.pos[2]);
        dummy.scale.setScalar(o.r);
        dummy.updateMatrix();
        ornamentMeshRef.current!.setMatrixAt(i, dummy.matrix);
        color.set(o.color);
        ornamentMeshRef.current!.setColorAt(i, color);
      });
      ornamentMeshRef.current.instanceMatrix.needsUpdate = true;
      if (ornamentMeshRef.current.instanceColor) {
        ornamentMeshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [bulbPositions, ornamentData]);

  const sparkleGeo = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 * 5;
      const r = 1.2 + Math.random() * 3.8;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = 2 + Math.random() * 12;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      sparkleGeo.dispose();
    };
  }, [sparkleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (treeLit && ceremonyProgress.current < 1) {
      ceremonyProgress.current = Math.min(1, ceremonyProgress.current + delta * 0.35);
      if (ceremonyProgress.current >= 1 && treeCelebrationActive) {
        finishTreeCelebration();
      }
    } else if (!treeLit && ceremonyProgress.current > 0) {
      ceremonyProgress.current = 0;
    }

    const boost = ceremonyProgress.current;
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity =
        1.55 + boost * (2.6 + Math.sin(t * 4.2) * 0.45);
    }
    if (starRef.current) {
      starRef.current.rotation.y = t * (treeLit ? 0.9 : 0.25);
      const s = 1 + (treeLit ? 0.2 + Math.sin(t * 3.5) * 0.08 : 0);
      starRef.current.scale.setScalar(s);
    }
    if (glowLightRef.current) {
      glowLightRef.current.intensity = 22 + boost * (38 + Math.sin(t * 3.2) * 6);
    }
    if (sparkleRef.current && treeLit && effectsEnabled) {
      sparkleRef.current.rotation.y = t * 0.32;
      const pos = sparkleRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        let py = pos.getY(i) + delta * (0.8 + (i % 5) * 0.15);
        if (py > 15.5) py = 1.5;
        pos.setY(i, py);
      }
      pos.needsUpdate = true;
    }
  });

  const tiers = [
    { y: 2.9, r: 4.15, h: 3.2 },
    { y: 4.6, r: 3.6, h: 3.0 },
    { y: 6.2, r: 3.05, h: 2.9 },
    { y: 7.7, r: 2.5, h: 2.7 },
    { y: 9.2, r: 1.95, h: 2.5 },
    { y: 10.6, r: 1.4, h: 2.3 },
    { y: 11.9, r: 0.94, h: 1.95 },
  ];

  return (
    <group position={[0, 0, 0]} name="town_square_christmas_tree">
      {/* Circular stone planter base */}
      <mesh position={[0, 0.38, 0]} material={mats.stone} castShadow receiveShadow>
        <cylinderGeometry args={[2.95, 3.1, 0.76, 20]} />
      </mesh>
      <mesh position={[0, 0.78, 0]} material={mats.snowRoof} receiveShadow>
        <cylinderGeometry args={[2.86, 2.92, 0.14, 20]} />
      </mesh>

      {/* Sturdy trunk */}
      <mesh position={[0, 2.1, 0]} material={mats.timberDark} castShadow>
        <cylinderGeometry args={[0.42, 0.58, 3.2, 9]} />
      </mesh>

      {/* Multi-tiered evergreen boughs with subtle upper frost dusting */}
      {tiers.map((tier, idx) => (
        <group key={idx} position={[0, tier.y, 0]}>
          <mesh material={idx % 2 === 0 ? mats.pineDark : mats.pine} castShadow receiveShadow>
            <coneGeometry args={[tier.r, tier.h, 12]} />
          </mesh>
          <mesh position={[0, tier.h * 0.24, 0]} material={mats.snowRoof}>
            <coneGeometry args={[tier.r * 0.54, tier.h * 0.34, 12]} />
          </mesh>
        </group>
      ))}

      {/* Instanced warm spiral fairy lights (1 draw call for all 96 bulbs!) */}
      <instancedMesh
        ref={bulbMeshRef}
        args={[undefined, undefined, bulbPositions.length]}
      >
        <sphereGeometry args={[0.105, 6, 6]} />
        <meshStandardMaterial
          ref={bulbMatRef}
          color="#ffe8b8"
          emissive={treeLit ? '#ffca64' : '#f0a643'}
          emissiveIntensity={treeLit ? 3.5 : 1.55}
          roughness={0.2}
        />
      </instancedMesh>

      {/* Instanced metallic baubles (1 draw call for all 48 ornaments!) */}
      <instancedMesh
        ref={ornamentMeshRef}
        args={[undefined, undefined, ornamentData.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial metalness={0.72} roughness={0.22} />
      </instancedMesh>

      {/* Multi-point Bethlehem Star topper */}
      <group ref={starRef} position={[0, 13.45, 0]}>
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#fff2c6"
            emissive="#ffd06b"
            emissiveIntensity={treeLit ? 4.5 : 2.3}
            metalness={0.55}
            roughness={0.18}
          />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, Math.PI / 4]} scale={0.78}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#fff2c6"
            emissive="#ffd06b"
            emissiveIntensity={treeLit ? 4.5 : 2.3}
            metalness={0.55}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Main tree warm ambient glow */}
      <pointLight
        ref={glowLightRef}
        position={[0, 6.8, 1.2]}
        color="#ffc066"
        intensity={22}
        distance={32}
        decay={1.55}
      />

      {/* Base pile of wrapped gifts */}
      {baseGifts.map((g, i) => (
        <group key={i} position={g.pos} rotation={[0, g.rotY, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={g.size} />
            <meshStandardMaterial color={g.color} roughness={0.62} />
          </mesh>
          <mesh>
            <boxGeometry args={[g.size[0] + 0.03, g.size[1] + 0.02, 0.09]} />
            <meshStandardMaterial color={g.ribbon} metalness={0.45} roughness={0.35} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.09, g.size[1] + 0.02, g.size[2] + 0.03]} />
            <meshStandardMaterial color={g.ribbon} metalness={0.45} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Rising golden sparkles after ceremony activation */}
      {treeLit && effectsEnabled && (
        <points ref={sparkleRef} geometry={sparkleGeo}>
          <pointsMaterial
            color="#ffd97a"
            size={0.38}
            transparent
            opacity={0.85}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
}
