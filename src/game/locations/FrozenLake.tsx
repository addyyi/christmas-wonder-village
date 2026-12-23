import { useMemo } from 'react';
import { getMaterials } from '../textures';
import { AlpineHouse } from '../assets/AlpineHouse';
import { Campfire, FenceSegment, ParkBench, SnowBoulder, StreetLantern } from '../assets/Props';
import { getTerrainHeight } from '../worldData';

/**
 * Location 4: Frozen Lake (Reference 07)
 * Organic cracked ice basin framed by snow-capped boulders, arched timber bridge,
 * lakeside boathouse cabin, crackling shore campfire, wooden pier with warm lantern,
 * split-rail fences, and scenic benches.
 */
export function FrozenLake() {
  const mats = useMemo(() => getMaterials(), []);

  return (
    <group name="location_frozen_lake">
      {/* Lakeside timber boathouse on the west shore */}
      <AlpineHouse
        position={[-41.5, getTerrainHeight(-41.5, 20.5) + 0.1, 20.5]}
        rotationY={Math.PI * 0.38}
        width={6.2}
        depth={4.8}
        height={3.9}
        variant="timber"
        hasBalcony={false}
        seed={21}
      />

      {/* Timber dock / pier projecting out over the Frozen Lake (Present #3 waits here!) */}
      <group position={[-20.5, 0.12, 27.6]} rotation={[0, 0.35, 0]} name="lake_pier">
        <mesh position={[0, 0, 0]} material={mats.timberPlank} castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.22, 2.8]} />
        </mesh>
        {[-2.8, 0, 2.8].map((px, i) => (
          <group key={i}>
            <mesh position={[px, -0.45, -1.2]} material={mats.timberDark}>
              <cylinderGeometry args={[0.14, 0.16, 1.3, 7]} />
            </mesh>
            <mesh position={[px, -0.45, 1.2]} material={mats.timberDark}>
              <cylinderGeometry args={[0.14, 0.16, 1.3, 7]} />
            </mesh>
          </group>
        ))}
        <StreetLantern position={[2.2, 0.1, -1.1]} lanternId="lake_pier" withLight height={3.2} />
      </group>

      {/* Secondary small pier on west shore */}
      <group position={[-35.0, 0.12, 27.0]} rotation={[0, -0.2, 0]}>
        <mesh material={mats.timberPlank} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.2, 2.4]} />
        </mesh>
      </group>

      {/* Arched wooden footbridge spanning the creek north of the lake */}
      <group position={[-22.2, 0.32, 9.2]} rotation={[0, 0.08, 0]} name="lake_bridge">
        <mesh position={[0, 0.35, 0]} material={mats.timberPlank} castShadow receiveShadow>
          <boxGeometry args={[7.4, 0.22, 2.8]} />
        </mesh>
        <mesh position={[0, 1.15, 1.28]} material={mats.timberDark}>
          <boxGeometry args={[7.4, 0.14, 0.14]} />
        </mesh>
        <mesh position={[0, 1.15, -1.28]} material={mats.timberDark}>
          <boxGeometry args={[7.4, 0.14, 0.14]} />
        </mesh>
        {[-3.2, -1.6, 0, 1.6, 3.2].map((bx, i) => (
          <group key={i}>
            <mesh position={[bx, 0.72, 1.28]} material={mats.timberDark}>
              <boxGeometry args={[0.14, 0.85, 0.14]} />
            </mesh>
            <mesh position={[bx, 0.72, -1.28]} material={mats.timberDark}>
              <boxGeometry args={[0.14, 0.85, 0.14]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Warm lakeside campfire on the shoreline */}
      <Campfire position={[-33.0, getTerrainHeight(-33.0, 15.2) + 0.05, 15.2]} withLight scale={1.15} />

      {/* Scenic overlook bench & lantern */}
      <ParkBench position={[-15.2, getTerrainHeight(-15.2, 21.8), 21.8]} rotationY={-Math.PI * 0.65} />
      <StreetLantern position={[-16.2, getTerrainHeight(-16.2, 19.6), 19.6]} />

      {/* Split-rail timber fences along the scenic east shore */}
      <FenceSegment start={[-14, getTerrainHeight(-14, 14), 14]} end={[-15, getTerrainHeight(-15, 20), 20]} />
      <FenceSegment start={[-15, getTerrainHeight(-15, 20), 20]} end={[-17, getTerrainHeight(-17, 25), 25]} />

      {/* Snow-capped granite boulders around lake edge */}
      <SnowBoulder position={[-36.5, -0.1, 34.5]} scale={1.35} rotationY={0.4} />
      <SnowBoulder position={[-29.5, -0.15, 36.2]} scale={1.1} rotationY={1.5} />
      <SnowBoulder position={[-16.5, -0.1, 32.5]} scale={1.25} rotationY={2.1} />
      <SnowBoulder position={[-34.2, -0.05, 14.5]} scale={0.9} rotationY={0.8} />
    </group>
  );
}
