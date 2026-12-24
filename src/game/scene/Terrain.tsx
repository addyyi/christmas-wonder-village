import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import {
  WATER_LEVEL,
  getCreekDist,
  getLakeSignedDist,
  getRoadFactor,
  getTerrainHeight,
  seededRandom,
} from '../worldData';

/**
 * Undulating winter valley terrain with vertex-blended cobblestone/packed-snow roads,
 * aspect-corrected entrance cobblestone avenue, recessed Frozen Lake & creek ice sheet,
 * and layered snow-capped alpine mountain ridges.
 */
export function Terrain() {
  const mats = useMemo(() => getMaterials(), []);

  const terrainGeo = useMemo(() => {
    const size = 180;
    const segs = 76;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const snowColor = new THREE.Color('#dce7f2');
    const snowShadowColor = new THREE.Color('#9db3ca');
    const roadColor = new THREE.Color('#6f7782');
    const shoreColor = new THREE.Color('#7a8999');
    const temp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      const road = getRoadFactor(x, z);
      const lakeD = getLakeSignedDist(x, z);
      const creekD = getCreekDist(x, z);

      const subtle = (Math.sin(x * 0.14) * Math.cos(z * 0.13) + 1) * 0.5;
      temp.copy(snowShadowColor).lerp(snowColor, 0.58 + subtle * 0.42);

      if (lakeD < 0.25 || creekD < 1.2) {
        const edge = Math.min(1, Math.max(0, 1 - Math.min(lakeD, creekD * 0.25) / 0.25));
        temp.lerp(shoreColor, edge * 0.5);
      }

      if (road > 0.01) {
        temp.lerp(roadColor, road * 0.8);
      }

      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Broad, craggy snow-capped mountain ring geometry using vertex colors (1 instanced-like merged look per mesh)
  const mountainPeaks = useMemo(() => {
    const rand = seededRandom(4207);
    const peaks: Array<{
      pos: [number, number, number];
      scale: [number, number, number];
      rotY: number;
    }> = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
      const dist = 118 + rand() * 34;
      const h = 28 + rand() * 34;
      const r = 34 + rand() * 26;
      peaks.push({
        pos: [Math.cos(angle) * dist, h * 0.32 - 6, Math.sin(angle) * dist],
        scale: [r, h, r * (0.72 + rand() * 0.48)],
        rotY: rand() * Math.PI,
      });
    }
    return peaks;
  }, []);

  // Vertex-colored mountain geometry so rock & snow blend naturally (eliminates 2nd cone draw call per peak!)
  const mountainGeo = useMemo(() => {
    const geo = new THREE.ConeGeometry(1, 1, 9, 4);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const rock = new THREE.Color('#3b4c63');
    const snow = new THREE.Color('#cfdceb');
    const c = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i); // -0.5 to 0.5
      const pz = pos.getZ(i);
      // Slight craggy ridge displacement away from apex
      if (py < 0.46) {
        const ridge = 1 + Math.sin(Math.atan2(pz, px) * 3.0 + py * 4.0) * 0.14;
        pos.setX(i, px * ridge);
        pos.setZ(i, pz * ridge);
      }
      const snowMask = Math.max(0, Math.min(1, (py + 0.08) / 0.38));
      c.copy(rock).lerp(snow, snowMask * snowMask);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  const mountainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.92,
        metalness: 0.02,
      }),
    []
  );

  const terrainMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: mats.snow.map,
        bumpMap: mats.snow.bumpMap,
        bumpScale: 0.06,
        roughness: 0.87,
        metalness: 0.03,
      }),
    [mats]
  );

  // Single InstancedMesh for all 24 mountain peaks (24 draw calls -> 1 draw call!)
  const mountainRef = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const mesh = mountainRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < mountainPeaks.length; i++) {
      const p = mountainPeaks[i];
      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.scale[0], p.scale[1], p.scale[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [mountainPeaks]);

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      mountainGeo.dispose();
      mountainMat.dispose();
      terrainMat.dispose();
    };
  }, [terrainGeo, mountainGeo, mountainMat, terrainMat]);

  return (
    <group name="terrain_root">
      {/* Main valley snow & blended road ground */}
      <mesh geometry={terrainGeo} material={terrainMat} receiveShadow name="valley_terrain" />

      {/* Circular cobblestone plaza ring around the Town Square Christmas Tree */}
      <mesh
        position={[0, 0.035, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={mats.road}
        receiveShadow
      >
        <ringGeometry args={[3.1, 13.1, 36]} />
      </mesh>

      {/* Entrance cobblestone spine with aspect-corrected square stones */}
      <mesh
        position={[0, 0.032, 29.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={mats.roadEntrance}
        receiveShadow
      >
        <planeGeometry args={[5.4, 34]} />
      </mesh>

      {/* Frozen Lake ice surface */}
      <mesh
        position={[-28, WATER_LEVEL, 25]}
        rotation={[-Math.PI / 2, 0, 0.08]}
        material={mats.ice}
        receiveShadow
        name="frozen_lake_ice"
      >
        <circleGeometry args={[14.8, 36]} />
      </mesh>

      {/* Creek frozen ribbon from Workshop past bridge into Frozen Lake */}
      <mesh
        position={[-23, WATER_LEVEL - 0.01, -18]}
        rotation={[-Math.PI / 2, 0, 0.06]}
        material={mats.ice}
        receiveShadow
      >
        <planeGeometry args={[5.8, 72]} />
      </mesh>

      {/* Broad snow-draped alpine mountain amphitheatre (single InstancedMesh) */}
      <instancedMesh
        ref={mountainRef}
        args={[mountainGeo, mountainMat, mountainPeaks.length]}
        name="alpine_mountains"
      />
    </group>
  );
}
