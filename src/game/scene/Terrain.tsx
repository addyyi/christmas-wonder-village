import { useEffect, useMemo } from 'react';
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
 * recessed Frozen Lake & creek ice sheet, and surrounding snow-capped alpine mountain peaks.
 */
export function Terrain() {
  const mats = useMemo(() => getMaterials(), []);

  const terrainGeo = useMemo(() => {
    const size = 180;
    const segs = 84;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const snowColor = new THREE.Color('#d8e3ee');
    const snowShadowColor = new THREE.Color('#9db1c7');
    const roadColor = new THREE.Color('#666d78');
    const shoreColor = new THREE.Color('#738291');
    const temp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      const road = getRoadFactor(x, z);
      const lakeD = getLakeSignedDist(x, z);
      const creekD = getCreekDist(x, z);

      // Base snow variation
      const subtle = (Math.sin(x * 0.14) * Math.cos(z * 0.13) + 1) * 0.5;
      temp.copy(snowShadowColor).lerp(snowColor, 0.55 + subtle * 0.45);

      // Shore darkening near ice
      if (lakeD < 0.25 || creekD < 1.2) {
        const edge = Math.min(
          1,
          Math.max(0, 1 - Math.min(lakeD, creekD * 0.25) / 0.25)
        );
        temp.lerp(shoreColor, edge * 0.55);
      }

      // Blend cobblestone / packed winter road tracks
      if (road > 0.01) {
        temp.lerp(roadColor, road * 0.85);
      }

      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  const mountainPeaks = useMemo(() => {
    const rand = seededRandom(4207);
    const peaks: Array<{
      pos: [number, number, number];
      scale: [number, number, number];
      rotY: number;
      snowHeight: number;
    }> = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.16;
      const dist = 108 + rand() * 34;
      const h = 34 + rand() * 44;
      const r = 24 + rand() * 20;
      peaks.push({
        pos: [Math.cos(angle) * dist, h * 0.36 - 4, Math.sin(angle) * dist],
        scale: [r, h, r * (0.75 + rand() * 0.45)],
        rotY: rand() * Math.PI,
        snowHeight: 0.42 + rand() * 0.2,
      });
    }
    return peaks;
  }, []);

  const rockMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#344154',
        roughness: 0.94,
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
        bumpScale: 0.07,
        roughness: 0.86,
        metalness: 0.03,
      }),
    [mats]
  );

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      rockMat.dispose();
      terrainMat.dispose();
    };
  }, [terrainGeo, rockMat, terrainMat]);

  return (
    <group name="terrain_root">
      {/* Main valley snow & road ground */}
      <mesh geometry={terrainGeo} material={terrainMat} receiveShadow name="valley_terrain" />

      {/* Circular cobblestone plaza ring around the Town Square Christmas Tree */}
      <mesh
        position={[0, 0.035, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={mats.road}
        receiveShadow
      >
        <ringGeometry args={[3.15, 13.0, 48]} />
      </mesh>

      {/* Entrance cobblestone spine */}
      <mesh
        position={[0, 0.032, 29.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={mats.road}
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
        <circleGeometry args={[14.8, 48]} />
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

      {/* Snow-capped alpine mountain ring amphitheatre */}
      <group name="alpine_mountains">
        {mountainPeaks.map((p, idx) => (
          <group key={idx} position={p.pos} rotation={[0, p.rotY, 0]}>
            <mesh material={rockMat} scale={[p.scale[0], p.scale[1], p.scale[2]]}>
              <coneGeometry args={[1, 1, 7]} />
            </mesh>
            <mesh
              position={[0, p.scale[1] * 0.24, 0]}
              material={mats.snowRoof}
              scale={[p.scale[0] * 0.56, p.scale[1] * 0.54, p.scale[2] * 0.56]}
            >
              <coneGeometry args={[1, 1, 7]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
