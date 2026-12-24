import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';
import { getTerrainHeight } from '../worldData';
import { ChristmasElfNPC, MrsClausNPC } from '../assets/Characters';
import { Campfire, StreetLantern } from '../assets/Props';

/**
 * Walkable Christmas History Museum (Heritage Hall) at (17.5, -24.5)
 * - Hollow classical gallery with swinging brass-trimmed oak double doors
 * - Burgundy carpet runner, warm chandelier glow, central Star Display Pedestal
 * - 3 interactive historical exhibit lecterns displayed prominently along the front portico
 *   AND decorative framed archival display cases lining the interior back wall
 */
export function HistoryMuseum() {
  const mats = useMemo(() => getMaterials(), []);
  const doorOpen = useGameStore((s) => s.museumDoorOpen);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const baseY = getTerrainHeight(17.5, -24.5);

  useFrame((_, delta) => {
    const targetL = doorOpen ? -Math.PI * 0.56 : 0;
    const targetR = doorOpen ? Math.PI * 0.56 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y += (targetL - leftDoorRef.current.rotation.y) * Math.min(1, delta * 6);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y += (targetR - rightDoorRef.current.rotation.y) * Math.min(1, delta * 6);
    }
  });

  const outdoorExhibits = [
    { x: -2.8, z: 4.6, color: '#6fb3d2' },
    { x: 2.8, z: 4.6, color: '#6fc298' },
  ];

  return (
    <group position={[17.5, baseY, -24.5]} name="location_history_museum">
      {/* Dressed stone museum podium & warm plank gallery floor */}
      <mesh position={[0, 0.08, 0]} material={mats.timberPlank} receiveShadow>
        <boxGeometry args={[9.2, 0.16, 7.4]} />
      </mesh>
      {/* Burgundy velvet aisle carpet */}
      <mesh position={[0, 0.17, 0.4]} material={mats.burgundy} receiveShadow>
        <boxGeometry args={[1.9, 0.02, 5.2]} />
      </mesh>

      {/* Hollow perimeter gallery walls */}
      <mesh position={[0, 2.5, -3.1]} material={mats.plaster} castShadow receiveShadow>
        <boxGeometry args={[8.6, 5.0, 0.36]} />
      </mesh>
      <mesh position={[-4.2, 2.5, 0]} material={mats.plaster} castShadow receiveShadow>
        <boxGeometry args={[0.36, 5.0, 6.4]} />
      </mesh>
      <mesh position={[4.2, 2.5, 0]} material={mats.plaster} castShadow receiveShadow>
        <boxGeometry args={[0.36, 5.0, 6.4]} />
      </mesh>
      {/* Front wall left & right of open doorway (doorway width 2.2) */}
      <mesh position={[-2.75, 2.5, 3.1]} material={mats.plaster} castShadow receiveShadow>
        <boxGeometry args={[3.2, 5.0, 0.36]} />
      </mesh>
      <mesh position={[2.75, 2.5, 3.1]} material={mats.plaster} castShadow receiveShadow>
        <boxGeometry args={[3.2, 5.0, 0.36]} />
      </mesh>
      {/* Transom above doorway */}
      <mesh position={[0, 4.1, 3.1]} material={mats.plaster} castShadow>
        <boxGeometry args={[2.5, 1.8, 0.36]} />
      </mesh>

      {/* Stone corner pilasters & front portico columns */}
      {[
        [-4.2, -3.0],
        [4.2, -3.0],
        [-4.2, 3.0],
        [4.2, 3.0],
      ].map(([cx, cz], i) => (
        <mesh key={i} position={[cx, 2.5, cz]} material={mats.stoneDark} castShadow>
          <boxGeometry args={[0.55, 5.0, 0.55]} />
        </mesh>
      ))}
      {[-3.0, -1.35, 1.35, 3.0].map((cx, i) => (
        <mesh key={i} position={[cx, 2.35, 3.65]} material={mats.stone}>
          <cylinderGeometry args={[0.2, 0.24, 4.4, 10]} />
        </mesh>
      ))}

      {/* Swinging Double Oak Doors */}
      <group ref={leftDoorRef} position={[-1.12, 0.16, 3.1]}>
        <mesh position={[0.54, 1.5, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[1.08, 3.0, 0.12]} />
        </mesh>
        <mesh position={[0.92, 1.45, 0.08]} material={mats.brass}>
          <sphereGeometry args={[0.07, 7, 7]} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[1.12, 0.16, 3.1]}>
        <mesh position={[-0.54, 1.5, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[1.08, 3.0, 0.12]} />
        </mesh>
        <mesh position={[-0.92, 1.45, 0.08]} material={mats.brass}>
          <sphereGeometry args={[0.07, 7, 7]} />
        </mesh>
      </group>

      {/* Architrave, brass trim, snow roof & dome finial */}
      <mesh position={[0, 4.85, 0.4]} material={mats.stoneDark} castShadow>
        <boxGeometry args={[9.2, 0.48, 7.4]} />
      </mesh>
      <mesh position={[0, 5.12, 3.9]} material={mats.brass}>
        <boxGeometry args={[8.8, 0.14, 0.16]} />
      </mesh>
      <mesh position={[0, 6.05, 1.75]} rotation={[0.42, 0, 0]} material={mats.timberDark} castShadow>
        <boxGeometry args={[9.5, 0.26, 4.4]} />
      </mesh>
      <mesh position={[0, 6.28, 1.8]} rotation={[0.42, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[9.6, 0.26, 4.45]} />
      </mesh>
      <mesh position={[0, 6.05, -1.75]} rotation={[-0.42, 0, 0]} material={mats.timberDark} castShadow>
        <boxGeometry args={[9.5, 0.26, 4.4]} />
      </mesh>
      <mesh position={[0, 6.28, -1.8]} rotation={[-0.42, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[9.6, 0.26, 4.45]} />
      </mesh>
      <mesh position={[0, 7.55, 0]} material={mats.brass}>
        <octahedronGeometry args={[0.52, 0]} />
      </mesh>

      {/* Exterior glowing gallery windows */}
      {[-2.8, 2.8].map((wx, i) => (
        <mesh key={i} position={[wx, 2.5, 3.3]} material={mats.windowLit}>
          <planeGeometry args={[1.35, 1.8]} />
        </mesh>
      ))}
      <mesh position={[0, 2.5, -3.3]} rotation={[0, Math.PI, 0]} material={mats.windowLit}>
        <planeGeometry args={[3.4, 1.8]} />
      </mesh>

      {/* === WALKABLE INTERIOR EXHIBITS === */}
      {doorOpen && (
        <pointLight position={[0, 3.9, 0]} color="#ffe0a3" intensity={18} distance={13} decay={1.6} />
      )}

      {/* Central gilded Star of Bethlehem / Timeline Pedestal */}
      <group position={[0, 0.16, -0.4]}>
        <mesh position={[0, 0.55, 0]} material={mats.stoneDark}>
          <cylinderGeometry args={[0.55, 0.68, 1.1, 10]} />
        </mesh>
        <mesh position={[0, 1.48, 0]} material={mats.brass}>
          <octahedronGeometry args={[0.38, 0]} />
        </mesh>
      </group>

      {/* Wall archival glass display panels inside gallery */}
      {[-2.4, 0, 2.4].map((gx, i) => (
        <group key={i} position={[gx, 1.9, -2.88]}>
          <mesh material={mats.brass}>
            <boxGeometry args={[1.65, 1.45, 0.08]} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.42, 1.2]} />
            <meshStandardMaterial
              color={i === 0 ? '#6fb3d2' : i === 1 ? '#d9b56c' : '#6fc298'}
              emissive={i === 0 ? '#6fb3d2' : i === 1 ? '#d9b56c' : '#6fc298'}
              emissiveIntensity={0.35}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Saint Nicholas Exhibit Lectern inside the gallery (clear walkway from front doors!) */}
      <group position={[0, 0.16, 0.95]}>
        <mesh position={[0, 0.6, 0]} material={mats.stoneDark} castShadow>
          <boxGeometry args={[0.52, 1.2, 0.42]} />
        </mesh>
        <group position={[0, 1.44, 0.08]} rotation={[-0.55, 0, 0]}>
          <mesh material={mats.brass}>
            <boxGeometry args={[0.92, 0.64, 0.08]} />
          </mesh>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[0.78, 0.5]} />
            <meshStandardMaterial color="#d9b56c" emissive="#d9b56c" emissiveIntensity={0.45} roughness={0.32} />
          </mesh>
        </group>
      </group>

      {/* 2 Flanking History Exhibit Lecterns outside front portico (clear center doorway!) */}
      {outdoorExhibits.map((ex, i) => (
        <group key={i} position={[ex.x, 0.1, ex.z]}>
          <mesh position={[0, 0.6, 0]} material={mats.stoneDark} castShadow>
            <boxGeometry args={[0.52, 1.2, 0.42]} />
          </mesh>
          <group position={[0, 1.44, 0.08]} rotation={[-0.55, 0, 0]}>
            <mesh material={mats.brass}>
              <boxGeometry args={[0.92, 0.64, 0.08]} />
            </mesh>
            <mesh position={[0, 0, 0.048]}>
              <planeGeometry args={[0.78, 0.5]} />
              <meshStandardMaterial
                color={ex.color}
                emissive={ex.color}
                emissiveIntensity={0.42}
                roughness={0.32}
              />
            </mesh>
          </group>
        </group>
      ))}

      <StreetLantern position={[-4.9, 0, 4.4]} height={3.5} />
      <StreetLantern position={[4.9, 0, 4.4]} height={3.5} />
    </group>
  );
}

/**
 * Walkable Santa's Residence (Cozy Alpine House) at (35, -2) facing west (-X)
 * - Hollow timber residence with swinging red double front doors
 * - Living room with roaring hearth fireplace, burgundy rug, miniature Christmas tree,
 *   Santa's writing desk piled with Letters to Santa, & cozy dining nook
 * - Red Mailbox for Letters to Santa + Mrs. Claus welcoming outside
 */
export function SantasHouse() {
  const mats = useMemo(() => getMaterials(), []);
  const doorOpen = useGameStore((s) => s.houseDoorOpen);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const baseY = getTerrainHeight(35, -2);

  useFrame((_, delta) => {
    const targetL = doorOpen ? -Math.PI * 0.56 : 0;
    const targetR = doorOpen ? Math.PI * 0.56 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y += (targetL - leftDoorRef.current.rotation.y) * Math.min(1, delta * 6);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y += (targetR - rightDoorRef.current.rotation.y) * Math.min(1, delta * 6);
    }
  });

  return (
    <group position={[35, baseY, -2]} rotation={[0, -Math.PI / 2, 0]} name="location_santas_house">
      {/* Floor deck & burgundy living room rug */}
      <mesh position={[0, 0.08, 0]} material={mats.timberPlank} receiveShadow>
        <boxGeometry args={[7.8, 0.16, 6.8]} />
      </mesh>
      <mesh position={[0, 0.17, -0.3]} material={mats.burgundy} receiveShadow>
        <boxGeometry args={[4.0, 0.02, 2.8]} />
      </mesh>

      {/* Hollow perimeter log walls */}
      <mesh position={[0, 2.35, -3.15]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[7.4, 4.7, 0.36]} />
      </mesh>
      <mesh position={[-3.6, 2.35, 0]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[0.36, 4.7, 6.6]} />
      </mesh>
      <mesh position={[3.6, 2.35, 0]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[0.36, 4.7, 6.6]} />
      </mesh>
      {/* Front walls flanking 2.1m doorway */}
      <mesh position={[-2.4, 2.35, 3.15]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[2.7, 4.7, 0.36]} />
      </mesh>
      <mesh position={[2.4, 2.35, 3.15]} material={mats.timber} castShadow receiveShadow>
        <boxGeometry args={[2.7, 4.7, 0.36]} />
      </mesh>
      <mesh position={[0, 3.7, 3.15]} material={mats.timber} castShadow>
        <boxGeometry args={[2.3, 2.0, 0.36]} />
      </mesh>

      {/* Swinging Festive Red Double Doors */}
      <group ref={leftDoorRef} position={[-1.02, 0.16, 3.15]}>
        <mesh position={[0.49, 1.32, 0]} material={mats.santaRed} castShadow>
          <boxGeometry args={[0.98, 2.64, 0.12]} />
        </mesh>
        <mesh position={[0.84, 1.25, 0.08]} material={mats.brass}>
          <sphereGeometry args={[0.07, 7, 7]} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[1.02, 0.16, 3.15]}>
        <mesh position={[-0.49, 1.32, 0]} material={mats.santaRed} castShadow>
          <boxGeometry args={[0.98, 2.64, 0.12]} />
        </mesh>
        <mesh position={[-0.84, 1.25, 0.08]} material={mats.brass}>
          <sphereGeometry args={[0.07, 7, 7]} />
        </mesh>
      </group>

      {/* Steep gabled roof with snow */}
      <mesh position={[0, 5.85, 2.0]} rotation={[0.52, 0, 0]} material={mats.santaRed} castShadow>
        <boxGeometry args={[8.5, 0.24, 4.8]} />
      </mesh>
      <mesh position={[0, 6.08, 2.05]} rotation={[0.52, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[8.6, 0.26, 4.9]} />
      </mesh>
      <mesh position={[0, 5.85, -2.0]} rotation={[-0.52, 0, 0]} material={mats.santaRed} castShadow>
        <boxGeometry args={[8.5, 0.24, 4.8]} />
      </mesh>
      <mesh position={[0, 6.08, -2.05]} rotation={[-0.52, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[8.6, 0.26, 4.9]} />
      </mesh>
      {/* Stone hearth chimney */}
      <mesh position={[2.2, 6.8, -1.2]} material={mats.stone} castShadow>
        <boxGeometry args={[1.15, 3.2, 1.15]} />
      </mesh>

      {/* Warm bay windows */}
      {[-2.35, 2.35].map((wx, i) => (
        <mesh key={i} position={[wx, 2.35, 3.36]} material={mats.windowWarmBright}>
          <planeGeometry args={[1.45, 1.4]} />
        </mesh>
      ))}
      {/* Covered porch & steps (headroom lifted cleanly above Mrs. Claus) */}
      <mesh position={[0, 0.24, 4.05]} material={mats.timberPlank} receiveShadow>
        <boxGeometry args={[4.4, 0.48, 2.1]} />
      </mesh>
      <mesh position={[0, 3.45, 4.0]} rotation={[0.3, 0, 0]} material={mats.snowRoof}>
        <boxGeometry args={[4.6, 0.22, 2.2]} />
      </mesh>
      <StreetLantern position={[-2.6, 0, 4.6]} height={3.2} />
      <StreetLantern position={[2.6, 0, 4.6]} height={3.2} />

      {/* Festive Red Mailbox for Letters to Santa */}
      <group position={[-1.9, 0, 5.2]} name="santa_mailbox">
        <mesh position={[0, 0.55, 0]} material={mats.timberDark}>
          <cylinderGeometry args={[0.07, 0.08, 1.1, 7]} />
        </mesh>
        <mesh position={[0, 1.18, 0]} material={mats.santaRed} castShadow>
          <boxGeometry args={[0.42, 0.34, 0.58]} />
        </mesh>
        <mesh position={[0, 1.38, 0]} material={mats.snowRoof}>
          <boxGeometry args={[0.44, 0.08, 0.6]} />
        </mesh>
      </group>

      {/* === WALKABLE INTERIOR FURNISHINGS === */}
      {doorOpen && (
        <pointLight position={[0, 3.5, 0]} color="#ffc06a" intensity={18} distance={11} decay={1.6} />
      )}

      {/* Roaring Stone Hearth Fireplace along back wall */}
      <group position={[0, 0.16, -2.55]}>
        <mesh position={[0, 1.6, 0]} material={mats.stone}>
          <boxGeometry args={[2.2, 3.2, 0.95]} />
        </mesh>
        <mesh position={[0, 1.35, 0.48]} material={mats.timberDark}>
          <boxGeometry args={[2.5, 0.18, 0.38]} />
        </mesh>
        <Campfire position={[0, 0.05, 0.42]} withLight={false} scale={0.78} />
      </group>

      {/* Indoor miniature Christmas tree */}
      <group position={[-2.4, 0.16, -1.9]}>
        <mesh position={[0, 0.85, 0]} material={mats.pine}>
          <coneGeometry args={[0.85, 1.5, 9]} />
        </mesh>
        <mesh position={[0, 1.65, 0]} material={mats.pineDark}>
          <coneGeometry args={[0.62, 1.2, 9]} />
        </mesh>
        <mesh position={[0, 2.38, 0]} material={mats.brass}>
          <octahedronGeometry args={[0.18, 0]} />
        </mesh>
      </group>

      {/* Santa's Office Desk piled with parchment Letters */}
      <group position={[2.2, 0.16, -1.4]}>
        <mesh position={[0, 0.72, 0]} material={mats.timberDark}>
          <boxGeometry args={[1.6, 0.1, 0.9]} />
        </mesh>
        {[-0.68, 0.68].map((lx, i) => (
          <mesh key={i} position={[lx, 0.36, 0]} material={mats.timber}>
            <boxGeometry args={[0.14, 0.72, 0.78]} />
          </mesh>
        ))}
        {/* Stacks of Letters to Santa */}
        <mesh position={[-0.35, 0.82, 0.05]} rotation={[0, 0.25, 0]} material={mats.parchment}>
          <boxGeometry args={[0.38, 0.1, 0.28]} />
        </mesh>
        <mesh position={[0.32, 0.8, -0.08]} rotation={[0, -0.18, 0]} material={mats.parchment}>
          <boxGeometry args={[0.32, 0.07, 0.24]} />
        </mesh>
      </group>

      {/* Mrs. Claus welcoming outside Santa's Residence */}
      <MrsClausNPC position={[1.4, 0.48, 4.35]} rotationY={0} />
      <ChristmasElfNPC position={[-2.8, 0, 3.6]} rotationY={0.4} activity="wave" variant="green" phase={2.1} />
    </group>
  );
}
