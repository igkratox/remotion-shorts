import React from 'react';
import { Ball, Box, brickTex, Cyl, Door, GableRoof, Panel, Prism, sidingTex, stripeTex, studTex, textTex, tileTex, V3, Window } from '../kit';
import { Bench, BlockTree, Bush, Flagpole, MetalFence, PicketFence, PineTree, RoundTree, TrashCan, VendingMachine } from '../town/props';
export { House, Playground, School, Shop } from '../town/buildings';

// ---------------------------------------------------------------------------
// Shared Architectural Helpers
// ---------------------------------------------------------------------------

const SignBoard: React.FC<{
  p: V3;
  r?: V3;
  w: number;
  h: number;
  text: string;
  bg?: string;
  fg?: string;
  fontSize?: number;
  emissive?: boolean;
}> = ({ p, r, w, h, text, bg = '#0f172a', fg = '#f8fafc', fontSize = 54, emissive = true }) => {
  const tex = textTex([{ text, color: fg, size: fontSize * 1.6 }], { w: 1024, h: 256, bg });
  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0, -0.18]} s={[w + 0.5, h + 0.4, 0.25]} c="#1e293b" />
      <Panel p={[0, 0, 0]} w={w} h={h} map={tex} glow={emissive ? 0.35 : 0} />
    </group>
  );
};

const GlassPane: React.FC<{ p: V3; s: V3; c?: string; opacity?: number }> = ({
  p,
  s,
  c = '#38bdf8',
  opacity = 0.36,
}) => (
  <mesh position={p}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} transparent opacity={opacity} roughness={0.15} metalness={0.2} />
  </mesh>
);

const Helipad: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 0.08, 0]} rt={5.5} rb={5.8} h={0.16} c="#1e293b" />
    <Cyl p={[0, 0.17, 0]} rt={4.8} rb={4.8} h={0.04} c="#38bdf8" e="#0ea5e9" ei={0.45} />
    <Cyl p={[0, 0.19, 0]} rt={4.2} rb={4.2} h={0.04} c="#0f172a" />
    {/* H letter */}
    <Box p={[-1.4, 0.23, 0]} s={[0.6, 0.05, 3.8]} c="#facc15" e="#facc15" ei={0.35} />
    <Box p={[1.4, 0.23, 0]} s={[0.6, 0.05, 3.8]} c="#facc15" e="#facc15" ei={0.35} />
    <Box p={[0, 0.23, 0]} s={[2.8, 0.05, 0.6]} c="#facc15" e="#facc15" ei={0.35} />
  </group>
);

const DeskSet: React.FC<{ p: V3; r?: V3; top?: string; chair?: string }> = ({
  p,
  r,
  top = '#92400e',
  chair = '#1e293b',
}) => (
  <group position={p} rotation={r}>
    <Box p={[0, 1.3, 0]} s={[3.2, 0.22, 1.6]} c={top} />
    <Box p={[-1.4, 0.65, 0]} s={[0.22, 1.3, 1.4]} c="#334155" />
    <Box p={[1.4, 0.65, 0]} s={[0.22, 1.3, 1.4]} c="#334155" />
    {/* Monitor */}
    <Box p={[0, 1.95, -0.35]} s={[1.3, 0.85, 0.12]} c="#0f172a" />
    <Box p={[0, 1.95, -0.28]} s={[1.15, 0.7, 0.04]} c="#38bdf8" e="#0ea5e9" ei={0.35} />
    {/* Chair */}
    <Box p={[0, 0.85, 1.15]} s={[1.0, 0.2, 1.0]} c={chair} />
    <Box p={[0, 1.55, 1.55]} s={[1.0, 1.2, 0.2]} c={chair} />
    <Cyl p={[0, 0.4, 1.15]} rt={0.14} rb={0.22} h={0.8} c="#64748b" />
  </group>
);

// ---------------------------------------------------------------------------
// 1. TOWN CENTER (Plaza, Fountain, Pickles Hero Statue, Benches)
// ---------------------------------------------------------------------------

