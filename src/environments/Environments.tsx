import React from 'react';
import { CustomWorldSpec, HouseVariantId, LocationId } from '../types/schema';
import { TownExterior } from './town/TownMap';
import {
  BedroomEnvironment,
  ClassroomEnvironment,
  HallwayEnvironment,
  KitchenEnvironment,
  LivingRoomEnvironment,
} from './interiors';
import { DragonCaveEnvironment, MountainDragonEnvironment } from './DragonCaveEnvironment';
import GamingRoom from './GamingRoom';
import BombTown from './BombTown';
import { CustomWorld } from './CustomWorld';
import { PicklesCityWorld } from './picklesCity/PicklesCityWorld';

/** Large physical TV billboard mounted on the exterior of a building for the Mayor's live broadcast. */
const MayorTVBillboard: React.FC = () => (
  <group position={[0, 6.8, -4.1]}>
    {/* Wall mount brackets */}
    <mesh position={[-3.2, 0, -0.5]}>
      <boxGeometry args={[0.5, 0.6, 1.0]} />
      <meshLambertMaterial color="#1e293b" />
    </mesh>
    <mesh position={[3.2, 0, -0.5]}>
      <boxGeometry args={[0.5, 0.6, 1.0]} />
      <meshLambertMaterial color="#1e293b" />
    </mesh>
    {/* Outer TV cabinet / bezel */}
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[10.4, 6.4, 0.6]} />
      <meshLambertMaterial color="#0f172a" />
    </mesh>
    {/* Glowing broadcast screen background */}
    <mesh position={[0, 0, 0.32]}>
      <boxGeometry args={[9.4, 5.4, 0.06]} />
      <meshBasicMaterial color="#0c1e4a" />
    </mesh>
    {/* Top LIVE red news header bar */}
    <mesh position={[0, 2.35, 0.37]}>
      <boxGeometry args={[9.4, 0.65, 0.05]} />
      <meshBasicMaterial color="#dc2626" />
    </mesh>
    {/* LIVE white indicator badge */}
    <mesh position={[-3.7, 2.35, 0.41]}>
      <boxGeometry args={[1.3, 0.38, 0.04]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
    {/* Bottom breaking news ticker */}
    <mesh position={[0, -2.35, 0.37]}>
      <boxGeometry args={[9.4, 0.55, 0.05]} />
      <meshBasicMaterial color="#facc15" />
    </mesh>
    {/* Left & right speaker grilles */}
    <mesh position={[-4.95, 0, 0.33]}>
      <boxGeometry args={[0.35, 4.4, 0.05]} />
      <meshLambertMaterial color="#334155" />
    </mesh>
    <mesh position={[4.95, 0, 0.33]}>
      <boxGeometry args={[0.35, 4.4, 0.05]} />
      <meshLambertMaterial color="#334155" />
    </mesh>
  </group>
);

/** Picks the 3D set for a scene. Exteriors are anchors into one shared town map, or 'custom' for unlocked procedural worlds. */
export const EnvironmentSwitch: React.FC<{
  location: LocationId | (string & {});
  world?: CustomWorldSpec;
  frame?: number;
  isNight?: boolean;
  variant?: HouseVariantId | (string & {});
  boardText?: string[];
  schoolName?: string;
  flashRed?: boolean;
  sceneStartFrame?: number;
}> = ({ location, world, frame = 0, isNight = false, variant = 'blue', boardText, schoolName, flashRed, sceneStartFrame = 0 }) => {
  const overlay = location !== 'custom' && world ? (
    <CustomWorld world={world} frame={frame} isNight={isNight} includeGround={false} />
  ) : null;

  switch (location) {
    case 'custom':
      return <CustomWorld world={world || {}} frame={frame} isNight={isNight} includeGround={true} />;
    case 'dragon_cave':
      return <>{<DragonCaveEnvironment flashRed={flashRed || isNight === false} sceneStartFrame={sceneStartFrame} />}{overlay}</>;
    case 'mountain_dragon':
      return <>{<MountainDragonEnvironment isNight={isNight} flashRed={flashRed} sceneStartFrame={sceneStartFrame} />}{overlay}</>;
    case 'classroom':
      return <>{<ClassroomEnvironment night={isNight} boardText={boardText} />}{overlay}</>;
    case 'hallway':
      return <>{<HallwayEnvironment night={isNight} />}{overlay}</>;
    case 'living_room':
      return <>{<LivingRoomEnvironment variant={(variant === 'purple' ? 'blue' : variant) as any} night={isNight} />}{overlay}</>;
    case 'kitchen':
      return <>{<KitchenEnvironment variant={(variant === 'purple' ? 'blue' : variant) as any} night={isNight} />}{overlay}</>;
    case 'bedroom':
      return <>{<BedroomEnvironment variant={(variant === 'purple' ? 'blue' : variant) as any} night={isNight} />}{overlay}</>;
    case 'gaming_room':
      return <>{<GamingRoom isNight={isNight} variant={(variant || 'purple') as any} sceneStartFrame={sceneStartFrame} />}{overlay}</>;
    case 'bomb_town':
      return <>{<BombTown isNight={isNight} variant={variant} sceneStartFrame={sceneStartFrame} />}{overlay}</>;
    case 'pickles_city':
      return <>{<PicklesCityWorld cityName={schoolName || 'PICKLES CITY'} timeOfDay={isNight ? 'night' : 'day'} />}{overlay}</>;
    default:
      return (
        <>
          <TownExterior location={location as any} variant={(variant === 'purple' ? 'blue' : variant) as any} night={isNight} schoolName={schoolName} />
          {schoolName === 'MAYOR_TV' && <MayorTVBillboard />}
          {overlay}
        </>
      );
  }
};
