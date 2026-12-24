import { useMemo } from 'react';
import { getMaterials } from '../textures';
import { AlpineHouse } from '../assets/AlpineHouse';
import { ChristmasTree } from '../assets/ChristmasTree';
import { FenceSegment, MarketStall, ParkBench, StreetLantern } from '../assets/Props';
import { SantaClausNPC } from '../assets/Characters';
import { getTerrainHeight } from '../worldData';

/**
 * Location 1: Village Entrance Archway (Ref 02) + Christmas Town Square (Ref 03)
 * Central landmark plaza with Clocktower Town Hall, Christmas Tree, Santa Claus,
 * market booths, alpine cottages, notice board, benches, and warm Victorian lanterns.
 */
export function TownSquare() {
  const mats = useMemo(() => getMaterials(), []);

  return (
    <group name="location_town_square">
      {/* Central interactive Christmas Tree */}
      <ChristmasTree />

      {/* Animated Santa Claus greeting visitors in Town Square */}
      <SantaClausNPC position={[3.6, 0, 4.5]} />

      {/* Grand Clocktower Town Hall directly north of Town Square */}
      <group position={[0, getTerrainHeight(0, -24), -24]} name="clocktower_hall">
        {/* Main Hall Body */}
        <mesh position={[0, 3.8, 0]} material={mats.stone} castShadow receiveShadow>
          <boxGeometry args={[17.5, 3.2, 8.2]} />
        </mesh>
        <mesh position={[0, 5.4 + 1.8, 0]} material={mats.halfTimber} castShadow receiveShadow>
          <boxGeometry args={[17.2, 4.4, 8.0]} />
        </mesh>
        {/* Pitched roof */}
        <mesh position={[0, 10.6, 2.2]} rotation={[0.48, 0, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[18.2, 0.28, 5.5]} />
        </mesh>
        <mesh position={[0, 10.85, 2.25]} rotation={[0.48, 0, 0]} material={mats.snowRoof}>
          <boxGeometry args={[18.3, 0.28, 5.55]} />
        </mesh>
        <mesh position={[0, 10.6, -2.2]} rotation={[-0.48, 0, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[18.2, 0.28, 5.5]} />
        </mesh>
        <mesh position={[0, 10.85, -2.25]} rotation={[-0.48, 0, 0]} material={mats.snowRoof}>
          <boxGeometry args={[18.3, 0.28, 5.55]} />
        </mesh>
        {/* Arched Entrance Portal */}
        <mesh position={[0, 1.8, 4.15]} material={mats.timberDark}>
          <boxGeometry args={[2.8, 3.4, 0.3]} />
        </mesh>
        <mesh position={[0, 3.6, 4.25]} material={mats.pine}>
          <torusGeometry args={[0.7, 0.14, 7, 16]} />
        </mesh>
        {/* Hall Windows */}
        {[-6.2, -3.8, 3.8, 6.2].map((wx, i) => (
          <group key={i}>
            <mesh position={[wx, 2.4, 4.14]} material={mats.windowLit}>
              <planeGeometry args={[1.3, 1.65]} />
            </mesh>
            <mesh position={[wx, 6.4, 4.04]} material={mats.windowLit}>
              <planeGeometry args={[1.3, 1.65]} />
            </mesh>
          </group>
        ))}
        {/* Clocktower rising above center */}
        <group position={[0, 11.2, 0.6]}>
          <mesh position={[0, 1.2, 0]} material={mats.stone} castShadow>
            <boxGeometry args={[4.4, 7.6, 4.4]} />
          </mesh>
          {/* Illuminated Clock Face */}
          <mesh position={[0, 3.2, 2.25]}>
            <circleGeometry args={[1.15, 24]} />
            <meshStandardMaterial
              color="#fff0cf"
              emissive="#ffca72"
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 3.2, 2.27]} material={mats.iron}>
            <ringGeometry args={[1.08, 1.24, 24]} />
          </mesh>
          {/* Clock hands */}
          <mesh position={[0, 3.42, 2.29]} material={mats.iron}>
            <boxGeometry args={[0.1, 0.65, 0.04]} />
          </mesh>
          <mesh position={[0.28, 3.2, 2.29]} rotation={[0, 0, Math.PI / 2]} material={mats.iron}>
            <boxGeometry args={[0.08, 0.52, 0.04]} />
          </mesh>
          {/* Steep Belfry Spire */}
          <mesh position={[0, 7.2, 0]} material={mats.timberDark} castShadow>
            <coneGeometry args={[3.2, 5.2, 4]} />
          </mesh>
          <mesh position={[0, 7.45, 0]} material={mats.snowRoof}>
            <coneGeometry args={[2.8, 3.8, 4]} />
          </mesh>
          <mesh position={[0, 10.1, 0]} material={mats.brass}>
            <sphereGeometry args={[0.26, 8, 8]} />
          </mesh>
        </group>
        {/* Front stone steps */}
        <mesh position={[0, 0.25, 4.65]} material={mats.stone} receiveShadow>
          <boxGeometry args={[4.8, 0.5, 1.4]} />
        </mesh>
      </group>

      {/* Flanking Alpine Houses framing Town Square */}
      <AlpineHouse
        position={[-16.5, getTerrainHeight(-16.5, -5.5), -5.5]}
        rotationY={Math.PI / 2}
        width={6.8}
        depth={5.6}
        variant="halfTimber"
        seed={1}
      />
      <AlpineHouse
        position={[-16.2, getTerrainHeight(-16.2, 8.2), 8.2]}
        rotationY={Math.PI / 2}
        width={6.4}
        depth={5.2}
        height={4.4}
        variant="timber"
        seed={2}
      />
      <AlpineHouse
        position={[16.5, getTerrainHeight(16.5, -6.0), -6.0]}
        rotationY={-Math.PI / 2}
        width={6.8}
        depth={5.6}
        variant="halfTimber"
        seed={3}
      />
      <AlpineHouse
        position={[17.0, getTerrainHeight(17.0, 6.2), 6.2]}
        rotationY={-Math.PI / 2}
        width={6.5}
        depth={5.4}
        height={4.8}
        variant="timber"
        seed={4}
      />

      {/* Four Festive Market Stalls ringing the plaza */}
      <MarketStall position={[-8.3, 0, -5.5]} rotationY={Math.PI * 0.28} awningColor="#6f1f26" seed={1} />
      <MarketStall position={[8.3, 0, -5.5]} rotationY={-Math.PI * 0.28} awningColor="#234736" seed={2} />
      <MarketStall position={[-8.3, 0, 5.5]} rotationY={Math.PI * 0.72} awningColor="#234736" seed={3} />
      <MarketStall position={[8.3, 0, 5.5]} rotationY={-Math.PI * 0.72} awningColor="#6f1f26" seed={4} />

      {/* Plaza Street Lanterns */}
      <StreetLantern position={[-5.2, 0, 10.6]} lanternId="sq_sw" withLight />
      <StreetLantern position={[5.2, 0, 10.6]} lanternId="sq_se" />
      <StreetLantern position={[-5.2, 0, -10.6]} lanternId="sq_nw" />
      <StreetLantern position={[5.2, 0, -10.6]} lanternId="sq_ne" withLight />

      {/* Benches around the plaza */}
      <ParkBench position={[-11.8, 0, 0]} rotationY={Math.PI / 2} />
      <ParkBench position={[11.8, 0, 0]} rotationY={-Math.PI / 2} />
      <ParkBench position={[0, 0, 12.6]} rotationY={Math.PI} />

      {/* Interactive Village Notice Board */}
      <group position={[-4.5, 0, 13.8]} rotation={[0, 0.35, 0]} name="notice_board">
        <mesh position={[-0.95, 1.1, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.16, 2.2, 0.16]} />
        </mesh>
        <mesh position={[0.95, 1.1, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.16, 2.2, 0.16]} />
        </mesh>
        <mesh position={[0, 1.45, 0]} material={mats.timber} castShadow>
          <boxGeometry args={[1.88, 1.25, 0.14]} />
        </mesh>
        <mesh position={[0, 1.45, 0.08]} material={mats.parchment}>
          <planeGeometry args={[1.6, 0.96]} />
        </mesh>
        <mesh position={[0, 2.25, 0]} rotation={[0.25, 0, 0]} material={mats.snowRoof}>
          <boxGeometry args={[2.35, 0.18, 0.72]} />
        </mesh>
      </group>

      {/* Entrance flanking cottages */}
      <AlpineHouse
        position={[-11.5, getTerrainHeight(-11.5, 28.5), 28.5]}
        rotationY={Math.PI / 2}
        width={6.6}
        depth={5.4}
        variant="timber"
        seed={5}
      />
      <AlpineHouse
        position={[11.5, getTerrainHeight(11.5, 28.5), 28.5]}
        rotationY={-Math.PI / 2}
        width={6.6}
        depth={5.4}
        variant="halfTimber"
        seed={6}
      />

      {/* Village Entrance Road Lanterns */}
      <StreetLantern position={[-3.6, getTerrainHeight(-3.6, 22), 22]} />
      <StreetLantern position={[3.6, getTerrainHeight(3.6, 22), 22]} />
      <StreetLantern position={[-3.6, getTerrainHeight(-3.6, 33), 33]} />
      <StreetLantern position={[3.6, getTerrainHeight(3.6, 33), 33]} />

      {/* VILLAGE ENTRANCE TIMBER TRUSS ARCHWAY (Reference 02) */}
      <group position={[0, getTerrainHeight(0, 41.5), 41.5]} name="village_entrance_arch">
        {/* Stone plinths */}
        <mesh position={[-4.4, 0.8, 0]} material={mats.stone} castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
        </mesh>
        <mesh position={[4.4, 0.8, 0]} material={mats.stone} castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
        </mesh>
        <mesh position={[-4.4, 1.66, 0]} material={mats.snowRoof}>
          <boxGeometry args={[1.72, 0.16, 1.72]} />
        </mesh>
        <mesh position={[4.4, 1.66, 0]} material={mats.snowRoof}>
          <boxGeometry args={[1.72, 0.16, 1.72]} />
        </mesh>
        {/* Heavy timber upright posts */}
        <mesh position={[-4.4, 3.6, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.56, 4.4, 0.56]} />
        </mesh>
        <mesh position={[4.4, 3.6, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.56, 4.4, 0.56]} />
        </mesh>
        {/* Main crossbeam */}
        <mesh position={[0, 5.75, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[10.8, 0.52, 0.65]} />
        </mesh>
        {/* Gabled truss rafters */}
        <mesh position={[-2.65, 6.95, 0]} rotation={[0, 0, 0.42]} material={mats.timberDark} castShadow>
          <boxGeometry args={[5.9, 0.36, 1.45]} />
        </mesh>
        <mesh position={[-2.65, 7.22, 0]} rotation={[0, 0, 0.42]} material={mats.snowRoof}>
          <boxGeometry args={[6.0, 0.24, 1.5]} />
        </mesh>
        <mesh position={[2.65, 6.95, 0]} rotation={[0, 0, -0.42]} material={mats.timberDark} castShadow>
          <boxGeometry args={[5.9, 0.36, 1.45]} />
        </mesh>
        <mesh position={[2.65, 7.22, 0]} rotation={[0, 0, -0.42]} material={mats.snowRoof}>
          <boxGeometry args={[6.0, 0.24, 1.5]} />
        </mesh>
        {/* Pine garland spanning archway */}
        <mesh position={[0, 5.2, 0.38]} rotation={[0, 0, Math.PI / 2]} material={mats.pine}>
          <cylinderGeometry args={[0.16, 0.16, 8.2, 7]} />
        </mesh>
        {[-3.2, -2.1, -1.0, 0, 1.0, 2.1, 3.2].map((gx, i) => (
          <mesh key={i} position={[gx, 5.05, 0.46]} material={mats.lanternGlow}>
            <sphereGeometry args={[0.08, 6, 6]} />
          </mesh>
        ))}
        {/* Hanging twin iron lanterns */}
        {[-3.55, 3.55].map((lx, i) => (
          <group key={i} position={[lx, 4.35, 0.3]}>
            <mesh position={[0, 0.4, 0]} material={mats.iron}>
              <cylinderGeometry args={[0.03, 0.03, 0.75, 5]} />
            </mesh>
            <mesh material={mats.lanternGlow}>
              <cylinderGeometry args={[0.22, 0.16, 0.42, 6]} />
            </mesh>
            <mesh position={[0, 0.26, 0]} material={mats.iron}>
              <coneGeometry args={[0.28, 0.22, 6]} />
            </mesh>
          </group>
        ))}
        {/* Split-rail fencing extending outward from archway */}
        <FenceSegment start={[-5.2, 0, 0]} end={[-12, 0, 0]} />
        <FenceSegment start={[5.2, 0, 0]} end={[12, 0, 0]} />
      </group>

      {/* Interactive Village Wishing Bell post matching notice board */}
      <group position={[4.5, 0, 13.8]} name="town_wishing_bell">
        <mesh position={[0, 1.35, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[0.18, 2.7, 0.18]} />
        </mesh>
        <mesh position={[0.45, 2.55, 0]} material={mats.timberDark} castShadow>
          <boxGeometry args={[1.05, 0.16, 0.18]} />
        </mesh>
        <mesh position={[0.78, 2.22, 0]} material={mats.brass} castShadow>
          <coneGeometry args={[0.26, 0.44, 12]} />
        </mesh>
        <mesh position={[0.78, 1.98, 0]} material={mats.iron}>
          <sphereGeometry args={[0.075, 8, 8]} />
        </mesh>
      </group>
    </group>
  );
}