const PicklesHeroStatue: React.FC<{ p: V3; cityName: string }> = ({ p, cityName }) => (
  <group position={p}>
    {/* Pedestal */}
    <Box p={[0, 0.6, 0]} s={[9.5, 1.2, 7.5]} c="#334155" shadow />
    <Box p={[0, 2.2, 0]} s={[7.6, 2.2, 5.8]} c="#1e293b" shadow />
    <SignBoard p={[0, 2.45, 2.95]} w={6.4} h={1.3} text={cityName} bg="#0f172a" fg="#facc15" fontSize={58} />
    <SignBoard p={[0, 1.45, 2.95]} w={5.6} h={0.65} text="PICKLES UNIVERSE" bg="#16a34a" fg="#ffffff" fontSize={36} />

    {/* Giant Blocky R6 Pickles Statue (scale ~2.2x) */}
    <group position={[0, 3.3, 0]} scale={2.1}>
      {/* Legs (dark denim) */}
      <Box p={[-0.52, 1.0, 0]} s={[0.92, 2.0, 0.96]} c="#1e3a8a" shadow />
      <Box p={[0.52, 1.0, 0]} s={[0.92, 2.0, 0.96]} c="#1e3a8a" shadow />
      {/* Green sneakers */}
      <Box p={[-0.52, 0.2, 0.1]} s={[0.98, 0.42, 1.2]} c="#22c55e" />
      <Box p={[0.52, 0.2, 0.1]} s={[0.98, 0.42, 1.2]} c="#22c55e" />
      {/* Torso (lime-green & white jacket) */}
      <Box p={[0, 3.0, 0]} s={[2.0, 2.0, 1.04]} c="#84cc16" shadow />
      <Box p={[0, 3.0, 0.54]} s={[0.62, 1.92, 0.08]} c="#f8fafc" />
      {/* Raised heroic arms */}
      <Box p={[-1.48, 3.65, 0.2]} r={[0, 0, 0.45]} s={[0.88, 2.0, 0.88]} c="#84cc16" shadow />
      <Box p={[1.48, 3.65, 0.2]} r={[0, 0, -0.45]} s={[0.88, 2.0, 0.88]} c="#84cc16" shadow />
      {/* Hands */}
      <Box p={[-1.9, 4.55, 0.2]} r={[0, 0, 0.45]} s={[0.78, 0.5, 0.78]} c="#fcd3a1" />
      <Box p={[1.9, 4.55, 0.2]} r={[0, 0, -0.45]} s={[0.78, 0.5, 0.78]} c="#fcd3a1" />
      {/* Head */}
      <Box p={[0, 4.65, 0]} s={[1.35, 1.35, 1.35]} c="#fcd3a1" shadow />
      {/* Shades / Eyes */}
      <Box p={[-0.28, 4.72, 0.7]} s={[0.38, 0.22, 0.08]} c="#0f172a" />
      <Box p={[0.28, 4.72, 0.7]} s={[0.38, 0.22, 0.08]} c="#0f172a" />
      <Box p={[0, 4.75, 0.7]} s={[0.22, 0.08, 0.08]} c="#0f172a" />
      {/* Spiky dark-brown hair */}
      <Box p={[0, 5.42, 0]} s={[1.48, 0.55, 1.48]} c="#451a03" />
      <Box p={[-0.45, 5.82, 0.25]} r={[0.2, 0, 0.3]} s={[0.55, 0.65, 0.55]} c="#451a03" />
      <Box p={[0.45, 5.82, 0.25]} r={[0.2, 0, -0.3]} s={[0.55, 0.65, 0.55]} c="#451a03" />
      <Box p={[0, 5.95, 0]} s={[0.62, 0.75, 0.62]} c="#451a03" />
      {/* Gold Crown */}
      <Cyl p={[0, 6.38, 0]} rt={0.72} rb={0.58} h={0.48} c="#facc15" e="#eab308" ei={0.4} />
    </group>
  </group>
);

