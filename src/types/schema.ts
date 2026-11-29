import type { CharacterLookInput, PresetName } from '../characters/look';
import type { AnimalLook } from '../components/AnimalActor';

/**
 * Actor id used as a key in `scene.characters`. Either a preset name
 * (see CHARACTER_PRESETS in src/characters/look.ts) or any custom name declared in `story.cast`.
 */
export type CharacterId = PresetName | (string & {});

export type ExpressionId =
  | 'smile'
  | 'shocked'
  | 'sleeping'
  | 'panic'
  | 'angry'
  | 'cool'
  | 'laugh'
  | 'deadpan'
  | 'sad'
  | 'xx_eyes';

export type AnimationMode =
  | 'idle'
  | 'talk'
  | 'sleep'
  | 'walk'
  | 'sprint'
  | 'jump'
  | 'wave'
  | 'point'
  | 'point_down'
  | 'float'
  | 'fly'
  | 'stare_palms'
  | 'wipe_nose'
  | 'sneeze'
  | 'faceplant'
  | 'sad_down'
  | 'dance'
  | 'knocked'
  | 'panting'
  | 'celebrate'
  | 'hero_pose'
  | 'unconscious'
  | 'kneel'
  | 'guard'
  | 'reach_hand'
  | 'eat'
  | 'eat_spoon'
  | 'sit'
  | 'sit_talk'
  | 'nod'
  | 'head_shake'
  | 'lie_down'
  | 'peek';

import type { HouseVariantId, LocationId } from '../environments/locations';
export type { HouseVariantId, LocationId };

export type PropId =
  | 'none'
  | 'backpack'
  | 'bloxy_cola'
  | 'pointer'
  | 'pan'
  | 'clipboard'
  | 'hammer'
  | 'wood_plank'
  | 'binoculars'
  | 'halo_gold'
  | 'halo_red'
  | 'creepy_shadow'
  | 'flame_hands'
  | 'fire_ring'
  | 'lightning_hands'
  | 'lightning_bolt'
  | 'aura_blue'
  | 'invisible_flicker'
  | 'telekinesis_locker'
  | 'wind_papers'
  | 'tissue_wipe'
  | 'books_dropped'
  | 'chest_faint_glow'
  | 'chest_divine_glow'
  | 'chest_flicker'
  | 'villain_dark_aura'
  | 'villain_wind_gust'
  | 'villain_hand_charge'
  | 'villain_gold_dark_aura'
  | 'golden_eyes_aura'
  | 'golden_arms_aura'
  | 'golden_awakened_symbol'
  | 'origin_core'
  | 'creator_aura'
  | 'thermometer_towel'
  | 'counter_high'
  | 'counter_mid'
  | 'counter_bully'
  | 'counter_3'
  | 'counter_2'
  | 'counter_1'
  | 'counter_0'
  | 'counter_100'
  | 'counter_99'
  | 'counter_98'
  | 'counter_50'
  | 'counter_12'
  | 'mouth_tape'
  | 'sandwich'
  | 'phone'
  | 'mic'
  | 'trophy'
  | 'coffee_cup'
  | 'cash_stack'
  | 'love_hearts'
  | 'sweat_drop'
  | 'spoon'
  | 'food_bowl'
  | 'plate_food'
  | 'sleep_zzz';

export interface CharacterKeyframe {
  frame: number;
  position: [number, number, number];
  rotationY: number;
  rotationX?: number;
  rotationZ?: number;
  anim: AnimationMode;
  expression: ExpressionId;
  prop?: PropId;
  chatBubble?: string;
  glowColor?: string;
  glowIntensity?: number;
}

export interface CameraShot {
  startFrame: number;
  endFrame: number;
  fromPos: [number, number, number];
  toPos: [number, number, number];
  fromTarget: [number, number, number];
  toTarget: [number, number, number];
  fov?: number;
  shake?: number;
  roll?: number;
}

export interface CaptionCue {
  startFrame: number;
  endFrame: number;
  speaker?: string;
  speakerColor?: string;
  text: string;
  sfxBadge?: string;
}

export interface CustomBuildingSpec {
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  roofColor?: string;
  roofStyle?: 'flat' | 'pitched' | 'dome' | 'neon' | 'pagoda';
  windowColor?: string;
  glowingWindows?: boolean;
  rotY?: number;
  appearFrame?: number;
  destroyFrame?: number;
  rubbleColor?: string;
}

