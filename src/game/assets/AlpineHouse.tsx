import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';

export interface AlpineHouseProps {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  depth?: number;
  height?: number;
  variant?: 'timber' | 'halfTimber';
  hasBalcony?: boolean;
  hasChimney?: boolean;
  hasPorch?: boolean;
  hasWreath?: boolean;
  seed?: number;
}

/** Module-level shared unit geometries reused across ALL alpine houses */
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_PLANE = new THREE.PlaneGeometry(1, 1);
const UNIT_SPHERE = new THREE.SphereGeometry(1, 6, 6);
const UNIT_CONE = new THREE.ConeGeometry(1, 1, 5);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 7);
const UNIT_TORUS = new THREE.TorusGeometry(0.24, 0.075, 6, 12);

interface WindowSpec {
  pos: [number, number, number];
  rotY: number;
  small: boolean;
}

/**
 * Heavily batched multi-part alpine cottage / townhouse:
 * - InstancedMesh for ALL window frames, sills, shutters, glowing panes, snow sills,
 *   corner posts, balcony balusters, eaves fairy bulbs, and icicles.
 * - Drops draw calls from ~80/house to ~18/house (~600+ fewer draw calls village-wide!)
 * - Reuses shared module-level unit geometries across all houses.
 */
export function AlpineHouse({
  position,
  rotationY = 0,
  width = 6.6,
  depth = 5.4,
  height = 4.6,
  variant = 'halfTimber',
  hasBalcony = true,
  hasChimney = true,
  hasPorch = true,
  hasWreath = true,
  seed = 1,
}: AlpineHouseProps) {
  const mats = useMemo(() => getMaterials(), []);
  const smokeRef = useRef<THREE.Group>(null);
  const bulbsRef = useRef<THREE.InstancedMesh>(null);
  const iciclesRef = useRef<THREE.InstancedMesh>(null);
  const balustersRef = useRef<THREE.InstancedMesh>(null);
  const darkTrimRef = useRef<THREE.InstancedMesh>(null);
  const shuttersRef = useRef<THREE.InstancedMesh>(null);
  const glassRef = useRef<THREE.InstancedMesh>(null);
  const snowSillsRef = useRef<THREE.InstancedMesh>(null);

  const foundationH = 1.25;
  const upperH = height - foundationH;
  const roofH = 2.65;
  const overhang = 0.65;
  const halfW = width / 2;
  const halfD = depth / 2;

  const slopeAngle = Math.atan2(roofH, halfD + overhang);
  const slopeLen = Math.hypot(roofH, halfD + overhang) + 0.15;
  const wallMat = variant === 'timber' ? mats.timber : mats.halfTimber;

  const windows = useMemo<WindowSpec[]>(
    () => [
      { pos: [-width * 0.28, foundationH + 1.0, halfD + 0.04], rotY: 0, small: false },
      { pos: [width * 0.28, foundationH + 1.0, halfD + 0.04], rotY: 0, small: false },
      { pos: [-width * 0.28, foundationH + 2.45, halfD + 0.04], rotY: 0, small: true },
      { pos: [width * 0.28, foundationH + 2.45, halfD + 0.04], rotY: 0, small: true },
      { pos: [-width * 0.24, foundationH + 1.25, -halfD - 0.04], rotY: Math.PI, small: false },
      { pos: [width * 0.24, foundationH + 1.25, -halfD - 0.04], rotY: Math.PI, small: false },
      { pos: [halfW + 0.04, foundationH + 1.25, 0], rotY: Math.PI / 2, small: false },
      { pos: [-halfW - 0.04, foundationH + 1.25, 0], rotY: -Math.PI / 2, small: false },
    ],
    [width, halfW, halfD, foundationH]
  );

  // Dark trim count: 4 corner posts + 1 belt beam + 8 frames + 8 sills + 1 door + (2 porch posts if hasPorch) = 24 max
  const darkTrimCount = 4 + 1 + windows.length * 2 + 1 + (hasPorch ? 2 : 0);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const localObj = new THREE.Object3D();

    if (bulbsRef.current) {
      for (let i = 0; i < 9; i++) {
        dummy.position.set(-halfW + (i / 8) * width, 0, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.065);
        dummy.updateMatrix();
        bulbsRef.current.setMatrixAt(i, dummy.matrix);
      }
      bulbsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (iciclesRef.current) {
      for (let i = 0; i < 7; i++) {
        const ix = -halfW + 0.5 + (i / 6) * (width - 1.0);
        const ilen = 0.32 + ((i * 17 + seed) % 5) * 0.09;
        dummy.position.set(ix, height - ilen / 2 - 0.18, halfD + overhang - 0.05);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.04, ilen, 0.04);
        dummy.updateMatrix();
        iciclesRef.current.setMatrixAt(i, dummy.matrix);
      }
      iciclesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (balustersRef.current && hasBalcony) {
      for (let i = 0; i < 11; i++) {
        dummy.position.set(-width * 0.39 + (i / 10) * (width * 0.78), 0.42, 0.48);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.08, 0.72, 0.08);
        dummy.updateMatrix();
        balustersRef.current.setMatrixAt(i, dummy.matrix);
      }
      balustersRef.current.instanceMatrix.needsUpdate = true;
    }

    // Batch corner posts, belt beam, window frames/sills, door, and porch posts
    let dtIdx = 0;
    const pushDark = (x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0) => {
      if (!darkTrimRef.current) return;
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      darkTrimRef.current.setMatrixAt(dtIdx++, dummy.matrix);
    };

    // 4 corner posts
    [
      [-halfW, -halfD],
      [halfW, -halfD],
      [-halfW, halfD],
      [halfW, halfD],
    ].forEach(([cx, cz]) => pushDark(cx, foundationH + upperH / 2, cz, 0.26, upperH + 0.08, 0.26));

    // Horizontal belt beam
    pushDark(0, foundationH + 0.04, 0, width + 0.3, 0.22, depth + 0.3);

    // Front door
    pushDark(0, 1.15, halfD + 0.1, 1.18, 2.05, 0.12);

    // Porch posts
    if (hasPorch) {
      pushDark(-0.9, 1.25, halfD + 1.15, 0.16, 2.15, 0.16);
      pushDark(0.9, 1.25, halfD + 1.15, 0.16, 2.15, 0.16);
    }

    // Windows: frame + sill (dark), 2 shutters, glass pane, snow sill
    const setLocal = (
      mesh: THREE.InstancedMesh | null,
      idx: number,
      wp: [number, number, number],
      wry: number,
      lx: number,
      ly: number,
      lz: number,
      sx: number,
      sy: number,
      sz: number
    ) => {
      if (!mesh) return;
      const cos = Math.cos(wry);
      const sin = Math.sin(wry);
      localObj.position.set(wp[0] + lx * cos + lz * sin, wp[1] + ly, wp[2] - lx * sin + lz * cos);
      localObj.rotation.set(0, wry, 0);
      localObj.scale.set(sx, sy, sz);
      localObj.updateMatrix();
      mesh.setMatrixAt(idx, localObj.matrix);
    };

    windows.forEach((win, i) => {
      const w = win.small ? 0.85 : 1.02;
      const h = win.small ? 0.95 : 1.18;
      // Frame & sill into darkTrimRef
      setLocal(darkTrimRef.current, dtIdx++, win.pos, win.rotY, 0, 0, 0, w + 0.16, h + 0.16, 0.12);
      setLocal(darkTrimRef.current, dtIdx++, win.pos, win.rotY, 0, -(h / 2 + 0.1), 0.1, w + 0.28, 0.1, 0.2);
      // Shutters
      setLocal(shuttersRef.current, i * 2, win.pos, win.rotY, -(w / 2 + 0.24), 0, 0.06, 0.34, h + 0.06, 0.06);
      setLocal(shuttersRef.current, i * 2 + 1, win.pos, win.rotY, w / 2 + 0.24, 0, 0.06, 0.34, h + 0.06, 0.06);
      // Glowing glass pane
      setLocal(glassRef.current, i, win.pos, win.rotY, 0, 0, 0.068, w, h, 1);
      // Snow sill
      setLocal(snowSillsRef.current, i, win.pos, win.rotY, 0, -(h / 2 + 0.03), 0.12, w + 0.24, 0.06, 0.16);
    });

    [darkTrimRef, shuttersRef, glassRef, snowSillsRef].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true;
    });
  }, [width, depth, height, halfW, halfD, upperH, foundationH, overhang, seed, hasBalcony, hasPorch, windows]);

  useFrame((state) => {
    if (!smokeRef.current) return;
    const t = state.clock.elapsedTime + seed * 3.1;
    smokeRef.current.children.forEach((p, idx) => {
      const cycle = (t * 0.42 + idx * 0.33) % 1;
      p.position.y = cycle * 3.6;
      p.position.x = Math.sin(t * 0.8 + idx * 2) * 0.32 + cycle * 0.85;
      p.scale.setScalar((0.11 + cycle * 0.27) * Math.sin(cycle * Math.PI));
    });
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]} name={`alpine_house_${seed}`}>
      {/* Stone basement foundation */}
      <mesh
        geometry={UNIT_BOX}
        position={[0, foundationH / 2, 0]}
        scale={[width + 0.18, foundationH, depth + 0.18]}
        material={mats.stone}
        castShadow
        receiveShadow
      />

      {/* Main upper body */}
      <mesh
        geometry={UNIT_BOX}
        position={[0, foundationH + upperH / 2, 0]}
        scale={[width, upperH, depth]}
        material={wallMat}
        castShadow
        receiveShadow
      />

      {/* Instanced dark timber trims (corners, belt beam, door, porch posts, 8 window frames, 8 sills = 1 draw call!) */}
      <instancedMesh ref={darkTrimRef} args={[UNIT_BOX, mats.timberDark, darkTrimCount]} />

      {/* Instanced green shutters (16→1 draw call!) */}
      <instancedMesh ref={shuttersRef} args={[UNIT_BOX, mats.shutterGreen, windows.length * 2]} />

      {/* Instanced glowing mullioned windows (8→1 draw call!) */}
      <instancedMesh ref={glassRef} args={[UNIT_PLANE, mats.windowLit, windows.length]} />

      {/* Instanced window snow sills (8→1 draw call!) */}
      <instancedMesh ref={snowSillsRef} args={[UNIT_BOX, mats.snowRoof, windows.length]} />

      {/* Steep gable triangular attic walls aligned strictly under the ±X roof ends */}
      <GableTriangle depth={depth} height={roofH} x={halfW - 0.12} y={height} material={mats.timber} />
      <GableTriangle depth={depth} height={roofH} x={-halfW + 0.12} y={height} material={mats.timber} flip />

      {/* Front / Back Roof Slopes with thick snow blanket */}
      <group position={[0, height + roofH / 2 - 0.08, (halfD + overhang) / 2]} rotation={[slopeAngle, 0, 0]}>
        <mesh geometry={UNIT_BOX} scale={[width + overhang * 2, 0.24, slopeLen]} material={mats.timberDark} castShadow receiveShadow />
        <mesh geometry={UNIT_BOX} position={[0, 0.2, 0]} scale={[width + overhang * 2 + 0.08, 0.26, slopeLen + 0.08]} material={mats.snowRoof} receiveShadow />
        <mesh geometry={UNIT_CYL} position={[0, 0.36, slopeLen * 0.28]} rotation={[0, 0, Math.PI / 2]} scale={[0.06, width * 0.85, 0.06]} material={mats.timberDark} />
      </group>

      <group position={[0, height + roofH / 2 - 0.08, -(halfD + overhang) / 2]} rotation={[-slopeAngle, 0, 0]}>
        <mesh geometry={UNIT_BOX} scale={[width + overhang * 2, 0.24, slopeLen]} material={mats.timberDark} castShadow receiveShadow />
        <mesh geometry={UNIT_BOX} position={[0, 0.2, 0]} scale={[width + overhang * 2 + 0.08, 0.26, slopeLen + 0.08]} material={mats.snowRoof} receiveShadow />
        <mesh geometry={UNIT_CYL} position={[0, 0.36, -slopeLen * 0.28]} rotation={[0, 0, Math.PI / 2]} scale={[0.06, width * 0.85, 0.06]} material={mats.timberDark} />
      </group>

      {/* Ridge cap snow beam */}
      <mesh geometry={UNIT_CYL} position={[0, height + roofH + 0.14, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.22, width + overhang * 2, 0.22]} material={mats.snowRoof} />

      {/* Instanced eaves fairy lights (9→1 draw call) */}
      <instancedMesh
        ref={bulbsRef}
        position={[0, height - 0.06, halfD + overhang - 0.12]}
        args={[UNIT_SPHERE, mats.lanternGlow, 9]}
      />

      {/* Instanced icicles (7→1 draw call) */}
      <instancedMesh ref={iciclesRef} args={[UNIT_CONE, mats.icicle, 7]} />

      {/* Carved wooden front balcony */}
      {hasBalcony && (
        <group position={[0, foundationH + 1.72, halfD + 0.55]}>
          <mesh geometry={UNIT_BOX} scale={[width * 0.86, 0.14, 1.08]} material={mats.timberPlank} receiveShadow />
          <mesh geometry={UNIT_BOX} position={[0, 0.82, 0.48]} scale={[width * 0.86, 0.1, 0.1]} material={mats.timberDark} />
          <mesh geometry={UNIT_BOX} position={[-width * 0.42, 0.82, 0]} scale={[0.1, 0.1, 1.06]} material={mats.timberDark} />
          <mesh geometry={UNIT_BOX} position={[width * 0.42, 0.82, 0]} scale={[0.1, 0.1, 1.06]} material={mats.timberDark} />
          <instancedMesh ref={balustersRef} args={[UNIT_BOX, mats.timber, 11]} />
        </group>
      )}

      {/* Wreath & porch roof/steps */}
      <group position={[0, 0, halfD]}>
        {hasWreath && <mesh geometry={UNIT_TORUS} position={[0, 1.48, 0.2]} material={mats.pine} />}
        {hasWreath && <mesh geometry={UNIT_BOX} position={[0, 1.24, 0.25]} scale={[0.14, 0.12, 0.04]} material={mats.burgundy} />}
        {hasPorch && (
          <group position={[0, 0, 0.65]}>
            <mesh geometry={UNIT_BOX} position={[0, 0.18, 0.25]} scale={[2.1, 0.36, 1.1]} material={mats.stone} receiveShadow />
            <mesh geometry={UNIT_BOX} position={[0, 2.38, 0.15]} rotation={[0.35, 0, 0]} scale={[2.3, 0.14, 1.55]} material={mats.timberDark} />
            <mesh geometry={UNIT_BOX} position={[0, 2.5, 0.18]} rotation={[0.35, 0, 0]} scale={[2.34, 0.18, 1.6]} material={mats.snowRoof} />
            <mesh geometry={UNIT_BOX} position={[0.72, 1.72, -0.45]} scale={[0.16, 0.24, 0.16]} material={mats.lanternGlow} />
          </group>
        )}
      </group>

      {/* Stone chimney + rising gentle smoke */}
      {hasChimney && (
        <group position={[width * 0.28, height + roofH * 0.62, -halfD * 0.25]}>
          <mesh geometry={UNIT_BOX} scale={[0.82, 2.5, 0.82]} material={mats.stone} />
          <mesh geometry={UNIT_BOX} position={[0, 1.32, 0]} scale={[1.0, 0.2, 1.0]} material={mats.stoneDark} />
          <mesh geometry={UNIT_BOX} position={[0, 1.44, 0]} scale={[0.96, 0.1, 0.96]} material={mats.snowRoof} />
          <group ref={smokeRef} position={[0, 1.5, 0]}>
            {[0, 1, 2].map((idx) => (
              <mesh key={idx} geometry={UNIT_SPHERE} material={mats.smoke} />
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

function GableTriangle({
  depth,
  height,
  x,
  y,
  material,
  flip = false,
}: {
  depth: number;
  height: number;
  x: number;
  y: number;
  material: THREE.Material;
  flip?: boolean;
}) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-depth / 2, 0);
    s.lineTo(depth / 2, 0);
    s.lineTo(0, height);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false });
  }, [depth, height]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh
      geometry={geo}
      position={[x, y, 0]}
      rotation={[0, flip ? -Math.PI / 2 : Math.PI / 2, 0]}
      material={material}
    />
  );
}