export const TownCenterPlaza: React.FC<{ cityName: string }> = ({ cityName }) => {
  const tileTex = studTex('#475569', '#334155', 14, 14);
  return (
    <group position={[0, 0, 0]}>
      {/* Central octagonal/square stone plaza */}
      <Box p={[0, 0.14, 0]} s={[40, 0.28, 44]} map={tileTex} />
      <Box p={[0, 0.29, 0]} s={[34, 0.06, 38]} c="#64748b" />

      {/* Pickles Statue at north-center of plaza */}
      <PicklesHeroStatue p={[0, 0.3, -6]} cityName={cityName} />

      {/* Glowing Cyan Fountain at south-center of plaza */}
      <group position={[0, 0.3, 12]}>
        <Cyl p={[0, 0.45, 0]} rt={6.5} rb={7.0} h={0.9} c="#cbd5e1" shadow />
        <Cyl p={[0, 0.72, 0]} rt={5.9} rb={5.9} h={0.45} c="#0ea5e9" e="#38bdf8" ei={0.75} />
        <Cyl p={[0, 1.8, 0]} rt={1.4} rb={1.8} h={2.2} c="#e2e8f0" />
        <Cyl p={[0, 2.75, 0]} rt={2.9} rb={2.2} h={0.55} c="#cbd5e1" />
        <Cyl p={[0, 3.05, 0]} rt={2.5} rb={2.5} h={0.12} c="#38bdf8" e="#7dd3fc" ei={0.85} />
        <Cyl p={[0, 4.1, 0]} rt={0.45} rb={0.75} h={2.2} c="#7dd3fc" e="#38bdf8" ei={0.9} />
      </group>

      {/* Plaza benches & planters */}
      {[-12, 12].map((x) =>
        [-10, 4, 15].map((z) => (
          <group key={`${x}:${z}`} position={[x, 0.32, z]}>
            <Box p={[0, 0.55, 0]} s={[3.2, 0.25, 1.1]} c="#92400e" />
            <Box p={[0, 1.05, -0.45]} s={[3.2, 0.75, 0.2]} c="#78350f" />
            <Box p={[-1.3, 0.25, 0]} s={[0.25, 0.5, 1.0]} c="#1e293b" />
            <Box p={[1.3, 0.25, 0]} s={[0.25, 0.5, 1.0]} c="#1e293b" />
          </group>
        ))
      )}

      {/* Corner trees in plaza */}
      {[
        [-15, 0.3, -17],
        [15, 0.3, -17],
        [-15, 0.3, 17],
        [15, 0.3, 17],
      ].map((pos, i) => (
        <RoundTree key={i} p={pos as V3} scale={0.9} />
      ))}

      {/* City Information Board */}
      <group position={[-15, 0.3, 8]} rotation={[0, 0.5, 0]}>
        <Box p={[0, 1.6, 0]} s={[4.4, 2.6, 0.3]} c="#1e293b" />
        <SignBoard p={[0, 1.7, 0.18]} w={4.0} h={2.0} text={`${cityName} MAP`} bg="#0f172a" fg="#38bdf8" fontSize={44} />
        <Box p={[-1.8, 0.6, 0]} s={[0.3, 1.2, 0.3]} c="#475569" />
        <Box p={[1.8, 0.6, 0]} s={[0.3, 1.2, 0.3]} c="#475569" />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// 2. MAYOR'S OFFICE (Art-Deco Skyscraper + Reception, Office, Meeting Room)
// ---------------------------------------------------------------------------

export const MayorsOffice: React.FC<{ p: V3; cityName: string }> = ({ p, cityName }) => {
  const stoneTex = tileTex('#475569', '#334155', 10, 12);
  const trim = '#E2E8F0';
  return (
    <group position={p}>
      {/* Foundation & Grand Steps */}
      <Box p={[0, 0.4, 2]} s={[38, 0.8, 24]} c="#94A3B8" receive />
      <Box p={[0, 0.45, 13.5]} s={[16, 0.9, 3.2]} c="#CBD5E1" />
      <Box p={[0, 0.9, 12.2]} s={[14, 0.6, 2.2]} c="#E2E8F0" />

      {/* Side Wings with real framed Windows & Corner Trims */}
      {[-12.5, 12.5].map((x) => (
        <group key={x} position={[x, 0, -1]}>
          <Box p={[0, 7.8, -1]} s={[12, 15, 14]} map={stoneTex} shadow />
          <Box p={[0, 15.5, -1]} s={[12.8, 0.7, 14.8]} c={trim} />
          <Box p={[-5.9, 7.8, 6.0]} s={[0.4, 15, 0.4]} c={trim} />
          <Box p={[5.9, 7.8, 6.0]} s={[0.4, 15, 0.4]} c={trim} />
          {[3.6, 8.0, 12.2].map((y) => (
            <React.Fragment key={y}>
              <Window p={[-3.0, y, 6.05]} w={2.4} h={2.2} trim={trim} night />
              <Window p={[3.0, y, 6.05]} w={2.4} h={2.2} trim={trim} night />
            </React.Fragment>
          ))}
        </group>
      ))}

      {/* Central Skyscraper Tower (open-front lobby & 2nd floor mayor office) */}
      <Box p={[0, 18.5, -5.5]} s={[16, 36, 5]} map={stoneTex} shadow />
      <Box p={[-7.2, 18.5, 0]} s={[1.6, 36, 14]} map={stoneTex} shadow />
      <Box p={[7.2, 18.5, 0]} s={[1.6, 36, 14]} map={stoneTex} shadow />
      <Box p={[-7.9, 18.5, 6.9]} s={[0.45, 36, 0.45]} c={trim} />
      <Box p={[7.9, 18.5, 6.9]} s={[0.45, 36, 0.45]} c={trim} />
      {/* Interior Floor Slabs */}
      <Box p={[0, 0.85, 0]} s={[14.4, 0.3, 13]} map={tileTex('#F1F5F9', '#CBD5E1', 6, 6)} />
      <Box p={[0, 6.4, 0]} s={[14.4, 0.4, 13]} c="#CBD5E1" />
      <Box p={[0, 12.6, 0]} s={[14.4, 0.4, 13]} c="#CBD5E1" />
      {/* Upper Tower + Crown */}
      <Box p={[0, 25, 0]} s={[15.8, 23, 13.8]} map={stoneTex} shadow />
      <Box p={[0, 36.8, 0]} s={[16.4, 0.7, 14.4]} c={trim} />
      <Box p={[0, 40.2, -1]} s={[11.2, 6.6, 10.2]} c="#334155" shadow />
      <Cyl p={[0, 46.2, -1]} rt={0.18} rb={0.45} h={6} c="#CBD5E1" />
      {/* Upper Tower Windows */}
      {[16.5, 21.0].map((y) =>
        [-4.2, 0, 4.2].map((wx) => <Window key={`${y}:${wx}`} p={[wx, y, 6.92]} w={2.4} h={2.2} trim={trim} night />)
      )}

      {/* Vertical glowing accent strips */}
      {[-6.2, 6.2].map((x) => (
        <Box key={x} p={[x, 22, 7.0]} s={[0.42, 22, 0.16]} c="#FEF9C3" e="#FACC15" ei={0.85} />
      ))}

      {/* Glowing Crown & MAYOR'S OFFICE Sign */}
      <Cyl p={[0, 35.0, 6.2]} rt={2.8} rb={2.1} h={2.0} c="#FACC15" e="#EAB308" ei={0.6} />
      <SignBoard p={[0, 30.2, 7.05]} w={11.5} h={3.0} text="MAYOR'S OFFICE" bg="#0F172A" fg="#FEF08A" fontSize={50} />
      <SignBoard p={[0, 26.8, 7.05]} w={9.2} h={1.5} text={cityName} bg="#16A34A" fg="#FFFFFF" fontSize={44} />

      {/* Front Pillars & Glass */}
      <GlassPane p={[-4.5, 3.6, 6.8]} s={[4.2, 5.2, 0.14]} c="#BAE6FD" opacity={0.28} />
      <GlassPane p={[4.5, 3.6, 6.8]} s={[4.2, 5.2, 0.14]} c="#BAE6FD" opacity={0.28} />
      <GlassPane p={[0, 9.5, 6.8]} s={[12.8, 5.2, 0.14]} c="#BAE6FD" opacity={0.26} />
      <Flagpole p={[-18, 0.8, 10]} t={0} />
      <Flagpole p={[18, 0.8, 10]} t={0} />

      {/* Interior: Ground Floor Reception + Potted Plants + Sofas */}
      <DeskSet p={[0, 1.0, 1.0]} top="#78350F" />
      <Box p={[-4.8, 1.6, -1.5]} s={[3.0, 1.2, 1.4]} c="#DC2626" />
      <Box p={[4.8, 1.6, -1.5]} s={[3.0, 1.2, 1.4]} c="#DC2626" />
      <DeskSet p={[0, 6.6, -0.5]} top="#451A03" chair="#EAB308" />
    </group>
  );
};

// ---------------------------------------------------------------------------
// 3. POLICE STATION (Helipad, Reception, Jail Cells, Interrogation, Garage)
// ---------------------------------------------------------------------------

export const PoliceStation: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => {
  const wallTex = tileTex('#334155', '#1E293B', 8, 4);
  const floorTex = tileTex('#CBD5E1', '#94A3B8', 8, 6);
  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0.25, 0]} s={[28, 0.5, 22]} c="#CBD5E1" receive />
      <Box p={[0, 0.52, 0]} s={[25, 0.1, 19]} map={floorTex} />
      <Box p={[0, 5.2, -9.5]} s={[26, 10, 1.2]} map={wallTex} shadow />
      <Box p={[-12.5, 5.2, 0]} s={[1.2, 10, 20]} map={wallTex} shadow />
      <Box p={[12.5, 5.2, 0]} s={[1.2, 10, 20]} map={wallTex} shadow />
      {/* Corner trims & roof cornice */}
      {[-12.9, 12.9].map((x) => (
        <Box key={x} p={[x, 5.2, 9.8]} s={[0.45, 10, 0.45]} c="#94A3B8" />
      ))}
      <Box p={[0, 10.4, 0]} s={[27.6, 0.9, 21.6]} c="#1E293B" shadow />
      <Box p={[0, 10.9, 10.6]} s={[27.8, 0.35, 0.35]} c="#38BDF8" />
      <Helipad p={[0, 10.95, -1]} />

      {/* Front facade with framed side windows & wide glass lobby */}
      <Box p={[-9.5, 5.2, 9.5]} s={[6, 10, 1]} map={wallTex} />
      <Box p={[9.5, 5.2, 9.5]} s={[6, 10, 1]} map={wallTex} />
      <Box p={[0, 8.6, 9.5]} s={[14, 3.2, 1]} c="#1E293B" />
      <Window p={[-9.5, 4.5, 10.05]} w={2.8} h={3.0} trim="#CBD5E1" night />
      <Window p={[9.5, 4.5, 10.05]} w={2.8} h={3.0} trim="#CBD5E1" night />
      <GlassPane p={[0, 4.0, 9.5]} s={[13, 6.4, 0.14]} c="#7DD3FC" opacity={0.28} />

      <SignBoard p={[0, 8.6, 10.1]} w={11} h={2.2} text="POLICE" bg="#0F172A" fg="#38BDF8" fontSize={64} />
      <Box p={[-6.2, 8.6, 10.1]} s={[1.2, 1.2, 0.3]} c="#2563EB" e="#3B82F6" ei={0.85} />
      <Box p={[6.2, 8.6, 10.1]} s={[1.2, 1.2, 0.3]} c="#DC2626" e="#EF4444" ei={0.85} />

      {/* Interior: Reception Desk + Jail Cells + Interrogation */}
      <DeskSet p={[0, 0.55, 3.5]} top="#1E3A8A" />
      <Box p={[-7.5, 3.2, -5.0]} s={[0.4, 5.4, 8]} c="#64748B" />
      <MetalFence p={[-7.5, 0.55, -1.0]} length={7.5} h={5.0} />
      <Box p={[-9.8, 1.2, -6.5]} s={[3.2, 0.8, 1.8]} c="#94A3B8" />
      <Box p={[7.5, 1.4, -4.5]} s={[3.4, 0.25, 2.0]} c="#475569" />
      <Box p={[7.5, 0.7, -4.5]} s={[2.6, 1.3, 1.4]} c="#334155" />

      {/* Side Vehicle Garage */}
      <Box p={[-16.5, 3.8, -2]} s={[7, 7.6, 14]} map={wallTex} shadow />
      <Box p={[-16.5, 7.8, -2]} s={[7.4, 0.6, 14.4]} c="#1E293B" />
      <Box p={[-16.5, 3.2, 5.05]} s={[5.2, 5.4, 0.2]} c="#94A3B8" />
    </group>
  );
};

