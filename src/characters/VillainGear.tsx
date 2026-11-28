// VillainGear.tsx — "Dr. Doom": hooded cloak, steel armor, spiked pauldrons, black-gold mask.
// Put in: ~/roblox-remotion/src/characters/VillainGear.tsx
//
// Assumes a standard Roblox R6 body in studs, local origin = feet, +Y up, face toward +Z:
//   torso centre y=3 (2w x 2h x 1d), head centre y=4.5 (~1.3 cube), arms at x=±1.5 (1w x 2h x 1d).
// Render it as a CHILD of the actor's root group so it moves/rotates with the actor.
// If your rig is scaled differently, change SCALE or the numbers below.

import React from "react";
import { useCurrentFrame } from "remotion";

type V3 = [number, number, number];

const GOLD = "#d4a017";
const STEEL = "#6c7380";
const STEEL_DARK = "#4a505b";
const CLOAK = "#1f4a3a";
const CLOAK_DARK = "#173a2d";
const BLACK = "#101114";

const Box: React.FC<{
  p: V3; s: V3; c: string; r?: V3; emissive?: string;
}> = ({ p, s, c, r, emissive }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]}>
    <boxGeometry args={s} />
    <meshLambertMaterial color={c} emissive={emissive ?? "#000000"} />
  </mesh>
);

const Spike: React.FC<{ p: V3; h?: number; r?: V3 }> = ({ p, h = 0.8, r }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]}>
    <coneGeometry args={[0.18, h, 6]} />
    <meshLambertMaterial color={GOLD} />
  </mesh>
);

// ----------------------------------------------------------------- MASK
export const DoomMask: React.FC = () => (
  <group position={[0, 4.5, 0.18]}>
    {/* matte black faceplate (deep enough to cover R6 head tilt) */}
    <Box p={[0, 0, 0.56]} s={[1.48, 1.48, 0.42]} c={BLACK} />
    {/* gold lightning crack down the face (zig-zag, off-centre) */}
    <Box p={[-0.18, 0.42, 0.78]} s={[0.1, 0.4, 0.04]} c={GOLD} r={[0, 0, 0.35]} />
    <Box p={[-0.05, 0.1, 0.78]} s={[0.1, 0.4, 0.04]} c={GOLD} r={[0, 0, -0.35]} />
    <Box p={[-0.18, -0.22, 0.78]} s={[0.1, 0.4, 0.04]} c={GOLD} r={[0, 0, 0.35]} />
    {/* two glowing diamond eyes */}
    <Box p={[-0.33, 0.12, 0.79]} s={[0.26, 0.26, 0.05]} c="#ff7a18" r={[0, 0, PI4]} emissive="#ff5a00" />
    <Box p={[0.33, 0.12, 0.79]} s={[0.26, 0.26, 0.05]} c="#ff7a18" r={[0, 0, PI4]} emissive="#ff5a00" />
    {/* grille mouth: 4 gold bars */}
    {[-0.24, -0.08, 0.08, 0.24].map((x) => (
      <Box key={x} p={[x, -0.4, 0.78]} s={[0.07, 0.3, 0.04]} c={GOLD} />
    ))}
    {/* gold rim */}
    <Box p={[0, 0.69, 0.78]} s={[1.46, 0.07, 0.05]} c={GOLD} />
    <Box p={[0, -0.69, 0.78]} s={[1.46, 0.07, 0.05]} c={GOLD} />
    {/* three-horn brow crest */}
    <Spike p={[-0.45, 0.95, 0.5]} h={0.7} r={[0, 0, 0.25]} />
    <Spike p={[0, 1.05, 0.5]} h={0.95} />
    <Spike p={[0.45, 0.95, 0.5]} h={0.7} r={[0, 0, -0.25]} />
  </group>
);
const PI4 = Math.PI / 4;

// ----------------------------------------------------------------- HOOD
export const DoomHood: React.FC = () => (
  <group position={[0, 4.55, 0]}>
    <Box p={[0, 0, -0.72]} s={[1.9, 1.9, 0.3]} c={CLOAK} />
    <Box p={[-0.95, -0.05, -0.2]} s={[0.2, 1.8, 1.3]} c={CLOAK} />
    <Box p={[0.95, -0.05, -0.2]} s={[0.2, 1.8, 1.3]} c={CLOAK} />
    <Box p={[0, 0.95, -0.1]} s={[1.9, 0.22, 1.7]} c={CLOAK_DARK} />
    {/* gold hood trim */}
    <Box p={[-0.95, -0.95, -0.2]} s={[0.22, 0.08, 1.32]} c={GOLD} />
    <Box p={[0.95, -0.95, -0.2]} s={[0.22, 0.08, 1.32]} c={GOLD} />
  </group>
);

