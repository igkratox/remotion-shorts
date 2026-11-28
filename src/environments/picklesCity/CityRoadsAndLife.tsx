import React from 'react';
import { Ball, Box, Cyl, studTex, V3 } from '../kit';
import { BlockTree, BusStop, Car, Hydrant, PineTree, RoundTree, SchoolBus, StopSign, StreetLamp, StreetSign, TrafficLight, TrashCan } from '../town/props';

// ---------------------------------------------------------------------------
// Connected Road Network (Main Ave, Ring Boulevard, Secondary Streets)
// ---------------------------------------------------------------------------

export const CityRoads: React.FC = () => {
  const roadTex = studTex('#334155', '#1E293B', 40, 4);
  const walkTex = studTex('#CBD5E1', '#94A3B8', 24, 2);

  return (
    <group>
      {/* North-South Grand Avenue (x = 0) */}
      <Box p={[0, 0.04, 14]} s={[14, 0.08, 232]} map={roadTex} receive />
      {/* East-West Central Avenue (z = 0) */}
      <Box p={[0, 0.05, 0]} s={[250, 0.08, 14]} map={roadTex} receive />

      {/* Inner Ring Roads around Town Center & Major Districts */}
      <Box p={[0, 0.045, -42]} s={[230, 0.08, 11]} map={roadTex} receive />
      <Box p={[0, 0.045, 42]} s={[200, 0.08, 11]} map={roadTex} receive />
      <Box p={[0, 0.045, 86]} s={[180, 0.08, 10]} map={roadTex} receive />
      <Box p={[-36, 0.045, 16]} s={[11, 0.08, 175]} map={roadTex} receive />
      <Box p={[36, 0.045, 16]} s={[11, 0.08, 175]} map={roadTex} receive />
      <Box p={[-82, 0.045, -18]} s={[10, 0.08, 140]} map={roadTex} receive />
      <Box p={[84, 0.045, -12]} s={[10, 0.08, 150]} map={roadTex} receive />

      {/* Raised Sidewalks & Curbs along Central Cross */}
      {[-8.8, 8.8].map((o) => (
        <React.Fragment key={o}>
          <Box p={[o, 0.12, 72]} s={[3.4, 0.24, 86]} map={walkTex} receive />
          <Box p={[o, 0.12, -55]} s={[3.4, 0.24, 56]} map={walkTex} receive />
        </React.Fragment>
      ))}
      {[-8.8, 8.8].map((o) => (
        <React.Fragment key={`ew${o}`}>
          <Box p={[-62, 0.12, o]} s={[80, 0.24, 3.2]} map={walkTex} receive />
          <Box p={[62, 0.12, o]} s={[80, 0.24, 3.2]} map={walkTex} receive />
        </React.Fragment>
      ))}

      {/* Yellow Lane Dashes on Grand Avenues */}
      {Array.from({ length: 24 }, (_, i) => -96 + i * 9)
        .filter((v) => Math.abs(v) > 22)
        .map((v) => (
          <React.Fragment key={v}>
            <Box p={[0, 0.1, v]} s={[0.45, 0.03, 4.2]} c="#FACC15" />
            <Box p={[v, 0.1, 0]} s={[4.2, 0.03, 0.45]} c="#FACC15" />
          </React.Fragment>
        ))}

      {/* White Crosswalks around Town Center */}
      {[-24, 24].map((p) =>
        [-4.5, -2.2, 0, 2.2, 4.5].map((off) => (
          <React.Fragment key={`${p}:${off}`}>
            <Box p={[off, 0.1, p]} s={[1.1, 0.03, 3.6]} c="#F8FAFC" />
            <Box p={[p, 0.1, off]} s={[3.6, 0.03, 1.1]} c="#F8FAFC" />
          </React.Fragment>
        ))
      )}

      {/* Traffic Lights (with overhead arms), Street Signs, Hydrants, Trash Cans, Bus Stop */}
      <TrafficLight p={[8.2, 0.24, 22]} r={[0, Math.PI, 0]} lit="green" arm={5} />
      <TrafficLight p={[-8.2, 0.24, 22]} r={[0, 0, 0]} lit="red" arm={5} />
      <TrafficLight p={[8.2, 0.24, -22]} r={[0, -Math.PI / 2, 0]} lit="green" arm={5} />
      <TrafficLight p={[-8.2, 0.24, -22]} r={[0, Math.PI / 2, 0]} lit="red" arm={5} />
      <StreetSign p={[9.2, 0.24, 23]} a="PICKLES AVE" b="CENTER BLVD" />
      <StopSign p={[-9.2, 0.24, 48]} r={[0, -Math.PI / 2, 0]} />
      <BusStop p={[-9.4, 0.24, 34]} r={[0, Math.PI / 2, 0]} />
      <Hydrant p={[-8.2, 0.24, 14]} />
      <Hydrant p={[8.2, 0.24, -14]} />
      <TrashCan p={[-8.4, 0.24, 28]} />
      <TrashCan p={[8.4, 0.24, 28]} c="#1D4ED8" />

      {[-28, -14, 14, 28, 52, 74].map((z) => (
        <React.Fragment key={z}>
          <StreetLamp p={[-9.5, 0.24, z]} r={[0, Math.PI / 2, 0]} night />
          <StreetLamp p={[9.5, 0.24, z]} r={[0, -Math.PI / 2, 0]} night />
        </React.Fragment>
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------
// Stylized Roblox NPCs & Emergency/City Vehicles
// ---------------------------------------------------------------------------

const CityNPC: React.FC<{ p: V3; r?: V3; shirt?: string; pants?: string; hair?: string }> = ({
  p,
  r,
  shirt = '#3b82f6',
  pants = '#1e293b',
  hair = '#451a03',
}) => (
  <group position={p} rotation={r}>
    <Box p={[-0.25, 0.55, 0]} s={[0.42, 1.1, 0.44]} c={pants} />
    <Box p={[0.25, 0.55, 0]} s={[0.42, 1.1, 0.44]} c={pants} />
    <Box p={[0, 1.65, 0]} s={[0.95, 1.1, 0.52]} c={shirt} />
    <Box p={[-0.72, 1.65, 0]} s={[0.42, 1.05, 0.42]} c={shirt} />
    <Box p={[0.72, 1.65, 0]} s={[0.42, 1.05, 0.42]} c={shirt} />
    <Box p={[0, 2.55, 0]} s={[0.72, 0.72, 0.72]} c="#fcd3a1" />
    <Box p={[0, 2.95, 0]} s={[0.78, 0.25, 0.78]} c={hair} />
  </group>
);

const EmergencyVehicle: React.FC<{
  p: V3;
  r?: V3;
  type: 'police' | 'ambulance' | 'fire' | 'bus';
}> = ({ p, r, type }) => {
  const colors = {
    police: { body: '#0f172a', stripe: '#f8fafc', light: '#3b82f6' },
    ambulance: { body: '#f8fafc', stripe: '#ef4444', light: '#ef4444' },
    fire: { body: '#dc2626', stripe: '#facc15', light: '#ef4444' },
    bus: { body: '#eab308', stripe: '#1e293b', light: '#facc15' },
  }[type];

  const len = type === 'bus' || type === 'fire' ? 8.2 : 5.4;
  const h = type === 'bus' || type === 'fire' ? 2.6 : 1.7;

  return (
    <group position={p} rotation={r}>
      <Box p={[0, 0.8 + h / 2, 0]} s={[2.6, h, len]} c={colors.body} shadow />
      <Box p={[0, 1.2, 0]} s={[2.66, 0.35, len - 0.3]} c={colors.stripe} />
      <Box p={[0, 0.8 + h + 0.15, 0.4]} s={[1.4, 0.28, 0.5]} c={colors.light} e={colors.light} ei={0.8} />
      {[-len * 0.32, len * 0.32].map((z) =>
        [-1.3, 1.3].map((x) => <Cyl key={`${x}:${z}`} p={[x, 0.5, z]} r={[0, 0, Math.PI / 2]} rt={0.5} rb={0.5} h={0.35} c="#0f172a" />)
      )}
    </group>
  );
};

const Helicopter: React.FC<{ p: V3; r?: V3; c?: string }> = ({ p, r, c = '#1e293b' }) => (
  <group position={p} rotation={r}>
    <Box p={[0, 1.4, 0]} s={[2.4, 1.8, 5.2]} c={c} shadow />
    <Box p={[0, 1.6, -4.0]} s={[0.6, 0.6, 4.2]} c={c} />
    <Box p={[0, 2.6, 0]} s={[8.6, 0.14, 0.45]} c="#cbd5e1" />
    <Box p={[0, 2.6, 0]} s={[0.45, 0.14, 8.6]} c="#cbd5e1" />
    <Box p={[-1.1, 0.3, 0]} s={[0.2, 0.2, 4.4]} c="#94a3b8" />
    <Box p={[1.1, 0.3, 0]} s={[0.2, 0.2, 4.4]} c="#94a3b8" />
  </group>
);

export const CityLifeAndSkyline: React.FC<{ hideNpcs?: boolean }> = ({ hideNpcs = false }) => (
  <group>
    {/* Vehicles on roads & parked at stations */}
    <EmergencyVehicle p={[-32, 0.08, -14]} r={[0, 0.3, 0]} type="police" />
    <EmergencyVehicle p={[-40, 0.08, -8]} r={[0, -0.5, 0]} type="police" />
    <EmergencyVehicle p={[34, 0.08, -14]} r={[0, -0.4, 0]} type="ambulance" />
    <EmergencyVehicle p={[3, 0.08, 36]} type="bus" />
    <EmergencyVehicle p={[-58, 0.08, -52]} type="fire" />
    <Car p={[-3.5, 0.08, -32]} c="#ef4444" />
    <Car p={[3.5, 0.08, 62]} c="#3b82f6" />
    <Car p={[-22, 0.08, 0]} r={[0, Math.PI / 2, 0]} c="#22c55e" />
    <Car p={[24, 0.08, 42]} r={[0, Math.PI / 2, 0]} c="#facc15" />

    {/* Helicopters on Police & Mall Helipads */}
    <Helicopter p={[-56, 11.0, -19]} r={[0, 0.6, 0]} c="#0f172a" />
    <Helicopter p={[60, 13.0, 22]} r={[0, -0.5, 0]} c="#f8fafc" />

    {/* Walking Citizens, Police, Doctors, Students */}
    {!hideNpcs && (
      <>
        <CityNPC p={[-6, 0.3, 18]} shirt="#84cc16" />
        <CityNPC p={[6, 0.3, 16]} r={[0, 2.8, 0]} shirt="#f97316" />
        <CityNPC p={[-38, 0.25, -16]} r={[0, 1.2, 0]} shirt="#1d4ed8" />
        <CityNPC p={[38, 0.25, -16]} r={[0, -1.2, 0]} shirt="#f8fafc" />
        <CityNPC p={[-44, 0.2, 54]} shirt="#facc15" />
        <CityNPC p={[44, 0.2, 58]} shirt="#ec4899" />
      </>
    )}

    {/* Distant City Skyline Silhouettes (North Horizon) */}
    {[-95, -72, -48, -28, 28, 48, 72, 95].map((x, idx) => (
      <Box
        key={x}
        p={[x, 14 + (idx % 3) * 6, -118]}
        s={[12, 28 + (idx % 3) * 12, 12]}
        c={idx % 2 === 0 ? '#1e293b' : '#334155'}
      />
    ))}

    {/* Perimeter Pine & Block Trees */}
    {[-115, -80, -45, 45, 80, 115].map((x) => (
      <React.Fragment key={x}>
        <PineTree p={[x, 0, 118]} scale={1.3} />
        <BlockTree p={[x, 0, -108]} scale={1.1} />
      </React.Fragment>
    ))}
  </group>
);