// ---------------------------------------------------------------------------
// 4. HOSPITAL (Modern Medical Center, Red Cross, ER & Patient Rooms)
// ---------------------------------------------------------------------------

export const HospitalBuilding: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => {
  const wallTex = tileTex('#F8FAFC', '#E2E8F0', 10, 5);
  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0.25, 0]} s={[30, 0.5, 22]} c="#CBD5E1" receive />
      <Box p={[0, 6.2, -9.5]} s={[28, 12, 1.2]} map={wallTex} shadow />
      <Box p={[-13.5, 6.2, 0]} s={[1.2, 12, 20]} map={wallTex} shadow />
      <Box p={[13.5, 6.2, 0]} s={[1.2, 12, 20]} map={wallTex} shadow />
      <Box p={[0, 6.2, 0]} s={[26.5, 0.4, 19]} c="#E2E8F0" />
      <Box p={[0, 12.4, 0]} s={[29.4, 0.8, 21.4]} c="#94A3B8" shadow />
      {/* Rooftop AC units */}
      <Box p={[-6, 13.4, -2]} s={[3.2, 1.4, 2.4]} c="#CBD5E1" />
      <Box p={[6, 13.4, -2]} s={[3.2, 1.4, 2.4]} c="#CBD5E1" />

      {/* Front facade with framed windows */}
      <Box p={[-10, 6.2, 9.5]} s={[7, 12, 1]} map={wallTex} />
      <Box p={[10, 6.2, 9.5]} s={[7, 12, 1]} map={wallTex} />
      <Box p={[0, 10.2, 9.5]} s={[14, 4.0, 1]} map={wallTex} />
      <Window p={[-10, 3.6, 10.05]} w={3.2} h={2.6} trim="#94A3B8" night />
      <Window p={[-10, 8.6, 10.05]} w={3.2} h={2.6} trim="#94A3B8" night />
      <Window p={[10, 3.6, 10.05]} w={3.2} h={2.6} trim="#94A3B8" night />
      <Window p={[10, 8.6, 10.05]} w={3.2} h={2.6} trim="#94A3B8" night />
      <GlassPane p={[0, 4.4, 9.5]} s={[13, 7.6, 0.14]} c="#BAE6FD" opacity={0.28} />

      <Box p={[-4.5, 10.2, 10.1]} s={[0.8, 2.4, 0.3]} c="#DC2626" e="#EF4444" ei={0.85} />
      <Box p={[-4.5, 10.2, 10.1]} s={[2.4, 0.8, 0.3]} c="#DC2626" e="#EF4444" ei={0.85} />
      <SignBoard p={[2.2, 10.2, 10.1]} w={9.5} h={2.2} text="HOSPITAL" bg="#0F172A" fg="#F8FAFC" fontSize={58} />

      <Box p={[-10, 4.6, 12.5]} s={[7.5, 0.5, 5.5]} c="#E2E8F0" />
      <Box p={[-13.2, 2.3, 14.8]} s={[0.5, 4.6, 0.5]} c="#94A3B8" />

      <DeskSet p={[0, 0.5, 3.8]} top="#38BDF8" />
      {[-7.5, 7.5].map((x) => (
        <group key={x} position={[x, 0.5, -4.5]}>
          <Box p={[0, 0.65, 0]} s={[3.2, 0.7, 5.2]} c="#F8FAFC" />
          <Box p={[0, 1.05, -1.8]} s={[2.4, 0.35, 1.1]} c="#38BDF8" />
        </group>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------
// 5. SCHOOL (Brick Building, Clock, Flagpole, Basketball Court, Classroom)
// ---------------------------------------------------------------------------

export const PicklesSchool: React.FC<{ p: V3; r?: V3; cityName: string }> = ({ p, r, cityName }) => {
  const bTex = brickTex('#b45309', '#78350f', 8, 4);
  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0.2, 0]} s={[30, 0.4, 24]} c="#cbd5e1" receive />
      {/* Main brick walls */}
      <Box p={[0, 5.2, -9.5]} s={[28, 10, 1.2]} map={bTex} shadow />
      <Box p={[-13.5, 5.2, 0]} s={[1.2, 10, 20]} map={bTex} shadow />
      <Box p={[13.5, 5.2, 0]} s={[1.2, 10, 20]} map={bTex} shadow />
      <Box p={[0, 10.4, 0]} s={[29, 0.8, 21]} c="#78350f" shadow />

      {/* Front brick piers + large glass windows */}
      <Box p={[-10, 5.2, 9.5]} s={[7, 10, 1]} map={bTex} />
      <Box p={[10, 5.2, 9.5]} s={[7, 10, 1]} map={bTex} />
      <Box p={[0, 8.8, 9.5]} s={[14, 3.2, 1]} map={bTex} />
      <GlassPane p={[0, 4.0, 9.5]} s={[13, 6.4, 0.14]} c="#bae6fd" opacity={0.3} />

      {/* Clock Tower Pediment & Sign */}
      <Box p={[0, 12.2, 8.6]} s={[6.2, 3.6, 2.2]} map={bTex} />
      <Cyl p={[0, 12.3, 9.75]} r={[Math.PI / 2, 0, 0]} rt={1.25} rb={1.25} h={0.25} c="#f8fafc" />
      <Box p={[0, 12.6, 9.92]} s={[0.14, 0.8, 0.08]} c="#0f172a" />
      <Box p={[0.35, 12.3, 9.92]} s={[0.7, 0.14, 0.08]} c="#0f172a" />
      <SignBoard p={[0, 8.7, 10.15]} w={12} h={2.0} text={`${cityName} SCHOOL`} bg="#1e293b" fg="#facc15" fontSize={42} />

      {/* Interior Classroom: Chalkboard + Student Desks */}
      <Box p={[0, 4.2, -8.7]} s={[10, 3.6, 0.25]} c="#14532d" />
      <DeskSet p={[0, 0.5, -5.2]} top="#92400e" />
      {[-5.5, 0, 5.5].map((x) =>
        [-1.0, 2.5].map((z) => (
          <Box key={`${x}:${z}`} p={[x, 1.3, z]} s={[2.2, 1.1, 1.4]} c="#d97706" />
        ))
      )}

      {/* Outdoor Basketball Court (right side) */}
      <group position={[22, 0.22, 2]}>
        <Box p={[0, 0, 0]} s={[14, 0.12, 18]} c="#15803d" receive />
        <Box p={[0, 0.08, 0]} s={[12.8, 0.04, 16.8]} c="#16a34a" />
        <Box p={[0, 0.11, 0]} s={[12.8, 0.04, 0.22]} c="#f8fafc" />
        {[-7.8, 7.8].map((z) => (
          <group key={z} position={[0, 0, z]}>
            <Cyl p={[0, 2.4, 0]} rt={0.18} rb={0.18} h={4.8} c="#334155" />
            <Box p={[0, 4.4, z > 0 ? -0.4 : 0.4]} s={[2.4, 1.6, 0.15]} c="#f8fafc" />
          </group>
        ))}
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// 6. SHOPPING MALL (Billboards, Helipad, Food Court / Shops Interior)
// ---------------------------------------------------------------------------

export const ShoppingMall: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => (
  <group position={p} rotation={r}>
    <Box p={[0, 0.25, 0]} s={[32, 0.5, 24]} c="#334155" receive />
    <Box p={[0, 6.2, -10.5]} s={[30, 12, 1.2]} c="#1e293b" shadow />
    <Box p={[-14.5, 6.2, 0]} s={[1.2, 12, 22]} c="#1e293b" shadow />
    <Box p={[14.5, 6.2, 0]} s={[1.2, 12, 22]} c="#1e293b" shadow />
    <Box p={[0, 12.4, 0]} s={[31, 0.8, 23]} c="#0f172a" shadow />
    <Helipad p={[0, 12.85, 0]} />

    {/* Front glass & neon billboard panels */}
    <GlassPane p={[0, 4.4, 10.5]} s={[14, 7.6, 0.15]} c="#e0f2fe" opacity={0.34} />
    <SignBoard p={[0, 10.0, 11.0]} w={11} h={2.6} text="MALL" bg="#0f172a" fg="#facc15" fontSize={72} />
    <Box p={[-10.5, 5.5, 11.0]} s={[5.2, 7.5, 0.25]} c="#ec4899" e="#f472b6" ei={0.45} />
    <Box p={[10.5, 5.5, 11.0]} s={[5.2, 7.5, 0.25]} c="#8b5cf6" e="#a78bfa" ei={0.45} />

    {/* Interior: Shop counters */}
    <Box p={[-7.5, 1.5, -4]} s={[6, 2.2, 2]} c="#f472b6" />
    <Box p={[7.5, 1.5, -4]} s={[6, 2.2, 2]} c="#38bdf8" />
    <Box p={[0, 1.4, 2]} s={[4, 0.8, 4]} c="#facc15" />
  </group>
);

// ---------------------------------------------------------------------------
// 7. LOCAL MARKET (RoMart, Striped Awnings, Produce Stalls)
// ---------------------------------------------------------------------------

export const LocalMarket: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => (
  <group position={p} rotation={r}>
    <Box p={[0, 0.2, 0]} s={[22, 0.4, 16]} c="#94a3b8" receive />
    <Box p={[0, 4.2, 0]} s={[18, 7.6, 12]} c="#e2e8f0" shadow />
    <Box p={[0, 8.2, 0]} s={[19, 0.6, 13]} c="#334155" />
    <SignBoard p={[0, 6.8, 6.2]} w={10} h={1.8} text="ROMART MARKET" bg="#dc2626" fg="#ffffff" fontSize={46} />
    {/* Striped awnings */}
    {[-6, 0, 6].map((x, idx) => (
      <Box key={x} p={[x, 3.8, 7.2]} r={[0.35, 0, 0]} s={[5.4, 0.25, 2.8]} c={idx % 2 === 0 ? '#ef4444' : '#2563eb'} />
    ))}
    {/* Outdoor fruit crates */}
    {[-5.5, -2.5, 2.5, 5.5].map((x, idx) => (
      <group key={x} position={[x, 0.4, 7.5]}>
        <Box p={[0, 0.6, 0]} s={[2.2, 1.0, 1.4]} c="#92400e" />
        <Ball p={[0, 1.25, 0]} rad={0.45} c={idx % 2 === 0 ? '#facc15' : '#22c55e'} />
      </group>
    ))}
  </group>
);

// ---------------------------------------------------------------------------
// 8. PRISON & INDUSTRIAL ZONE (Watchtowers, Fences, Cells, Factories)
// ---------------------------------------------------------------------------

export const PrisonAndIndustrial: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    {/* Prison complex (North half) */}
    <group position={[0, 0, -18]}>
      <Box p={[0, 0.2, 0]} s={[36, 0.4, 30]} c="#475569" receive />
      <Box p={[0, 5.0, -5]} s={[22, 9.6, 12]} c="#334155" shadow />
      <SignBoard p={[0, 8.2, 1.2]} w={9.5} h={2.0} text="PRISON" bg="#0f172a" fg="#ef4444" fontSize={58} />
      {/* Guard watchtowers */}
      {[
        [-16, 0, -13],
        [16, 0, -13],
        [-16, 0, 13],
        [16, 0, 13],
      ].map((tp, i) => (
        <group key={i} position={tp as V3}>
          <Box p={[0, 6.5, 0]} s={[3.2, 13, 3.2]} c="#64748b" shadow />
          <Box p={[0, 14.0, 0]} s={[4.6, 2.6, 4.6]} c="#1e293b" />
          <Box p={[0, 15.6, 0]} s={[5.2, 0.6, 5.2]} c="#0f172a" />
        </group>
      ))}
      <MetalFence p={[0, 0.4, 14.5]} length={32} h={4.5} />
    </group>

    {/* Industrial Zone (South half) */}
    <group position={[0, 0, 26]}>
      <Box p={[0, 0.2, 0]} s={[38, 0.4, 32]} c="#334155" receive />
      {/* Factory with smokestacks */}
      <Box p={[-6, 5.5, -2]} s={[20, 11, 16]} c="#475569" shadow />
      <Box p={[10, 4.5, 2]} s={[12, 9, 14]} c="#64748b" shadow />
      {[-11, -6, -1].map((x) => (
        <group key={x} position={[x, 11, -4]}>
          <Cyl p={[0, 5.5, 0]} rt={1.1} rb={1.5} h={11} c="#334155" shadow />
          <Ball p={[0, 12.2, 0]} rad={1.8} c="#94a3b8" />
        </group>
      ))}
      <SignBoard p={[-6, 9.2, 6.2]} w={10} h={1.8} text="INDUSTRIAL ZONE" bg="#facc15" fg="#0f172a" fontSize={42} />
    </group>
  </group>
);

// ---------------------------------------------------------------------------
// 9. FIRE STATION, GAS STATION & AIRPORT / HELIPAD
// ---------------------------------------------------------------------------

export const FireStation: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => {
  const bTex = brickTex('#dc2626', '#7f1d1d', 6, 3);
  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0.2, 0]} s={[22, 0.4, 16]} c="#64748b" receive />
      <Box p={[0, 4.8, 0]} s={[18, 9.2, 12]} map={bTex} shadow />
      <Box p={[0, 9.7, 0]} s={[19, 0.6, 13]} c="#1e293b" />
      <SignBoard p={[0, 8.0, 6.2]} w={10} h={1.8} text="FIRE STATION" bg="#0f172a" fg="#ef4444" fontSize={48} />
      <Box p={[-4.2, 2.8, 6.05]} s={[5.2, 5.2, 0.2]} c="#94a3b8" />
      <Box p={[4.2, 2.8, 6.05]} s={[5.2, 5.2, 0.2]} c="#94a3b8" />
    </group>
  );
};

