import { AlpineHouse } from '../assets/AlpineHouse';
import {
  Campfire,
  CandyCane,
  MarketStall,
  ParkBench,
  StreetLantern,
} from '../assets/Props';
import { getTerrainHeight } from '../worldData';

/**
 * Location 3: Candy Cane Street (Reference 06)
 * Festive alpine market lane lined with half-timbered shops, wooden market stalls,
 * oversized candy canes, glowing braziers, warm lanterns, and benches.
 */
export function CandyCaneStreet() {
  return (
    <group name="location_candy_cane_street">
      {/* Half-timbered townhouses flanking the curved street */}
      <AlpineHouse
        position={[32, getTerrainHeight(32, 12.2), 12.2]}
        rotationY={-Math.PI * 0.56}
        width={6.6}
        depth={5.2}
        height={4.8}
        variant="halfTimber"
        seed={11}
      />
      <AlpineHouse
        position={[36, getTerrainHeight(36, 25.2), 25.2]}
        rotationY={-Math.PI * 0.62}
        width={6.8}
        depth={5.4}
        height={5.0}
        variant="timber"
        seed={12}
      />
      <AlpineHouse
        position={[15.2, getTerrainHeight(15.2, 20.2), 20.2]}
        rotationY={Math.PI * 0.44}
        width={6.4}
        depth={5.2}
        height={4.6}
        variant="halfTimber"
        seed={13}
      />
      <AlpineHouse
        position={[19.8, getTerrainHeight(19.8, 33.0), 33.0]}
        rotationY={Math.PI * 0.42}
        width={6.6}
        depth={5.4}
        height={4.8}
        variant="timber"
        seed={14}
      />

      {/* Wooden festive market stalls lining the lane */}
      <MarketStall position={[27.2, getTerrainHeight(27.2, 13.8), 13.8]} rotationY={-Math.PI * 0.62} awningColor="#6f1f26" seed={5} />
      <MarketStall position={[30.5, getTerrainHeight(30.5, 22.8), 22.8]} rotationY={-Math.PI * 0.64} awningColor="#234736" seed={6} />
      <MarketStall position={[19.5, getTerrainHeight(19.5, 19.6), 19.6]} rotationY={Math.PI * 0.36} awningColor="#234736" seed={7} />

      {/* Oversized striped Candy Canes */}
      <CandyCane position={[25.2, getTerrainHeight(25.2, 12.2), 12.2]} rotationY={0.4} scale={1.15} />
      <CandyCane position={[28.4, getTerrainHeight(28.4, 20.6), 20.6]} rotationY={-0.6} scale={1.05} />
      <CandyCane position={[21.8, getTerrainHeight(21.8, 17.5), 17.5]} rotationY={1.1} scale={1.1} />
      <CandyCane position={[23.6, getTerrainHeight(23.6, 26.8), 26.8]} rotationY={-1.2} scale={1.18} />

      {/* Warm street lighting & glowing brazier */}
      <StreetLantern position={[23.0, getTerrainHeight(23.0, 14.2), 14.2]} lanternId="cc_1" />
      <StreetLantern position={[28.2, getTerrainHeight(28.2, 26.0), 26.0]} lanternId="cc_2" />
      <Campfire position={[25.6, getTerrainHeight(25.6, 21.8), 21.8]} withLight scale={0.72} />

      {/* Street bench */}
      <ParkBench position={[22.0, getTerrainHeight(22.0, 23.0), 23.0]} rotationY={Math.PI * 0.36} />
    </group>
  );
}
