import type { V3 } from './kit';

/**
 * Location catalogue. Every location has its stage at the local origin:
 * actors around x ∈ [−6, 6], z ∈ [−3, 4], camera on +Z looking toward −Z.
 * `camera` is a good default establishing shot for a 1080×1920 vertical frame.
 */

export type LocationId =
  // exteriors (one shared town map, see environments/town/TownMap.tsx)
  | 'town_overview'
  | 'street'
  | 'crossroads'
  | 'school_exterior'
  | 'house' // front yard of a hero house → pick with scene.variant
  | 'shop'
  | 'playground'
  // interiors
  | 'classroom'
  | 'hallway'
  | 'living_room' // scene.variant = which family's home
  | 'kitchen'
  | 'bedroom'
  | 'gaming_room'
  // cinematic sets
  | 'bomb_town'
  | 'dragon_cave'
  | 'mountain_dragon'
  | 'pickles_city'
  | 'custom';

export type HouseVariantId = 'blue' | 'yellow' | 'red' | 'white' | 'green' | 'purple';

export interface LocationInfo {
  exterior: boolean;
  label: string;
  camera: { pos: V3; target: V3; fov: number };
  notes: string;
}

const STD_CAM = { pos: [0, 8, 21] as V3, target: [0, 4.6, -2] as V3, fov: 55 };
const ROOM_CAM = { pos: [0, 8.5, 20] as V3, target: [0, 5, -3] as V3, fov: 58 };

export const LOCATION_INFO: Record<LocationId, LocationInfo> = {
  town_overview: {
    exterior: true,
    label: 'Town (aerial)',
    camera: { pos: [-10, 62, 74], target: [8, 0, -6], fov: 55 },
    notes: 'Establishing aerial shot of the whole town for the "In this town..." hook. No actors needed.',
  },
  street: {
    exterior: true,
    label: 'Main Street',
    camera: STD_CAM,
    notes: 'North sidewalk of Main St in front of the blue house; road toward the camera, crossroads to the right (+X).',
  },
  crossroads: {
    exterior: true,
    label: 'Crossroads',
    camera: { pos: [0, 7, 20], target: [0, 5, -6], fov: 55 },
    notes: 'North crosswalk of Main St × Maple Ave; Maple Ave recedes behind the actors, school on the right.',
  },
  school_exterior: {
    exterior: true,
    label: 'School (outside)',
    camera: { pos: [0, 8, 22], target: [0, 7, -8], fov: 58 },
    notes: 'Schoolyard in front of the entrance steps; flagpole left, bike rack right, bus on the side.',
  },
  house: {
    exterior: true,
    label: 'Hero house (front yard)',
    camera: { pos: [0, 8, 22], target: [0, 6.5, -6], fov: 58 },
    notes: 'Front yard of the house picked by scene.variant (blue, yellow, red, white, green). Front door ≈ z −4.',
  },
  shop: {
    exterior: true,
    label: 'RoMart shop',
    camera: STD_CAM,
    notes: 'Sidewalk in front of the corner shop (storefront ≈ z −4), vending machine on the left.',
  },
  playground: {
    exterior: true,
    label: 'Town park',
    camera: { pos: [0, 8, 21], target: [0, 4.5, -3], fov: 58 },
    notes: 'Inside the fenced playground: slide tower, swings, sandbox, seesaw. Gate is behind the camera.',
  },
  classroom: {
    exterior: false,
    label: 'Classroom',
    camera: ROOM_CAM,
    notes: 'Chalkboard (scene.boardText) on the back wall, teacher desk left, student desks on both sides of a center aisle.',
  },
  hallway: {
    exterior: false,
    label: 'School hallway',
    camera: ROOM_CAM,
    notes: 'Lockers along the back wall, ROOM 101 door center, trophy case right, bulletin board left.',
  },
  living_room: {
    exterior: false,
    label: 'Living room',
    camera: ROOM_CAM,
    notes: 'Sofa against the back wall facing camera, TV on the left wall, coffee table at z ≈ −1.4. Palette from scene.variant.',
  },
  kitchen: {
    exterior: false,
    label: 'Kitchen',
    camera: ROOM_CAM,
    notes: 'Counters, sink and stove along the back wall, fridge back-left, dining table right (x ≈ 8). Palette from scene.variant.',
  },
  bedroom: {
    exterior: false,
    label: 'Kid bedroom',
    camera: ROOM_CAM,
    notes: 'Bed back-left (top of mattress y ≈ 2.1), gaming desk back-right, wardrobe on the right wall. Palette from scene.variant.',
  },
  gaming_room: {
    exterior: false,
    label: 'Gaming room',
    camera: ROOM_CAM,
    notes: 'RGB gaming room with 3 monitors, gaming chair at [0, 0, -1.2], bean bag left, shelf right.',
  },
  bomb_town: {
    exterior: true,
    label: 'Bomb Town',
    camera: STD_CAM,
    notes: 'Roblox-style town sitting on top of a giant horizontal bomb with cutaway, billboards, police jail and villain trigger.',
  },
  dragon_cave: {
    exterior: false,
    label: 'Deep Underground (Dragon Cave)',
    camera: { pos: [0, 4.2, 14], target: [0, 4.0, 0], fov: 45 },
    notes: 'Pitch-black subterranean cavern with giant terrifying dragon face and glowing red slit eyes.',
  },
  mountain_dragon: {
    exterior: true,
    label: 'Mountain Dragon Silhouette',
    camera: { pos: [0, 18, 55], target: [0, 22, -10], fov: 52 },
    notes: 'Stormy night sky behind jagged mountain ridge with colossal dragon silhouette roaring with lightning.',
  },
  pickles_city: {
    exterior: true,
    label: 'Pickles City (Full Custom 3D City)',
    camera: { pos: [0, 12, 34], target: [0, 6, -12], fov: 52 },
    notes: 'Full 3D Pickles City / Blackville with Town Center Plaza, Mayor Office, Police Station, Market, and Roads.',
  },
  custom: {
    exterior: true,
    label: 'Custom Procedural World',
    camera: STD_CAM,
    notes: 'Unlocked custom city/world defined dynamically via scene.world (buildings, roads, objects, destruction).',
  },
};

export const isExterior = (l: LocationId | (string & {})) =>
  LOCATION_INFO[l as LocationId]?.exterior ?? true;