export const GasStation: React.FC<{ p: V3; r?: V3 }> = ({ p, r }) => (
  <group position={p} rotation={r}>
    <Box p={[0, 0.15, 0]} s={[22, 0.3, 18]} c="#475569" receive />
    {/* Convenience Store */}
    <Box p={[0, 3.2, -5.2]} s={[16, 6.0, 6.5]} c="#f8fafc" shadow />
    <SignBoard p={[0, 5.2, -1.8]} w={10} h={1.5} text="GAS & MART" bg="#16a34a" fg="#ffffff" fontSize={48} />
    {/* Fuel Canopy */}
    <Box p={[0, 5.4, 3.2]} s={[16, 0.8, 7.5]} c="#ef4444" shadow />
    {[-6, 6].map((x) => (
      <Cyl key={x} p={[x, 2.7, 3.2]} rt={0.35} rb={0.35} h={5.4} c="#cbd5e1" />
    ))}
    {/* Fuel pumps */}
    {[-3, 3].map((x) => (
      <Box key={x} p={[x, 1.3, 3.2]} s={[1.2, 2.2, 1.0]} c="#facc15" />
    ))}
  </group>
);

export const AirportTerminal: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    {/* Runway */}
    <Box p={[14, 0.08, 0]} s={[14, 0.16, 56]} c="#1e293b" receive />
    {Array.from({ length: 8 }, (_, i) => -22 + i * 6.2).map((z) => (
      <Box key={z} p={[14, 0.18, z]} s={[0.6, 0.04, 3.0]} c="#f8fafc" />
    ))}
    {/* Terminal + Control Tower */}
    <Box p={[-8, 4.2, 4]} s={[16, 8.0, 14]} c="#cbd5e1" shadow />
    <GlassPane p={[-8, 4.0, 11.05]} s={[12, 5.2, 0.14]} c="#38bdf8" opacity={0.35} />
    <SignBoard p={[-8, 7.2, 11.2]} w={11} h={1.8} text="AIRPORT" bg="#0f172a" fg="#38bdf8" fontSize={54} />
    <Cyl p={[-12, 8, -10]} rt={1.8} rb={2.2} h={16} c="#94a3b8" shadow />
    <Cyl p={[-12, 17, -10]} rt={3.4} rb={2.6} h={2.6} c="#38bdf8" />
    <Helipad p={[-8, 0.1, -20]} />
    {/* Parked small airplane */}
    <group position={[14, 1.6, 10]}>
      <Box p={[0, 0, 0]} s={[2.2, 2.0, 9.5]} c="#f8fafc" shadow />
      <Box p={[0, 0.2, 0.5]} s={[11, 0.35, 2.2]} c="#38bdf8" />
      <Box p={[0, 1.4, -4.0]} s={[0.35, 2.2, 1.6]} c="#ef4444" />
    </group>
  </group>
);

