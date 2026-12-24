import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { runtimeInput, useGameStore } from '../store';
import { getTerrainHeight } from '../worldData';

const CHIMNEYS: Array<[number, number, number]> = [
  [-35, getTerrainHeight(-35, -22) + 8.6, -24.5], // Santa's Workshop
  [35, getTerrainHeight(35, -2) + 7.2, -3.5],     // Santa's Residence
  [-16.5, getTerrainHeight(-16.5, -5.5) + 7.2, -5.5], // Town Square West
  [16.5, getTerrainHeight(16.5, -6.0) + 7.2, -6.0],   // Town Square East
];

/**
 * Lightweight atmospheric FX (very low draw calls):
 * 1. Chimney smoke puffs drifting upward (1 InstancedMesh).
 * 2. Golden sparkle burst when collecting any of the 5 gifts (1 Points).
 * 3. Festive fireworks bursts around Town Square Tree when treeLit is active (1 Points).
 * Respects graphics.effectsEnabled and reducedMotion settings.
 */
export function AtmosphereFX() {
  const effectsEnabled = useGameStore((s) => s.graphics.effectsEnabled);
  const reducedMotion = useGameStore((s) => s.graphics.reducedMotion);
  const treeLit = useGameStore((s) => s.treeLit);

  // ---------- 1. Chimney Smoke (InstancedMesh) ----------
  const smokeRef = useRef<THREE.InstancedMesh>(null);
  const puffsPerChimney = 5;
  const totalPuffs = CHIMNEYS.length * puffsPerChimney;
  const smokeGeo = useMemo(() => new THREE.SphereGeometry(0.42, 7, 7), []);
  const smokeMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#dde6f0',
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
    []
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // ---------- 2. Gift Pickup Burst (Points) ----------
  const burstCount = 36;
  const burstRef = useRef<THREE.Points>(null);
  const burstGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(burstCount * 3), 3));
    return geo;
  }, []);
  const burstVel = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < burstCount; i++) {
      const a = (i / burstCount) * Math.PI * 2;
      const elev = 0.35 + ((i * 7) % 10) * 0.08;
      const spd = 1.6 + ((i * 13) % 7) * 0.35;
      arr.push(new THREE.Vector3(Math.cos(a) * spd, elev * spd + 1.1, Math.sin(a) * spd));
    }
    return arr;
  }, []);
  const burstMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#f5dda0',
        size: 0.28,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    []
  );
  const lastBurstTime = useRef(0);

  // ---------- 3. Celebration Fireworks (Points when treeLit) ----------
  const fwCount = 120;
  const fwRef = useRef<THREE.Points>(null);
  const fwGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(fwCount * 3);
    const col = new Float32Array(fwCount * 3);
    const palette = [
      new THREE.Color('#f7d57c'),
      new THREE.Color('#eb5757'),
      new THREE.Color('#6fcf97'),
      new THREE.Color('#8ecae6'),
    ];
    for (let i = 0; i < fwCount; i++) {
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return geo;
  }, []);
  const fwDirs = useMemo(() => {
    const dirs: THREE.Vector3[] = [];
    for (let i = 0; i < fwCount; i++) {
      const u = ((i * 37) % 100) / 100;
      const v = ((i * 73) % 100) / 100;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      dirs.push(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta),
          Math.cos(phi),
          Math.sin(phi) * Math.sin(theta)
        )
      );
    }
    return dirs;
  }, []);
  const fwMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.42,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      smokeGeo.dispose();
      smokeMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      fwGeo.dispose();
      fwMat.dispose();
    };
  }, [smokeGeo, smokeMat, burstGeo, burstMat, fwGeo, fwMat]);

  useFrame((state) => {
    const t = state.clock.elapsedTime * (reducedMotion ? 0.35 : 1);

    // Update chimney smoke puffs
    if (smokeRef.current && effectsEnabled) {
      let idx = 0;
      for (let c = 0; c < CHIMNEYS.length; c++) {
        const [cx, cy, cz] = CHIMNEYS[c];
        for (let p = 0; p < puffsPerChimney; p++) {
          const life = (t * 0.28 + p / puffsPerChimney + c * 0.17) % 1;
          const rise = life * 5.2;
          const driftX = life * 1.4 + Math.sin(t + c + p) * 0.28;
          const driftZ = life * 0.55;
          const sc = 0.55 + life * 1.35;
          dummy.position.set(cx + driftX, cy + rise, cz + driftZ);
          dummy.scale.setScalar(sc);
          dummy.updateMatrix();
          smokeRef.current.setMatrixAt(idx++, dummy.matrix);
        }
      }
      smokeRef.current.instanceMatrix.needsUpdate = true;
    }

    // Update gift pickup sparkle burst
    const burst = runtimeInput.pickupBurst;
    if (burst && burstRef.current) {
      const age = (performance.now() - burst.time) / 1000;
      if (burst.time !== lastBurstTime.current) {
        lastBurstTime.current = burst.time;
        burstMat.color.set(burst.color);
      }
      if (age < 1.15) {
        const attr = burstGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < burstCount; i++) {
          const v = burstVel[i];
          attr.setXYZ(
            i,
            burst.x + v.x * age,
            burst.y + v.y * age - 2.2 * age * age,
            burst.z + v.z * age
          );
        }
        attr.needsUpdate = true;
        burstMat.opacity = Math.max(0, 1 - age / 1.15);
      } else {
        burstMat.opacity = 0;
      }
    } else {
      burstMat.opacity = 0;
    }

    // Update celebration fireworks above Town Square when tree is lit
    if (treeLit && effectsEnabled && fwRef.current) {
      const cycleLen = 2.8;
      const bursts = 2;
      const attr = fwGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < fwCount; i++) {
        const b = i % bursts;
        const localT = (t + b * 1.4) % cycleLen;
        const p = localT / cycleLen;
        const originX = b === 0 ? -9.5 : 9.5;
        const originY = 20.5 + b * 2.5;
        const originZ = b === 0 ? -6.5 : -4.5;
        const rad = p * 7.8;
        const d = fwDirs[i];
        attr.setXYZ(
          i,
          originX + d.x * rad,
          originY + d.y * rad - 2.6 * p * p,
          originZ + d.z * rad
        );
      }
      attr.needsUpdate = true;
      fwMat.opacity = Math.max(0.15, Math.sin(((t % cycleLen) / cycleLen) * Math.PI) * 0.92);
    } else {
      fwMat.opacity = 0;
    }
  });

  return (
    <group name="atmosphere_fx">
      {effectsEnabled && (
        <instancedMesh ref={smokeRef} args={[smokeGeo, smokeMat, totalPuffs]} frustumCulled={false} />
      )}
      <points ref={burstRef} geometry={burstGeo} material={burstMat} frustumCulled={false} />
      <points ref={fwRef} geometry={fwGeo} material={fwMat} frustumCulled={false} />
    </group>
  );
}
