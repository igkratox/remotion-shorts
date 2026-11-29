import React from 'react';
import { Ball, studTex } from '../kit';
import { DEFAULT_CITY_NAME } from './cityConfig';
import {
  AirportTerminal,
  CityEntranceGate,
  CityPark,
  FireStation,
  GasStation,
  HospitalBuilding,
  House,
  LocalMarket,
  MayorsOffice,
  PicklesSchool,
  PoliceStation,
  PrisonAndIndustrial,
  ShoppingMall,
  TownCenterPlaza,
} from './CityBuildings';
import { CityLifeAndSkyline, CityRoads } from './CityRoadsAndLife';

export interface PicklesCityWorldProps {
  cityName?: string;
  timeOfDay?: 'sunset' | 'day' | 'night';
  hideNpcs?: boolean;
}

/**
 * Permanent, reusable, animation-ready 3D Roblox-style city for the Pickles Universe.
 * Layout follows the Master City Reference Image:
 * - Center: Town Center Plaza (Pickles Statue + Glowing Fountain)
 * - North: Mayor's Office Skyscraper
 * - West: Police Station + Helipad | Southwest: School + Basketball Court
 * - Far Northwest: Prison + Industrial Zone
 * - East: Hospital | Mid-East: Shopping Mall | Southeast: RoMart Local Market
 * - South: City Park + Residential Neighborhood + Welcome Gate
 * - North-West/East Corners: Fire Station, Gas Station, Airport & Helipad
 */
export const PicklesCityWorld: React.FC<PicklesCityWorldProps> = ({
  cityName = DEFAULT_CITY_NAME,
  timeOfDay = 'sunset',
  hideNpcs = false,
}) => {
  const grassTex = studTex('#4ADE80', '#22C55E', 110, 110);
  const isNight = timeOfDay === 'night';
  const isSunset = timeOfDay === 'sunset';

  const skyColor = isNight ? '#0b1026' : isSunset ? '#fb923c' : '#7dd3fc';
  const fogColor = isNight ? '#0b1026' : isSunset ? '#fdba74' : '#bae6fd';
  const sunColor = isNight ? '#93c5fd' : isSunset ? '#fef08a' : '#fffbeb';
  const ambientIntensity = isNight ? 0.6 : isSunset ? 1.05 : 1.05;

  return (
    <group>
      {/* Sky & Atmospheric Fog */}
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[fogColor, 160, 420]} />

      {/* Golden-hour Sunset Sun Disc on Horizon */}
      {isSunset && (
        <mesh position={[75, 42, -195]}>
          <sphereGeometry args={[14, 24, 24]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
      )}

      {/* Lighting */}
      <ambientLight intensity={ambientIntensity} color={isSunset ? '#fef3c7' : '#ffffff'} />
      <hemisphereLight args={[isSunset ? '#fb7185' : '#bae6fd', '#334155', 0.75]} />
      <directionalLight
        position={[65, 110, 95]}
        intensity={isNight ? 0.7 : 1.45}
        color={sunColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-camera-near={5}
        shadow-camera-far={320}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
      />
      <directionalLight position={[-75, 60, -90]} intensity={0.65} color={isSunset ? '#f472b6' : '#e0f2fe'} />

      {/* Baseplate Terrain */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[360, 360]} />
        <meshStandardMaterial map={grassTex} roughness={0.88} metalness={0.02} />
      </mesh>

      {/* Connected Road Network & Sidewalks */}
      <CityRoads />

      {/* 1. Town Center */}
      <TownCenterPlaza cityName={cityName} />

      {/* 2. Mayor's Office */}
      <MayorsOffice p={[0, 0, -68]} cityName={cityName} />

      {/* 3. Police Station (West-Center, angled toward plaza) */}
      <PoliceStation p={[-56, 0, -18]} r={[0, Math.PI / 2, 0]} />

      {/* 4. Hospital (East-Center, facing plaza) */}
      <HospitalBuilding p={[56, 0, -18]} r={[0, -Math.PI / 2, 0]} />

      {/* 5. School (Southwest) */}
      <PicklesSchool p={[-58, 0, 42]} r={[0, 0, 0]} cityName={cityName} />

      {/* 6. Shopping Mall (Mid-East) */}
      <ShoppingMall p={[60, 0, 22]} r={[0, -Math.PI / 2, 0]} />

      {/* 7. Local Market (Southeast) */}
      <LocalMarket p={[56, 0, 62]} r={[0, -Math.PI / 4, 0]} />

      {/* 8. Prison & Industrial Zone (Far Northwest) */}
      <PrisonAndIndustrial p={[-106, 0, -48]} />

      {/* 9. City Park (South-Center) */}
      <CityPark p={[0, 0, 66]} />

      {/* 10. Residential Area (Super Power Video Hero Houses) */}
      <group position={[-60, 0, 98]} rotation={[0, Math.PI, 0]}>
        <House variant="blue" />
      </group>
      <group position={[-28, 0, 98]} rotation={[0, Math.PI, 0]}>
        <House variant="yellow" />
      </group>
      <group position={[28, 0, 98]} rotation={[0, Math.PI, 0]}>
        <House variant="red" />
      </group>
      <group position={[60, 0, 98]} rotation={[0, Math.PI, 0]}>
        <House variant="green" />
      </group>
      <group position={[92, 0, 98]} rotation={[0, Math.PI, 0]}>
        <House variant="white" />
      </group>

      {/* Rolling Green Hills on the Horizon (like TownMap) */}
      {[
        [-130, -140, 46],
        [-45, -155, 58],
        [65, -145, 50],
        [150, -110, 52],
        [-155, 50, 48],
        [155, 50, 48],
      ].map(([x, z, r], i) => (
        <Ball key={i} p={[x, -r * 0.55, z]} rad={r} c={i % 2 ? '#22C55E' : '#16A34A'} rough={0.9} />
      ))}

      {/* 11. Fire Station (North-West) */}
      <FireStation p={[-58, 0, -68]} />

      {/* 12. Gas Station (North-East) */}
      <GasStation p={[58, 0, -68]} />

      {/* 13. Airport & Helipad (Far North-East) */}
      <AirportTerminal p={[108, 0, -62]} />

      {/* 14. Welcome Entrance Gate (South Grand Avenue) */}
      <CityEntranceGate p={[0, 0, 122]} cityName={cityName} />

      {/* City Life: Vehicles, Helicopters, NPCs, Skyline & Trees */}
      <CityLifeAndSkyline hideNpcs={hideNpcs || cityName === 'BLACKVILLE'} />
    </group>
  );
};