// ---------------------------------------------------------------- CLOAK
export const DoomCloak: React.FC = () => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 9) * 0.035;
  return (
    <group position={[0, 4.2, -0.6]} rotation={[sway, 0, 0]}>
      {/* hangs from the shoulders (pivot at top) */}
      <Box p={[0, -1.6, 0]} s={[2.7, 3.2, 0.14]} c={CLOAK} />
      <Box p={[0, -3.45, 0.12]} s={[3.4, 0.7, 0.14]} c={CLOAK_DARK} r={[-0.12, 0, 0]} />
      <Box p={[0, -3.82, 0.2]} s={[3.5, 0.1, 0.16]} c={GOLD} r={[-0.12, 0, 0]} />
      {/* side edges */}
      <Box p={[-1.38, -1.6, 0.02]} s={[0.1, 3.2, 0.18]} c={GOLD} />
      <Box p={[1.38, -1.6, 0.02]} s={[0.1, 3.2, 0.18]} c={GOLD} />
      {/* inner lining flash */}
      <Box p={[0, -1.6, 0.09]} s={[1.2, 3.0, 0.03]} c="#7a1d1d" />
    </group>
  );
};

// ---------------------------------------------------------------- ARMOR
export const DoomArmor: React.FC = () => (
  <group>
    {/* chest plate */}
    <Box p={[0, 3.35, 0.05]} s={[2.25, 1.55, 1.15]} c={STEEL} />
    <Box p={[0, 3.35, 0.65]} s={[0.55, 0.55, 0.06]} c={GOLD} r={[0, 0, PI4]} />
    <Box p={[0, 3.35, 0.69]} s={[0.22, 0.22, 0.05]} c="#ff5a00" r={[0, 0, PI4]} emissive="#ff5a00" />
    {/* belt */}
    <Box p={[0, 2.25, 0.02]} s={[2.15, 0.3, 1.1]} c={STEEL_DARK} />
    <Box p={[0, 2.25, 0.58]} s={[0.5, 0.36, 0.08]} c={GOLD} />
    {/* pauldrons with spikes */}
    {[-1, 1].map((d) => (
      <group key={d}>
        <Box p={[d * 1.6, 4.1, 0]} s={[1.5, 0.45, 1.5]} c={STEEL} />
        <Box p={[d * 1.6, 3.85, 0]} s={[1.55, 0.1, 1.55]} c={GOLD} />
        <Spike p={[d * 1.6, 4.65, 0]} h={0.9} />
        <Spike p={[d * 2.1, 4.5, 0]} h={0.6} r={[0, 0, -d * 0.8]} />
      </group>
    ))}
    {/* gauntlets */}
    {[-1, 1].map((d) => (
      <group key={d}>
        <Box p={[d * 1.5, 2.45, 0]} s={[1.18, 0.95, 1.18]} c={STEEL_DARK} />
        <Box p={[d * 1.5, 2.95, 0]} s={[1.22, 0.1, 1.22]} c={GOLD} />
      </group>
    ))}
  </group>
);

// ----------------------------------------------------------- FULL OUTFIT
export const VillainGear: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <group scale={[scale, scale, scale]}>
    <DoomCloak />
    <DoomHood />
    <DoomArmor />
    <DoomMask />
  </group>
);

export default VillainGear;


// Dedicated upper-body version for the live billboard feed. The regular VillainGear
// remains an attachment over the actor's own Roblox body; this component supplies
// a simple dark torso/arms underneath the same exact armor, hood, mask and cloak.
export const DoomBroadcast: React.FC = () => (
  <group>
    <Box p={[0, 3.0, -0.02]} s={[1.9, 2.1, 0.9]} c={BLACK} />
    <Box p={[-1.35, 3.0, 0.02]} s={[0.72, 1.9, 0.78]} c={BLACK} />
    <Box p={[1.35, 3.0, 0.02]} s={[0.72, 1.9, 0.78]} c={BLACK} />
    <VillainGear />
  </group>
);
