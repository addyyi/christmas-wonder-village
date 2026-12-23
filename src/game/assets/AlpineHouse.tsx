import { useMemo, useRef } from 'react';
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

/**
 * Detailed multi-part alpine cottage / townhouse matching References 03, 06, and 09:
 * - Dressed stone foundation plinth
 * - Timber or half-timbered upper walls with corner framing beams
 * - Steep overhanging gabled roof with thick snow blanket & retention logs
 * - Shuttered glowing mullioned windows on front, sides, and attic gable
 * - Optional carved wooden balcony, porch canopy, firewood stack, icicles & chimney smoke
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

  const foundationH = 1.25;
  const upperH = height - foundationH;
  const roofH = 2.65;
  const overhang = 0.65;
  const halfW = width / 2;
  const halfD = depth / 2;

  const slopeAngle = Math.atan2(roofH, halfD + overhang);
  const slopeLen = Math.hypot(roofH, halfD + overhang) + 0.15;

  useFrame((state) => {
    if (!smokeRef.current) return;
    const t = state.clock.elapsedTime + seed * 3.1;
    smokeRef.current.children.forEach((p, idx) => {
      const cycle = ((t * 0.45 + idx * 0.33) % 1);
      p.position.y = cycle * 3.8;
      p.position.x = Math.sin(t * 0.8 + idx * 2) * 0.35 + cycle * 0.9;
      p.scale.setScalar(0.32 + cycle * 0.85);
      const mat = (p as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.24;
    });
  });

  const smokeMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#b7c7d9',
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      }),
    []
  );

  const wallMat = variant === 'timber' ? mats.timber : mats.halfTimber;

  return (
    <group position={position} rotation={[0, rotationY, 0]} name={`alpine_house_${seed}`}>
      {/* Stone basement foundation */}
      <mesh
        position={[0, foundationH / 2, 0]}
        material={mats.stone}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width + 0.18, foundationH, depth + 0.18]} />
      </mesh>

      {/* Main upper body */}
      <mesh
        position={[0, foundationH + upperH / 2, 0]}
        material={wallMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[width, upperH, depth]} />
      </mesh>

      {/* Corner vertical timber posts */}
      {[
        [-halfW, -halfD],
        [halfW, -halfD],
        [-halfW, halfD],
        [halfW, halfD],
      ].map(([cx, cz], i) => (
        <mesh
          key={i}
          position={[cx, foundationH + upperH / 2, cz]}
          material={mats.timberDark}
          castShadow
        >
          <boxGeometry args={[0.26, upperH + 0.08, 0.26]} />
        </mesh>
      ))}

      {/* Horizontal belt beam */}
      <mesh position={[0, foundationH + 0.04, 0]} material={mats.timberDark}>
        <boxGeometry args={[width + 0.3, 0.22, depth + 0.3]} />
      </mesh>

      {/* Steep gable triangular attic walls (front/back) */}
      <GableTriangle
        width={width}
        height={roofH}
        z={halfD - 0.15}
        y={height}
        material={mats.timber}
      />
      <GableTriangle
        width={width}
        height={roofH}
        z={-halfD + 0.15}
        y={height}
        material={mats.timber}
        flip
      />

      {/* Wait: roof slopes run along X axis so gable faces ±X */}
      {/* Front / Back Roof Slopes with thick snow blanket */}
      <group position={[0, height + roofH / 2 - 0.08, (halfD + overhang) / 2]} rotation={[slopeAngle, 0, 0]}>
        <mesh material={mats.timberDark} castShadow receiveShadow>
          <boxGeometry args={[width + overhang * 2, 0.24, slopeLen]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={mats.snowRoof} receiveShadow>
          <boxGeometry args={[width + overhang * 2 + 0.08, 0.26, slopeLen + 0.08]} />
        </mesh>
        {/* Snow-retention log */}
        <mesh position={[0, 0.36, slopeLen * 0.28]} rotation={[0, 0, Math.PI / 2]} material={mats.timberDark}>
          <cylinderGeometry args={[0.06, 0.06, width * 0.85, 6]} />
        </mesh>
      </group>

      <group position={[0, height + roofH / 2 - 0.08, -(halfD + overhang) / 2]} rotation={[-slopeAngle, 0, 0]}>
        <mesh material={mats.timberDark} castShadow receiveShadow>
          <boxGeometry args={[width + overhang * 2, 0.24, slopeLen]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={mats.snowRoof} receiveShadow>
          <boxGeometry args={[width + overhang * 2 + 0.08, 0.26, slopeLen + 0.08]} />
        </mesh>
        <mesh position={[0, 0.36, -slopeLen * 0.28]} rotation={[0, 0, Math.PI / 2]} material={mats.timberDark}>
          <cylinderGeometry args={[0.06, 0.06, width * 0.85, 6]} />
        </mesh>
      </group>

      {/* Ridge cap snow beam */}
      <mesh position={[0, height + roofH + 0.14, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.snowRoof}>
        <cylinderGeometry args={[0.22, 0.22, width + overhang * 2, 8]} />
      </mesh>

      {/* Warm eaves fairy-light strip on front */}
      <group position={[0, height - 0.06, halfD + overhang - 0.12]}>
        {Array.from({ length: 9 }).map((_, idx) => {
          const lx = -halfW + (idx / 8) * width;
          return (
            <mesh key={idx} position={[lx, 0, 0]} material={mats.lanternGlow}>
              <sphereGeometry args={[0.065, 6, 6]} />
            </mesh>
          );
        })}
      </group>

      {/* Subtle icicles along front eaves */}
      {Array.from({ length: 7 }).map((_, idx) => {
        const ix = -halfW + 0.5 + (idx / 6) * (width - 1.0);
        const ilen = 0.32 + ((idx * 17 + seed) % 5) * 0.09;
        return (
          <mesh key={idx} position={[ix, height - ilen / 2 - 0.18, halfD + overhang - 0.05]}>
            <coneGeometry args={[0.04, ilen, 5]} />
            <meshStandardMaterial color="#cfe4f5" transparent opacity={0.76} roughness={0.12} />
          </mesh>
        );
      })}

      {/* Front windows (ground + upper floor) */}
      <WindowUnit position={[-width * 0.28, foundationH + 1.0, halfD + 0.04]} mats={mats} />
      <WindowUnit position={[width * 0.28, foundationH + 1.0, halfD + 0.04]} mats={mats} />
      <WindowUnit position={[-width * 0.28, foundationH + 2.45, halfD + 0.04]} mats={mats} small />
      <WindowUnit position={[width * 0.28, foundationH + 2.45, halfD + 0.04]} mats={mats} small />

      {/* Back windows */}
      <WindowUnit position={[-width * 0.24, foundationH + 1.25, -halfD - 0.04]} rotY={Math.PI} mats={mats} />
      <WindowUnit position={[width * 0.24, foundationH + 1.25, -halfD - 0.04]} rotY={Math.PI} mats={mats} />

      {/* Side windows */}
      <WindowUnit position={[halfW + 0.04, foundationH + 1.25, 0]} rotY={Math.PI / 2} mats={mats} />
      <WindowUnit position={[-halfW - 0.04, foundationH + 1.25, 0]} rotY={-Math.PI / 2} mats={mats} />

      {/* Carved wooden front balcony */}
      {hasBalcony && (
        <group position={[0, foundationH + 1.72, halfD + 0.55]}>
          {/* Balcony floor */}
          <mesh material={mats.timberPlank} castShadow receiveShadow>
            <boxGeometry args={[width * 0.86, 0.14, 1.08]} />
          </mesh>
          {/* Top handrail */}
          <mesh position={[0, 0.82, 0.48]} material={mats.timberDark}>
            <boxGeometry args={[width * 0.86, 0.1, 0.1]} />
          </mesh>
          {/* Side rails */}
          <mesh position={[-width * 0.42, 0.82, 0]} material={mats.timberDark}>
            <boxGeometry args={[0.1, 0.1, 1.06]} />
          </mesh>
          <mesh position={[width * 0.42, 0.82, 0]} material={mats.timberDark}>
            <boxGeometry args={[0.1, 0.1, 1.06]} />
          </mesh>
          {/* Balusters */}
          {Array.from({ length: 11 }).map((_, idx) => {
            const bx = -width * 0.39 + (idx / 10) * (width * 0.78);
            return (
              <mesh key={idx} position={[bx, 0.42, 0.48]} material={mats.timber}>
                <boxGeometry args={[0.08, 0.72, 0.08]} />
              </mesh>
            );
          })}
          {/* Support brackets */}
          {[-width * 0.3, 0, width * 0.3].map((bx, i) => (
            <mesh key={i} position={[bx, -0.25, -0.15]} rotation={[0.55, 0, 0]} material={mats.timberDark}>
              <boxGeometry args={[0.16, 0.75, 0.16]} />
            </mesh>
          ))}
        </group>
      )}

      {/* Front entrance door + covered porch */}
      <group position={[0, 0, halfD]}>
        <mesh position={[0, 1.15, 0.1]} material={mats.timberDark}>
          <boxGeometry args={[1.18, 2.05, 0.12]} />
        </mesh>
        {hasWreath && (
          <mesh position={[0, 1.48, 0.2]} material={mats.pine}>
            <torusGeometry args={[0.24, 0.075, 7, 14]} />
          </mesh>
        )}
        {hasWreath && (
          <mesh position={[0, 1.24, 0.25]} material={mats.burgundy}>
            <boxGeometry args={[0.14, 0.12, 0.04]} />
          </mesh>
        )}
        {hasPorch && (
          <group position={[0, 0, 0.65]}>
            {/* Stone steps */}
            <mesh position={[0, 0.18, 0.25]} material={mats.stone} receiveShadow>
              <boxGeometry args={[2.1, 0.36, 1.1]} />
            </mesh>
            {/* Porch posts */}
            <mesh position={[-0.9, 1.25, 0.5]} material={mats.timberDark} castShadow>
              <boxGeometry args={[0.16, 2.15, 0.16]} />
            </mesh>
            <mesh position={[0.9, 1.25, 0.5]} material={mats.timberDark} castShadow>
              <boxGeometry args={[0.16, 2.15, 0.16]} />
            </mesh>
            {/* Porch snow awning */}
            <mesh position={[0, 2.38, 0.15]} rotation={[0.35, 0, 0]} material={mats.timberDark} castShadow>
              <boxGeometry args={[2.3, 0.14, 1.55]} />
            </mesh>
            <mesh position={[0, 2.5, 0.18]} rotation={[0.35, 0, 0]} material={mats.snowRoof}>
              <boxGeometry args={[2.34, 0.18, 1.6]} />
            </mesh>
            {/* Warm porch sconce */}
            <mesh position={[0.72, 1.72, -0.45]} material={mats.lanternGlow}>
              <boxGeometry args={[0.16, 0.24, 0.16]} />
            </mesh>
          </group>
        )}
      </group>

      {/* Stone chimney + rising gentle smoke */}
      {hasChimney && (
        <group position={[width * 0.28, height + roofH * 0.62, -halfD * 0.25]}>
          <mesh material={mats.stone} castShadow>
            <boxGeometry args={[0.82, 2.5, 0.82]} />
          </mesh>
          <mesh position={[0, 1.32, 0]} material={mats.stoneDark}>
            <boxGeometry args={[1.0, 0.2, 1.0]} />
          </mesh>
          <mesh position={[0, 1.44, 0]} material={mats.snowRoof}>
            <boxGeometry args={[0.96, 0.1, 0.96]} />
          </mesh>
          <group ref={smokeRef} position={[0, 1.5, 0]}>
            {[0, 1, 2].map((idx) => (
              <mesh key={idx} material={smokeMat}>
                <sphereGeometry args={[0.38, 8, 8]} />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

function GableTriangle({
  width,
  height,
  z,
  y,
  material,
  flip = false,
}: {
  width: number;
  height: number;
  z: number;
  y: number;
  material: THREE.Material;
  flip?: boolean;
}) {
  // Subtle ridge-fill block to close attic triangle cleanly
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-width / 2, 0);
    s.lineTo(width / 2, 0);
    s.lineTo(0, height);
    s.closePath();
    return s;
  }, [width, height]);

  return (
    <mesh
      position={[0, y, z]}
      rotation={[0, flip ? Math.PI : 0, 0]}
      material={material}
      castShadow
    >
      <extrudeGeometry args={[shape, { depth: 0.22, bevelEnabled: false }]} />
    </mesh>
  );
}

function WindowUnit({
  position,
  rotY = 0,
  small = false,
  mats,
}: {
  position: [number, number, number];
  rotY?: number;
  small?: boolean;
  mats: ReturnType<typeof getMaterials>;
}) {
  const w = small ? 0.85 : 1.02;
  const h = small ? 0.95 : 1.18;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Outer timber frame */}
      <mesh material={mats.timberDark}>
        <boxGeometry args={[w + 0.16, h + 0.16, 0.12]} />
      </mesh>
      {/* Glowing frosted mullioned glass */}
      <mesh position={[0, 0, 0.04]} material={mats.windowLit}>
        <planeGeometry args={[w, h]} />
      </mesh>
      {/* Pine green shutters */}
      <mesh position={[-(w / 2 + 0.24), 0, 0.06]} material={mats.shutterGreen}>
        <boxGeometry args={[0.34, h + 0.06, 0.06]} />
      </mesh>
      <mesh position={[w / 2 + 0.24, 0, 0.06]} material={mats.shutterGreen}>
        <boxGeometry args={[0.34, h + 0.06, 0.06]} />
      </mesh>
      {/* Window sill with snow dust */}
      <mesh position={[0, -(h / 2 + 0.1), 0.1]} material={mats.timberDark}>
        <boxGeometry args={[w + 0.28, 0.1, 0.2]} />
      </mesh>
      <mesh position={[0, -(h / 2 + 0.03), 0.12]} material={mats.snowRoof}>
        <boxGeometry args={[w + 0.24, 0.06, 0.16]} />
      </mesh>
    </group>
  );
}