// ---------------------------------------------------------------------------
// 10. CITY PARK (Lake, Trees, Playground, Benches) & RESIDENTIAL HOUSES
// ---------------------------------------------------------------------------

export const CityPark: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.12, 0]} s={[46, 0.24, 32]} c="#22c55e" receive />
    {/* Lake */}
    <Cyl p={[8, 0.26, 0]} rt={9.5} rb={9.5} h={0.12} c="#0ea5e9" e="#0284c7" ei={0.2} />
    {/* Bridge / path */}
    <Box p={[-8, 0.26, 0]} s={[16, 0.1, 3.2]} c="#d6d3d1" />
    {/* Playground slide tower */}
    <group position={[-12, 0.25, -4]}>
      <Box p={[0, 2.2, 0]} s={[3.2, 4.4, 3.2]} c="#f59e0b" />
      <Box p={[0, 4.8, 0]} s={[3.8, 1.0, 3.8]} c="#ef4444" />
      <Box p={[2.8, 1.6, 0]} r={[0, 0, -0.55]} s={[4.2, 0.3, 1.4]} c="#38bdf8" />
    </group>
    {[
      [-18, 0.2, -11],
      [-18, 0.2, 10],
      [18, 0.2, -11],
      [18, 0.2, 11],
      [-4, 0.2, 11],
    ].map((tp, i) => (
      <RoundTree key={i} p={tp as V3} />
    ))}
    <PicketFence p={[0, 0.25, -15.5]} length={44} />
  </group>
);