export interface CustomObjectSpec {
  shape:
    | 'box'
    | 'cylinder'
    | 'sphere'
    | 'cone'
    | 'tree'
    | 'pine'
    | 'sakura'
    | 'palm'
    | 'lamp'
    | 'car'
    | 'bridge'
    | 'portal'
    | 'fire'
    | 'crater'
    | 'wall'
    | 'arch';
  pos: [number, number, number];
  size?: [number, number, number];
  color: string;
  secondaryColor?: string;
  emissive?: boolean;
  rotY?: number;
  appearFrame?: number;
  destroyFrame?: number;
}

export interface GlbModelSpec {
  /** Path relative to public/, e.g. 'models/cafe.glb' */
  path: string;
  pos: [number, number, number];
  rot?: [number, number, number];
  scale?: number | [number, number, number];
}

export interface CustomWorldSpec {
  exterior?: boolean;
  groundColor?: string;
  groundSize?: number;
  groundStyle?: 'asphalt' | 'grass' | 'cobble' | 'neon_grid' | 'sand' | 'lava' | 'snow';
  roadWidth?: number;
  roadColor?: string;
  sidewalkColor?: string;
  fogRange?: [number, number];
  buildings?: CustomBuildingSpec[];
  objects?: CustomObjectSpec[];
  glbModels?: GlbModelSpec[];
}

export interface SceneSegment {
  id: string;
  location: LocationId | (string & {});
  /** Custom procedural city/world definition (buildings, roads, objects, destruction). */
  world?: CustomWorldSpec;
  /** Optional .glb/.gltf 3D models from public/models/ to place in this scene. */
  glbModels?: GlbModelSpec[];
  /** Which hero house / family home: 'blue' | 'yellow' | 'red' | 'white' | 'green', or custom location variant (e.g. 'gta' | 'live' | 'rotted'). */
  variant?: HouseVariantId | (string & {});
  /** Up to 4 chalkboard lines for the classroom. */
  boardText?: string[];
  /** Name on the school sign (school_exterior). */
  schoolName?: string;
  locationLabel?: string;
  skyColor?: string;
  isNight?: boolean;
  flashRed?: boolean;
  rain?: boolean;
  skyCrack?: boolean;
  darkProjectile?: {
    startFrame: number;
    impactFrame: number;
    cutToBlackFrame: number;
    fromPos: [number, number, number];
    toPos: [number, number, number];
    noImpactOverlay?: boolean;
  };
  blackIntroEndFrame?: number;
  smokeDust?: boolean;
  goldenSpark?: {
    startFrame: number;
    endFrame: number;
    pos: [number, number, number];
  };
  goldenOrbTransfer?: {
    startFrame: number;
    endFrame: number;
    fromPos: [number, number, number];
    toPos: [number, number, number];
  };
  goldenShield?: {
    startFrame: number;
    impactFrame: number;
    pos: [number, number, number];
    radius?: number;
  };
  goldFlashFrames?: [number, number];
  floatingDebris?: {
    mode?: 'orbit' | 'upward';
    centerPos?: [number, number, number];
  };
  goldenWave?: {
    startFrame: number;
    endFrame: number;
    origin: [number, number, number];
    maxRadius?: number;
    stopProjectileAt?: [number, number, number];
  };
  groundOriginSymbol?: {
    startFrame: number;
    pos: [number, number, number];
  };
  goldenSkyCrack?: {
    startFrame: number;
    widenFrame?: number;
    showSilhouette?: boolean;
  };
  cutToBlack?: {
    startFrame: number;
    text?: string;
  };
  /** 3D floating world labels/counters/signs (e.g. "2024", "ROOM 7", "1,000,000"). */
  worldLabels?: {
    text: string;
    pos: [number, number, number];
    color?: string;
    scale?: number;
  }[];
  /** Cinematic screen-space overlays learned from reference shorts (CRT scanlines, frost glass, vent slats, emotional tint). */
  screenOverlay?: 'none' | 'crt' | 'frost' | 'vent_bars' | 'warm_love' | 'horror_vignette';
  startFrame: number;
  endFrame: number;
  cameraShots: CameraShot[];
  characters: Partial<Record<CharacterId, CharacterKeyframe[]>>;
}

export interface RobloxShortStory {
  title: string;
  fps: number;
  durationInFrames: number;
  width: number;
  height: number;
  hideCaptions?: boolean;
  endCardText?: string;
  /** Character constructor: actor id → preset name, R6 overrides, or AnimalLook ({ species: 'cat' | 'dog' | 'cow' | 'goat' | 'chicken', ... }). */
  cast?: Record<string, CharacterLookInput | AnimalLook>;
  scenes: SceneSegment[];
  captions: CaptionCue[];
}
