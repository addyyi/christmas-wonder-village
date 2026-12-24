import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials } from '../textures';
import { useGameStore } from '../store';
import { getTerrainHeight } from '../worldData';
import { Campfire, FenceSegment, StreetLantern } from '../assets/Props';
import { ChristmasElfNPC } from '../assets/Characters';

/**
 * Location 2: Santa's Workshop (References 04 & 05)
 * Exterior: Stone ground floor, timber upper floor, gabled dormers, thick snow roof,
 * rotating wooden waterwheel over the west creek, covered porch & steps.
 * Walkable Interior: Opening double oak doors, timber trusses, roaring stone fireplace,
 * wooden toy workbenches, stocked shelves, hanging cage lanterns, gift crates.
 */
export function SantasWorkshop() {
  const mats = useMemo(() => getMaterials(), []);
  const doorOpen = useGameStore((s) => s.workshopDoorOpen);
  const wheelRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  const baseY = getTerrainHeight(-35, -22);

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x += delta * 0.45;
    }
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
    <group position={[-35, baseY, -22]} name="location_santas_workshop">
      {/* Ground floor stone deck */}
      <mesh position={[0, 0.08, 0]} material={mats.timberPlank} receiveShadow>
        <boxGeometry args={[11.2, 0.16, 9.2]} />
      </mesh>

      {/* Hollow walkable perimeter walls (11 wide x 9 deep, doorway centered on +Z) */}
      {/* Back wall */}
      <mesh position={[0, 2.75, -4.45]} material={mats.stone} castShadow receiveShadow>
        <boxGeometry args={[11.2, 5.5, 0.42]} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-5.45, 2.75, 0]} material={mats.stone} castShadow receiveShadow>
        <boxGeometry args={[0.42, 5.5, 9.2]} />
      </mesh>
      {/* Right wall (toward creek & waterwheel) */}
      <mesh position={[5.45, 2.75, 0]} material={mats.stone} castShadow receiveShadow>
        <boxGeometry args={[0.42, 5.5, 9.2]} />
      </mesh>
      {/* Front left wall */}
      <mesh position={[-3.65, 2.75, 4.45]} material={mats.stone} castShadow receiveShadow>
        <boxGeometry args={[3.9, 5.5, 0.42]} />
      </mesh>
      {/* Front right wall */}
      <mesh position={[3.65, 2.75, 4.45]} material={mats.stone} castShadow receiveShadow>
        <boxGeometry args={[3.9, 5.5, 0.42]} />
      </mesh>
      {/* Upper transom above doorway */}
      <mesh position={[0, 4.45, 4.45]} material={mats.timber} castShadow>
        <boxGeometry args={[3.4, 2.1, 0.42]} />
      </mesh>
      {/* Upper timber wrap fascia */}
      <mesh position={[0, 5.55, 0]} material={mats.timberDark}>
        <boxGeometry args={[11.6, 0.35, 9.6]} />
      </mesh>

      {/* Festive garland above front doorway */}
      <mesh position={[0, 3.65, 4.76]} rotation={[0, 0, Math.PI / 2]} material={mats.pine}>
        <cylinderGeometry args={[0.14, 0.14, 4.2, 7]} />
      </mesh>
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 3.55, 4.86]} material={mats.lanternGlow}>
          <sphereGeometry args={[0.075, 6, 6]} />
        </mesh>
      ))}

      {/* Double Arched Opening Oak Doors */}
      <group ref={leftDoorRef} position={[-1.65, 0.16, 4.45]}>
        <mesh position={[0.8, 1.6, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[1.56, 3.2, 0.14]} />
        </mesh>
        <mesh position={[1.3, 1.55, 0.1]} material={mats.brass}>
          <sphereGeometry args={[0.09, 8, 8]} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[1.65, 0.16, 4.45]}>
        <mesh position={[-0.8, 1.6, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[1.56, 3.2, 0.14]} />
        </mesh>
        <mesh position={[-1.3, 1.55, 0.1]} material={mats.brass}>
          <sphereGeometry args={[0.09, 8, 8]} />
        </mesh>
      </group>

      {/* Exterior glowing windows */}
      {[-3.6, 3.6].map((wx, i) => (
        <mesh key={i} position={[wx, 2.5, 4.7]} material={mats.windowWarmBright}>
          <planeGeometry args={[1.45, 1.4]} />
        </mesh>
      ))}
      <mesh position={[0, 4.55, 4.7]} material={mats.windowWarmBright}>
        <planeGeometry args={[2.1, 1.1]} />
      </mesh>

      {/* Steep snow-laden gabled roof */}
      <group position={[0, 7.25, 2.8]} rotation={[0.54, 0, 0]}>
        <mesh material={mats.timberDark} castShadow receiveShadow>
          <boxGeometry args={[12.8, 0.3, 6.9]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} material={mats.snowRoof}>
          <boxGeometry args={[12.9, 0.32, 7.0]} />
        </mesh>
      </group>
      <group position={[0, 7.25, -2.8]} rotation={[-0.54, 0, 0]}>
        <mesh material={mats.timberDark} castShadow receiveShadow>
          <boxGeometry args={[12.8, 0.3, 6.9]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} material={mats.snowRoof}>
          <boxGeometry args={[12.9, 0.32, 7.0]} />
        </mesh>
      </group>
      {/* Stone Chimney */}
      <mesh position={[-4.2, 8.2, -2.5]} material={mats.stone} castShadow>
        <boxGeometry args={[1.35, 3.6, 1.35]} />
      </mesh>

      {/* Rotating wooden waterwheel on the east/creek side (Ref 04) */}
      <group position={[6.15, 1.4, -0.5]} ref={wheelRef} name="workshop_waterwheel">
        <mesh rotation={[0, 0, Math.PI / 2]} material={mats.timberDark} castShadow>
          <torusGeometry args={[2.35, 0.16, 8, 18]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={mats.iron}>
          <cylinderGeometry args={[0.25, 0.25, 0.9, 8]} />
        </mesh>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <group key={i} rotation={[a, 0, 0]}>
              <mesh position={[0, 0, 0]} rotation={[0, 0, 0]} material={mats.timber}>
                <boxGeometry args={[0.14, 4.7, 0.14]} />
              </mesh>
              <mesh position={[0, 2.38, 0]} material={mats.timberPlank}>
                <boxGeometry args={[0.75, 0.28, 0.12]} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Front porch steps & lanterns */}
      <mesh position={[0, 0.18, 5.45]} material={mats.stone} receiveShadow>
        <boxGeometry args={[4.4, 0.36, 1.8]} />
      </mesh>
      <StreetLantern position={[-3.2, 0, 6.2]} height={3.2} />
      <StreetLantern position={[3.2, 0, 6.2]} height={3.2} />

      {/* Stacked firewood on porch */}
      <mesh position={[3.9, 0.45, 5.1]} material={mats.timber} castShadow>
        <boxGeometry args={[1.6, 0.9, 0.7]} />
      </mesh>

      {/* --- WALKABLE INTERIOR PROPS (Reference 05) --- */}
      {/* Warm hanging interior light */}
      {doorOpen && (
        <pointLight position={[0, 4.2, 0]} color="#ffb95c" intensity={22} distance={14} decay={1.6} />
      )}

      {/* Stone hearth fireplace along back-left wall */}
      <group position={[-3.8, 0.16, -3.55]}>
        <mesh position={[0, 2.1, 0]} material={mats.stone} castShadow>
          <boxGeometry args={[2.5, 4.2, 1.25]} />
        </mesh>
        <mesh position={[0, 1.65, 0.58]} material={mats.timberDark}>
          <boxGeometry args={[2.8, 0.22, 0.45]} />
        </mesh>
        <Campfire position={[0, 0.05, 0.45]} withLight={false} scale={0.9} />
      </group>

      {/* Central wooden toy workbenches */}
      {[
        [1.2, 0, -0.4],
        [-0.2, 0, -1.8],
      ].map(([bx, _, bz], i) => (
        <group key={i} position={[bx, 0.16, bz]}>
          <mesh position={[0, 0.88, 0]} material={mats.timberPlank} castShadow>
            <boxGeometry args={[2.4, 0.12, 1.1]} />
          </mesh>
          {[
            [-1.05, -0.42],
            [1.05, -0.42],
            [-1.05, 0.42],
            [1.05, 0.42],
          ].map(([lx, lz], j) => (
            <mesh key={j} position={[lx, 0.44, lz]} material={mats.timberDark}>
              <boxGeometry args={[0.14, 0.88, 0.14]} />
            </mesh>
          ))}
          {/* Miniature wrapped toys & blocks */}
          <mesh position={[-0.6, 1.08, 0]} material={mats.burgundy}>
            <boxGeometry args={[0.32, 0.28, 0.32]} />
          </mesh>
          <mesh position={[0.1, 1.05, 0.12]} material={mats.shutterGreen}>
            <boxGeometry args={[0.42, 0.22, 0.26]} />
          </mesh>
          <mesh position={[0.72, 1.06, -0.1]} material={mats.brass}>
            <cylinderGeometry args={[0.12, 0.12, 0.26, 8]} />
          </mesh>
        </group>
      ))}

      {/* Stocked wooden shelves along back-right wall */}
      <group position={[2.8, 0.16, -3.75]}>
        <mesh position={[0, 1.7, 0]} material={mats.timberDark}>
          <boxGeometry args={[3.6, 3.4, 0.65]} />
        </mesh>
        {[0.8, 1.55, 2.3].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0.18]}>
            <mesh position={[-1.0, 0.14, 0]} material={mats.burgundy}>
              <boxGeometry args={[0.42, 0.28, 0.34]} />
            </mesh>
            <mesh position={[0, 0.14, 0]} material={mats.brass}>
              <boxGeometry args={[0.36, 0.28, 0.3]} />
            </mesh>
            <mesh position={[1.0, 0.14, 0]} material={mats.shutterGreen}>
              <boxGeometry args={[0.46, 0.28, 0.34]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Animated Workshop Elves */}
      <ChristmasElfNPC position={[1.2, 0.16, 0.55]} rotationY={Math.PI} activity="work" variant="green" phase={0} />
      <ChristmasElfNPC position={[2.2, 0.16, -2.6]} rotationY={-0.35} activity="pack" variant="red" phase={1.8} />
      <ChristmasElfNPC position={[2.4, 0, 5.9]} rotationY={0.25} activity="wave" variant="green" phase={0.7} />

      {/* Split-rail creek fence */}
      <FenceSegment start={[7.8, 0, -4.5]} end={[7.8, 0, 4.5]} />
    </group>
  );
}