export const ResidentialHouse: React.FC<{ p: V3; r?: V3; wall?: string; roof?: string }> = ({
  p,
  r,
  wall = '#3b82f6',
  roof = '#1e293b',
}) => (
  <group position={p} rotation={r}>
    <Box p={[0, 0.15, 0]} s={[16, 0.3, 16]} c="#4ade80" receive />
    <Box p={[0, 3.2, 0]} s={[11, 6.0, 10]} c={wall} shadow />
    <Box p={[0, 6.8, 0]} s={[12.4, 1.4, 11.4]} c={roof} shadow />
    <Box p={[0, 2.2, 5.05]} s={[2.2, 4.0, 0.2]} c="#78350f" />
    <GlassPane p={[-3.2, 3.5, 5.05]} s={[2.4, 2.0, 0.15]} c="#bae6fd" opacity={0.5} />
    <GlassPane p={[3.2, 3.5, 5.05]} s={[2.4, 2.0, 0.15]} c="#bae6fd" opacity={0.5} />
    <Bush p={[-5.5, 0.3, 6.2]} flowers="#f43f5e" />
    <Bush p={[5.5, 0.3, 6.2]} flowers="#facc15" />
  </group>
);

export const CityEntranceGate: React.FC<{ p: V3; cityName: string }> = ({ p, cityName }) => (
  <group position={p}>
    <Box p={[-11, 5.5, 0]} s={[2.4, 11, 2.4]} c="#1e293b" shadow />
    <Box p={[11, 5.5, 0]} s={[2.4, 11, 2.4]} c="#1e293b" shadow />
    <Box p={[0, 10.2, 0]} s={[24.4, 2.8, 2.0]} c="#0f172a" shadow />
    <SignBoard p={[0, 10.2, 1.1]} w={21} h={2.2} text={`WELCOME TO ${cityName}`} bg="#0f172a" fg="#facc15" fontSize={44} />
  </group>
);
