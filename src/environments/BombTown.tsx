// BombTown.tsx — a Roblox-style town sitting on a giant horizontal bomb.
// Put in: ~/roblox-remotion/src/environments/BombTown.tsx
// Self-contained: only react + react-three-fiber JSX primitives (Lambert, no shadows).
// Local origin = stage. Ground layer top is y = 0. Actors: x in [-6, 6], z in [-3, 5].
// Camera stands on +Z looking toward -Z (same as every other location).

import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { DoomBroadcast } from "../characters/VillainGear";

type V3 = [number, number, number];

const PI = Math.PI;

const Box: React.FC<{ p: V3; s: V3; c: string; emissive?: string; r?: V3 }> = ({ p, s, c, emissive, r }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]}>
    <boxGeometry args={s} />
    <meshLambertMaterial color={c} emissive={emissive ?? "#000000"} />
  </mesh>
);

// Cylinder lying along the X axis (bomb axis). +x end gets radiusPlus.
const XCyl: React.FC<{ p: V3; rMinus: number; rPlus: number; len: number; c: string; seg?: number }> = ({
  p, rMinus, rPlus, len, c, seg = 32,
}) => (
  <mesh position={p} rotation={[0, 0, -PI / 2]}>
    {/* CylinderGeometry(radiusTop, radiusBottom, height): top = +y -> +x after rotation */}
    <cylinderGeometry args={[rPlus, rMinus, len, seg]} />
    <meshLambertMaterial color={c} />
  </mesh>
);

// ---------------------------------------------------------------- THE BOMB
const BOMB_R = 22;
const BOMB_Y = -BOMB_R - 1; // top of bomb sits just under the ground layer

const Bomb: React.FC<{ rotted?: boolean }> = ({ rotted = false }) => {
  const green = rotted ? "#554936" : "#3f5a35";
  const dark = rotted ? "#3b3028" : "#2f4528";
  const yellow = rotted ? "#8b6730" : "#f2c81b";
  return (
    <group position={[0, BOMB_Y, 0]}>
      {/* main body */}
      <XCyl p={[-5, 0, 0]} rMinus={BOMB_R} rPlus={BOMB_R} len={110} c={green} />
      {/* rounded nose (left) */}
      <mesh position={[-60, 0, 0]} scale={[1.35, 1, 1]}>
        <sphereGeometry args={[BOMB_R, 32, 24]} />
        <meshLambertMaterial color={green} />
      </mesh>
      {/* nose cap */}
      <XCyl p={[-89.5, 0, 0]} rMinus={2.2} rPlus={2.2} len={3} c="#9aa0a6" seg={12} />
      {/* yellow bands */}
      <XCyl p={[50.5, 0, 0]} rMinus={BOMB_R + 0.3} rPlus={BOMB_R + 0.3} len={2.4} c={yellow} />
      <XCyl p={[-58, 0, 0]} rMinus={BOMB_R + 0.3} rPlus={BOMB_R + 0.3} len={1.6} c={yellow} />
      {/* tapered tail */}
      <XCyl p={[62, 0, 0]} rMinus={BOMB_R} rPlus={10} len={22} c={dark} />
      <XCyl p={[76, 0, 0]} rMinus={10} rPlus={9} len={6} c={dark} />
      {/* tail fins x4 */}
      {[0, 1, 2, 3].map((k) => (
        <group key={k} position={[70, 0, 0]} rotation={[(k * PI) / 2, 0, 0]}>
          <Box p={[3, 17, 0]} s={[12, 14, 0.9]} c={dark} />
          <Box p={[8, 12, 0]} s={[2, 6, 0.9]} c={green} />
        </group>
      ))}
      {/* tail rod */}
      <XCyl p={[82, 0, 0]} rMinus={0.7} rPlus={0.7} len={8} c="#c9ced3" seg={8} />

      {rotted && (
        <>
          {/* corroded patches and split seams visible in the final reveal */}
          {[-34, -5, 27, 48].map((x, i) => (
            <mesh key={`rust-${i}`} position={[x, -4 + (i % 2) * 7, BOMB_R - 0.2]} scale={[1.8, 0.75, 0.12]}>
              <sphereGeometry args={[4.2, 16, 12]} />
              <meshLambertMaterial color={i % 2 ? "#8a4f2d" : "#6b402b"} />
            </mesh>
          ))}
          <Box p={[-12, 8, BOMB_R - 0.1]} s={[0.25, 7, 0.12]} c="#2a211c" r={[0, 0, 0.45]} />
          <Box p={[18, -7, BOMB_R - 0.1]} s={[0.25, 8, 0.12]} c="#2a211c" r={[0, 0, -0.55]} />
        </>
      )}

      {/* radiation symbol (faces camera, +Z side) */}
      <group position={[-22, 0, BOMB_R + 0.15]}>
        <mesh>
          <circleGeometry args={[6.4, 40]} />
          <meshLambertMaterial color={yellow} />
        </mesh>
        {[PI / 3, PI, (5 * PI) / 3].map((a, i) => (
          <mesh key={i} position={[0, 0, 0.05]}>
            <circleGeometry args={[5.4, 16, a, PI / 3]} />
            <meshLambertMaterial color="#141414" />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[1.3, 20]} />
          <meshLambertMaterial color="#141414" />
        </mesh>
        <mesh position={[0, 0, 0.15]}>
          <circleGeometry args={[0.7, 20]} />
          <meshLambertMaterial color={yellow} />
        </mesh>
      </group>
      {/* second symbol, further right */}
      <group position={[22, 0, BOMB_R + 0.15]} scale={[0.8, 0.8, 1]}>
        <mesh>
          <circleGeometry args={[6.4, 40]} />
          <meshLambertMaterial color={yellow} />
        </mesh>
        {[PI / 3, PI, (5 * PI) / 3].map((a, i) => (
          <mesh key={i} position={[0, 0, 0.05]}>
            <circleGeometry args={[5.4, 16, a, PI / 3]} />
            <meshLambertMaterial color="#141414" />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.1]}>
          <circleGeometry args={[1.3, 20]} />
          <meshLambertMaterial color="#141414" />
        </mesh>
      </group>
    </group>
  );
};

// ------------------------------------------------------------ GROUND LAYER
const BombReveal: React.FC<{ rotted?: boolean }> = ({ rotted = false }) => (
  <group>
    {/* front-facing curved casing visible through the soil cutaway; matches the main bomb */}
    <mesh position={[0, -10.5, 16.8]} scale={[2.4, 0.36, 0.18]}>
      <sphereGeometry args={[22, 48, 24]} />
      <meshLambertMaterial color={rotted ? "#554936" : "#3f5a35"} />
    </mesh>
    {rotted && (
      <>
        <Box p={[-22, -3.25, 18.35]} s={[8, 0.55, 0.16]} c="#8a4f2d" />
        <Box p={[-2, -3.55, 18.35]} s={[11, 0.4, 0.16]} c="#6b402b" />
        <Box p={[19, -3.15, 18.35]} s={[7, 0.65, 0.16]} c="#8a4f2d" />
        <Box p={[8, -3.2, 18.42]} s={[0.22, 1.35, 0.08]} c="#241d19" r={[0, 0, 0.55]} />
      </>
    )}
    <Box p={[-30, -3.2, 18.1]} s={[1.8, 1.0, 0.35]} c={rotted ? "#8b6730" : "#f2c81b"} />
    <Box p={[30, -3.2, 18.1]} s={[1.8, 1.0, 0.35]} c={rotted ? "#8b6730" : "#f2c81b"} />
    <Box p={[-30, -3.2, 18.32]} s={[0.45, 0.72, 0.08]} c="#252525" />
    <Box p={[30, -3.2, 18.32]} s={[0.45, 0.72, 0.08]} c="#252525" />
  </group>
);

const Ground: React.FC<{ grass: string }> = ({ grass }) => (
  <group>
    {/* continuous playable grass platform (extended in -Z for 3D staggered skyline depth) */}
    <Box p={[0, -0.6, -5]} s={[112, 1.2, 48]} c={grass} />
    {/* soil is deliberately opened along the front edge to reveal the bomb below */}
    <Box p={[0, -2.6, -8.5]} s={[112, 2.8, 40]} c="#7a5230" />
    <Box p={[-43, -2.6, 15]} s={[18, 2.8, 7]} c="#7a5230" />
    <Box p={[43, -2.6, 15]} s={[18, 2.8, 7]} c="#7a5230" />
    <Box p={[0, -4.4, -8.5]} s={[110, 1, 38]} c="#5e3f24" />
    <Box p={[-43, -4.4, 14]} s={[18, 1, 7]} c="#5e3f24" />
    <Box p={[43, -4.4, 14]} s={[18, 1, 7]} c="#5e3f24" />
    {/* reinforced cutaway frame around the exposed bomb window */}
    <Box p={[0, -1.35, 18.65]} s={[70, 0.45, 0.65]} c="#343a40" />
    <Box p={[0, -4.05, 18.65]} s={[70, 0.45, 0.65]} c="#343a40" />
    <Box p={[-35, -2.7, 18.65]} s={[0.55, 3.0, 0.65]} c="#343a40" />
    <Box p={[35, -2.7, 18.65]} s={[0.55, 3.0, 0.65]} c="#343a40" />
    {Array.from({ length: 18 }).map((_, i) => (
      <Box key={i} p={[-33 + i * 3.9, -1.35, 19.02]} s={[1.8, 0.18, 0.08]} c={i % 2 ? "#f2c81b" : "#171717"} />
    ))}
    {/* sidewalk (actor strip) + road */}
    <Box p={[0, 0.06, -2]} s={[102, 0.2, 4]} c="#c9c6bd" />
    <Box p={[0, 0.04, 4]} s={[102, 0.12, 8]} c="#3a3d42" />
    {Array.from({ length: 17 }).map((_, i) => (
      <Box key={i} p={[-48 + i * 6, 0.12, 4]} s={[3, 0.06, 0.4]} c="#f5d94a" />
    ))}
  </group>
);

// -------------------------------------------------------------- BUILDINGS
const Windows: React.FC<{ w: number; h: number; d: number; cols: number; floors: number; lit: boolean; color?: string }> = ({
  w, h, d, cols, floors, lit, color = "#9fd3f5",
}) => {
  const out: React.ReactNode[] = [];
  const cw = w / cols;
  const fh = (h - 2) / floors;
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      out.push(
        <Box
          key={`${f}-${c}`}
          p={[-w / 2 + cw * (c + 0.5), 2 + fh * (f + 0.5), d / 2 + 0.05]}
          s={[cw * 0.55, fh * 0.55, 0.12]}
          c={lit && (f + c) % 3 !== 0 ? "#ffe9a0" : color}
          emissive={lit && (f + c) % 3 !== 0 ? "#b98a1a" : undefined}
        />
      );
    }
  }
  return <>{out}</>;
};

const Skyscraper: React.FC<{ p: V3; w: number; d: number; h: number; c: string; lit: boolean }> = ({ p, w, d, h, c, lit }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, d]} c={c} />
    <Box p={[0, h + 0.8, 0]} s={[w * 0.7, 1.6, d * 0.7]} c="#555b63" />
    <Box p={[0, h + 3.5, 0]} s={[0.4, 5, 0.4]} c="#aaa" />
    <Windows w={w} h={h} d={d} cols={Math.max(2, Math.round(w / 2.4))} floors={Math.round(h / 4)} lit={lit} />
  </group>
);

const School: React.FC<{ p: V3; lit: boolean }> = ({ p, lit }) => (
  <group position={p}>
    <Box p={[0, 4.5, 0]} s={[26, 9, 10]} c="#c8553d" />
    <Box p={[0, 9.4, 0]} s={[27, 1, 11]} c="#7b3a2c" />
    {/* clock tower */}
    <Box p={[0, 12.5, 0]} s={[5, 7, 5]} c="#b84a34" />
    <Box p={[0, 13, 2.55]} s={[3, 3, 0.2]} c="#fff7e0" />
    <Box p={[0, 13, 2.7]} s={[0.25, 1.2, 0.1]} c="#222" />
    <Box p={[0.3, 13, 2.7]} s={[0.9, 0.25, 0.1]} c="#222" />
    <Box p={[0, 17, 0]} s={[6, 1, 6]} c="#7b3a2c" />
    {/* door + steps */}
    <Box p={[0, 2.2, 5.05]} s={[4, 4.4, 0.3]} c="#4b2f1a" />
    <Box p={[0, 0.3, 6.2]} s={[7, 0.6, 2.4]} c="#b9b6ad" />
    <Box p={[0, 0.9, 5.6]} s={[7, 0.6, 1.2]} c="#b9b6ad" />
    {/* sign */}
    <Box p={[0, 6.6, 5.2]} s={[9, 1.6, 0.3]} c="#f1f1f1" />
    <Box p={[0, 6.6, 5.4]} s={[7.6, 0.5, 0.1]} c="#2b4a8a" />
    {/* windows both sides */}
    {[-9, -6, 6, 9].map((x) => (
      <React.Fragment key={x}>
        <Box p={[x, 2.6, 5.05]} s={[1.8, 2.2, 0.15]} c={lit ? "#ffe9a0" : "#9fd3f5"} emissive={lit ? "#b98a1a" : undefined} />
        <Box p={[x, 6.4, 5.05]} s={[1.8, 2.2, 0.15]} c={lit ? "#ffe9a0" : "#9fd3f5"} emissive={lit ? "#b98a1a" : undefined} />
      </React.Fragment>
    ))}
    {/* flagpole */}
    <Box p={[-14, 6, 8]} s={[0.3, 12, 0.3]} c="#ddd" />
    <Box p={[-12.9, 10.8, 8]} s={[2.2, 1.4, 0.1]} c="#d94a4a" />
  </group>
);

const Bank: React.FC<{ p: V3; lit: boolean }> = ({ p, lit }) => (
  <group position={p}>
    <Box p={[0, 0.4, 0]} s={[20, 0.8, 12]} c="#cfcabd" />
    <Box p={[0, 6, -0.5]} s={[17, 10.4, 10]} c="#e8e2d0" />
    {/* columns */}
    {[-7, -3.5, 0, 3.5, 7].map((x) => (
      <Box key={x} p={[x, 6, 5.3]} s={[1.2, 10, 1.2]} c="#f5f1e4" />
    ))}
    {/* pediment */}
    <Box p={[0, 11.6, 2.2]} s={[19, 1.2, 8.6]} c="#cfc9b6" />
    <Box p={[0, 13, 2.2]} s={[14, 1.6, 7]} c="#d9d3c0" />
    <Box p={[0, 14.4, 2.2]} s={[8, 1.4, 5]} c="#e3ddca" />
    {/* BANK sign + gold coin emblem */}
    <Box p={[0, 9.4, 5.9]} s={[8, 1.6, 0.3]} c="#1f3d2b" />
    <mesh position={[0, 13, 6]} rotation={[PI / 2, 0, 0]}>
      <cylinderGeometry args={[1.3, 1.3, 0.3, 20]} />
      <meshLambertMaterial color="#f2c81b" />
    </mesh>
    {/* door */}
    <Box p={[0, 2.6, 5.2]} s={[3.2, 4.4, 0.3]} c="#7a5a1e" />
    <Box p={[-4, 4, 5.1]} s={[2.4, 2.6, 0.15]} c={lit ? "#ffe9a0" : "#9fd3f5"} emissive={lit ? "#b98a1a" : undefined} />
    <Box p={[4, 4, 5.1]} s={[2.4, 2.6, 0.15]} c={lit ? "#ffe9a0" : "#9fd3f5"} emissive={lit ? "#b98a1a" : undefined} />
  </group>
);

const Shop: React.FC<{ p: V3; c: string }> = ({ p, c }) => (
  <group position={p}>
    <Box p={[0, 3, 0]} s={[10, 6, 8]} c={c} />
    <Box p={[0, 6.3, 0]} s={[10.6, 0.8, 8.6]} c="#444" />
    <Box p={[0, 4.6, 4.6]} s={[10, 0.6, 2]} c="#e04848" />
    <Box p={[0, 2.2, 4.05]} s={[6, 3.4, 0.15]} c="#9fd3f5" />
    <Box p={[3.4, 1.8, 4.05]} s={[1.6, 3.4, 0.2]} c="#4b2f1a" />
  </group>
);

const House: React.FC<{ p: V3; wall: string; roof: string; s?: number }> = ({ p, wall, roof, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 2.5, 0]} s={[8, 5, 7]} c={wall} />
    <Box p={[0, 5.6, 0]} s={[9, 1.2, 8]} c={roof} />
    <Box p={[0, 6.8, 0]} s={[6.5, 1.4, 6]} c={roof} />
    <Box p={[0, 8, 0]} s={[3.5, 1.2, 4]} c={roof} />
    <Box p={[-1.8, 1.9, 3.55]} s={[1.6, 3.8, 0.2]} c="#5a3a20" />
    <Box p={[2, 3, 3.55]} s={[2, 1.8, 0.15]} c="#9fd3f5" />
    <Box p={[3.2, 7, -1]} s={[1, 2.4, 1]} c="#8b4a3a" />
  </group>
);

// ------------------------------------------------------------ PARK + TREES
const Tree: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 4, 0]} s={[2.4, 8, 2.4]} c="#6b4423" />
    <Box p={[0, 10, 0]} s={[9, 5, 9]} c="#3f9a3a" />
    <Box p={[0, 14, 0]} s={[6.5, 4, 6.5]} c="#4aad44" />
    <Box p={[0, 17, 0]} s={[3.5, 3, 3.5]} c="#58bf50" />
    <Box p={[4, 8.5, 1]} s={[4, 3, 4]} c="#378f33" />
  </group>
);

const SmallTree: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1.2, 0]} s={[0.8, 2.4, 0.8]} c="#6b4423" />
    <Box p={[0, 3.6, 0]} s={[3, 2.6, 3]} c="#47a342" />
  </group>
);

const Bench: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 1, 0]} s={[3.2, 0.3, 1.1]} c="#8a5a2b" />
    <Box p={[0, 1.8, -0.5]} s={[3.2, 1, 0.2]} c="#8a5a2b" />
    <Box p={[-1.3, 0.5, 0]} s={[0.3, 1, 0.9]} c="#333" />
    <Box p={[1.3, 0.5, 0]} s={[0.3, 1, 0.9]} c="#333" />
  </group>
);

const Park: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0.05, 0]} s={[36, 0.15, 12]} c="#58b04f" />
    {/* path */}
    <Box p={[0, 0.12, 0]} s={[36, 0.1, 2]} c="#d8c9a0" />
    {/* pond */}
    <Box p={[10, 0.12, 2.5]} s={[9, 0.12, 6]} c="#4aa3e0" />
    <Box p={[10, 0.1, 2.5]} s={[10, 0.08, 7]} c="#bdb38f" />
    <Bench p={[-8, 0.1, -2.6]} />
    <Bench p={[-2, 0.1, -2.6]} />
    <SmallTree p={[-14, 0.1, 3]} />
    <SmallTree p={[2, 0.1, 4]} />
    <SmallTree p={[16, 0.1, -3]} />
    {/* lamp posts */}
    {[-12, 0, 12].map((x) => (
      <React.Fragment key={x}>
        <Box p={[x, 2.5, -1.4]} s={[0.3, 5, 0.3]} c="#333" />
        <Box p={[x, 5.1, -1.4]} s={[1, 0.6, 1]} c="#ffe9a0" emissive="#b98a1a" />
      </React.Fragment>
    ))}
  </group>
);

// ------------------------------------------------- VILLAIN ROOM + TRIGGER
// Small hideout at the tail end of the ground layer, right beside the bomb trigger.
const VillainRoom: React.FC<{ p: V3; lit: boolean }> = ({ p, lit }) => (
  <group position={p}>
    {/* room: open front wall has door + window, camera sees it from +Z */}
    <Box p={[0, 4, 0]} s={[12, 8, 10]} c="#2b2d35" />
    <Box p={[0, 8.4, 0]} s={[13, 0.9, 11]} c="#14151a" />
    <Box p={[0, 9.6, 0]} s={[10, 1.6, 9]} c="#1c1d24" />
    {/* skull sign */}
    <Box p={[0, 6.6, 5.1]} s={[4.4, 2, 0.2]} c="#e8e8e8" />
    <Box p={[-0.9, 6.7, 5.25]} s={[0.9, 0.9, 0.1]} c="#111" />
    <Box p={[0.9, 6.7, 5.25]} s={[0.9, 0.9, 0.1]} c="#111" />
    <Box p={[0, 5.9, 5.25]} s={[1.6, 0.35, 0.1]} c="#111" />
    {/* door */}
    <Box p={[-3, 2.3, 5.1]} s={[3, 4.6, 0.3]} c="#5b1111" />
    <Box p={[-2.1, 2.2, 5.3]} s={[0.35, 0.35, 0.2]} c="#f2c81b" />
    {/* glowing red window */}
    <Box p={[3, 4, 5.1]} s={[3.2, 2.6, 0.2]} c="#ff3b30" emissive={lit ? "#ff3b30" : "#a01510"} />
    <Box p={[3, 4, 5.25]} s={[0.3, 2.6, 0.1]} c="#111" />
    <Box p={[3, 4, 5.25]} s={[3.2, 0.3, 0.1]} c="#111" />
    {/* antenna */}
    <Box p={[-4, 11.4, 0]} s={[0.3, 4, 0.3]} c="#888" />
    <Box p={[-4, 13.6, 0]} s={[1.4, 0.3, 0.3]} c="#888" />
  </group>
);

// big red button on a console, next to the room, wired down to the bomb
const TriggerButton: React.FC<{ p: V3; pressed?: boolean }> = ({ p, pressed = false }) => (
  <group position={p}>
    <Box p={[0, 1.2, 0]} s={[4, 2.4, 3]} c="#55595f" />
    <Box p={[0, 2.5, 0]} s={[3.4, 0.3, 2.4]} c="#f2c81b" />
    <mesh position={[0, pressed ? 2.78 : 3.1, 0]}>
      <cylinderGeometry args={[1, 1.1, 0.9, 24]} />
      <meshLambertMaterial color="#e5201b" emissive={pressed ? "#4a0604" : "#7a0a07"} />
    </mesh>
    {/* hazard stripes */}
    <Box p={[-1.5, 0.5, 1.55]} s={[0.6, 0.6, 0.1]} c="#f2c81b" />
    <Box p={[0, 0.5, 1.55]} s={[0.6, 0.6, 0.1]} c="#111" />
    <Box p={[1.5, 0.5, 1.55]} s={[0.6, 0.6, 0.1]} c="#f2c81b" />
    {/* cable running down into the bomb */}
    <Box p={[1.6, -3, -1.2]} s={[0.35, 10, 0.35]} c="#222" />
    <Box p={[1.6, -8, -1.2]} s={[0.35, 0.35, 0.35]} c="#e5201b" />
  </group>
);

// ------------------------------------------------------------- BILLBOARDS
// EDIT THIS: your own photos / ads / animations go here (see BILLBOARDS below).
export type BillboardConfig = {
  /** one image: file inside public/ (e.g. "ads/pizza.png") or a full https:// URL */
  src?: string;
  /** several images -> automatic slideshow (animation) */
  images?: string[];
  /** frames each image stays (default 51 = 3 s at 17 fps) */
  holdFrames?: number;
  /** panel colour when there is no image */
  color?: string;
  /** frame colour */
  frame?: string;
  /** your own 3D stuff (any JSX), drawn in front of the screen. Origin = screen centre, +z = out */
  children?: React.ReactNode;
};

// Slots: 0 = skyscraper roof (biggest), 1 = bank roof, 2 = school roof, 3 = tall wall banner.
// Image ratios: slot0 16:9, slot1 16:9, slot2 2:1, slot3 vertical about 1:2.8 (6.5 x 18).
export const BILLBOARDS: BillboardConfig[] = [
  { /* slot 0 */ color: "#ff5a36" },
  { /* slot 1 */ color: "#2f80ed" },
  { /* slot 2 */ color: "#27ae60" },
  { /* slot 3 */ color: "#9b51e0" },
  // Examples:
  // { src: "ads/my-channel.png" },
  // { images: ["ads/a.png", "ads/b.png", "ads/c.png"], holdFrames: 34 },
  // { color: "#000", children: <mesh><boxGeometry args={[3,3,1]} /><meshLambertMaterial color="red" /></mesh> },
];

// Your GTA launch board photo: put it in  public/  and set the exact file name here.
export const GTA_BOARD_SRC = "gta6lauchboardref.jpg";

const resolveSrc = (s: string) => (/^(https?:|data:|blob:)/.test(s) ? s : staticFile(s));

const useTextures = (srcs: string[]) => {
  const key = srcs.join("|");
  const [texs, setTexs] = useState<(THREE.Texture | null)[]>([]);
  useEffect(() => {
    if (!srcs.length) {
      setTexs([]);
      return;
    }
    const handle = delayRender("billboard textures");
    let alive = true;
    const loader = new THREE.TextureLoader();
    Promise.all(
      srcs.map(
        (s) =>
          new Promise<THREE.Texture | null>((res) =>
            loader.load(
              resolveSrc(s),
              (t) => {
                const T: any = THREE;
                if ("colorSpace" in t) (t as any).colorSpace = T.SRGBColorSpace;
                else (t as any).encoding = T.sRGBEncoding;
                res(t);
              },
              undefined,
              () => res(null)
            )
          )
      )
    ).then((t) => {
      if (alive) setTexs(t);
      continueRender(handle);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return texs;
};

const Billboard: React.FC<{
  p: V3; w: number; h: number; poleH?: number; cfg?: BillboardConfig; defColor: string; live?: boolean; liveStartFrame?: number;
}> = ({ p, w, h, poleH = 0, cfg = {}, defColor, live = false, liveStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - liveStartFrame);
  const list = cfg.images?.length ? cfg.images : cfg.src ? [cfg.src] : [];
  const texs = useTextures(list);
  const idx = list.length > 1 ? Math.floor(frame / (cfg.holdFrames ?? 51)) % list.length : 0;
  const tex = texs[idx] ?? null;
  const cy = poleH + h / 2;
  const col = cfg.color ?? defColor;
  const blink = Math.floor((live ? localFrame : frame) / 8) % 2 === 0;
  // The live scene begins with the GTA photo still visible, then glitches & wipes it away over 18 local frames.
  const reveal = live ? Math.min(1, Math.max(0, localFrame / 18)) : 0;
  const glitchOn = live && localFrame < 12 && localFrame % 2 === 0;
  const liveScale = Math.min(h / 7.8, w / 5.2);
  const liveRise = (1 - reveal) * (-h * 0.62);
  const liveBob = Math.sin(localFrame / 7) * 0.045;
  const tagW = Math.min(w * 0.42, 5.2);
  const tagH = Math.min(h * 0.16, 1.1);
  const tagX = -w / 2 + tagW / 2 + 0.18;
  const tagY = cy + h / 2 - tagH / 2 - 0.18;
  const tagScale = tagW / 4.4;
  return (
    <group position={p}>
      {poleH > 0 &&
        [-w * 0.3, w * 0.3].map((x) => <Box key={x} p={[x, poleH / 2, -0.3]} s={[0.8, poleH, 0.8]} c="#5a5f66" />)}
      {/* frame */}
      <Box p={[0, cy, 0]} s={[w + 1.2, h + 1.2, 0.8]} c={cfg.frame ?? "#26272c"} />
      {/* screen */}
      <mesh position={[0, cy, 0.42]}>
        <planeGeometry args={[w, h]} />
        {tex ? (
          <meshBasicMaterial map={tex} toneMapped={false} transparent={live} opacity={live ? 1 - reveal : 1} depthWrite={!live} />
        ) : (
          <meshLambertMaterial color={col} emissive={col} emissiveIntensity={0.35} />
        )}
      </mesh>
      {/* placeholder emblem so empty slots look like a board waiting for an ad */}
      {!tex && (
        <>
          <Box p={[0, cy, 0.5]} s={[w * 0.82, h * 0.72, 0.05]} c="#ffffff" />
          <Box p={[0, cy, 0.56]} s={[w * 0.76, h * 0.64, 0.05]} c={col} />
          <mesh position={[0, cy, 0.62]}>
            <circleGeometry args={[Math.min(w, h) * 0.2, 24]} />
            <meshLambertMaterial color="#ffffff" />
          </mesh>
        </>
      )}
      {/* blinking marquee lights */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box
          key={i}
          p={[-w / 2 + ((i + 0.5) * w) / 6, cy + h / 2 + 0.95, 0.5]}
          s={[0.7, 0.5, 0.5]}
          c={(i % 2 === 0) === blink ? "#fff3a0" : "#6b6540"}
          emissive={(i % 2 === 0) === blink ? "#c9a800" : "#000000"}
        />
      ))}
      {/* LIVE mode: GTA artwork fades away; Dr. Doom rises onto every billboard as a 3D broadcast. */}
      {live && (
        <>
          <mesh position={[0, cy, 0.58]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial color="#16090a" transparent opacity={reveal} toneMapped={false} depthWrite={false} />
          </mesh>
          <mesh position={[0, cy, 0.64]}>
            <planeGeometry args={[w * 0.94, h * 0.9]} />
            <meshBasicMaterial color="#310b10" transparent opacity={reveal * 0.92} toneMapped={false} depthWrite={false} />
          </mesh>
          <group
            position={[0, cy - h * 0.45 + liveRise + liveBob, 0.88]}
            scale={[liveScale, liveScale, liveScale]}
            rotation={[0, Math.sin(localFrame / 11) * 0.035, 0]}
          >
            <DoomBroadcast />
          </group>
          {glitchOn && (
            <>
              <Box p={[0, cy + ((localFrame % 3) - 1) * h * 0.22, 1.18]} s={[w * 0.96, h * 0.09, 0.06]} c="#ffffff" emissive="#ffffff" />
              <Box p={[0, cy - ((localFrame % 2) - 0.5) * h * 0.3, 1.18]} s={[w * 0.96, h * 0.06, 0.06]} c="#ff3333" emissive="#ff3333" />
            </>
          )}
          {/* red LIVE bug, readable block letters, and blinking recording dot */}
          <Box p={[tagX, tagY, 1.25]} s={[tagW, tagH, 0.12]} c="#e5201b" emissive={blink ? "#e5201b" : "#5a0808"} />
          <Box p={[tagX - tagW * 0.36, tagY, 1.38]} s={[0.22 * tagScale, 0.22 * tagScale, 0.08]} c="#ffffff" emissive="#ffffff" />
          <group position={[tagX - 1.48 * tagScale, tagY, 1.42]} scale={[tagScale, tagScale, tagScale]}>
            {/* L */}
            <Box p={[0, 0, 0]} s={[0.11, 0.62, 0.06]} c="#ffffff" />
            <Box p={[0.24, -0.255, 0]} s={[0.48, 0.11, 0.06]} c="#ffffff" />
            {/* I */}
            <Box p={[0.92, 0, 0]} s={[0.11, 0.62, 0.06]} c="#ffffff" />
            {/* V */}
            <Box p={[1.65, -0.03, 0]} s={[0.11, 0.65, 0.06]} c="#ffffff" r={[0, 0, -0.24]} />
            <Box p={[2.03, -0.03, 0]} s={[0.11, 0.65, 0.06]} c="#ffffff" r={[0, 0, 0.24]} />
            {/* E */}
            <Box p={[2.72, 0, 0]} s={[0.11, 0.62, 0.06]} c="#ffffff" />
            <Box p={[2.96, 0.255, 0]} s={[0.48, 0.11, 0.06]} c="#ffffff" />
            <Box p={[2.96, 0, 0]} s={[0.42, 0.09, 0.06]} c="#ffffff" />
            <Box p={[2.96, -0.255, 0]} s={[0.48, 0.11, 0.06]} c="#ffffff" />
          </group>
          {/* broadcast scan bars */}
          {[0, 1, 2].map((i) => (
            <Box key={i} p={[w * 0.32, cy - h * 0.28 + i * 0.45, 1.1]} s={[w * 0.12, 0.06, 0.05]} c="#ff4b4b" emissive="#ff2020" />
          ))}
        </>
      )}
      {/* your own 3D things */}
      <group position={[0, cy, 0.7]}>{cfg.children}</group>
    </group>
  );
};

// ------------------------------------------------ POLICE STATION + JAIL
// Left part = station office. Right part = jail wing with an OPEN barred front,
// so the camera (on +Z) can see the cell and the prisoner inside.
// Cell floor centre is at local (7, 0, 0) -> put the prisoner at world p.x+7, z = p.z.
const PoliceStation: React.FC<{ p: V3 }> = ({ p }) => {
  const f = useCurrentFrame();
  const red = Math.floor(f / 6) % 2 === 0;
  return (
    <group position={p}>
      {/* office */}
      <Box p={[-5, 3.5, 0]} s={[14, 7, 7]} c="#dfe6ef" />
      <Box p={[-5, 7.4, 0]} s={[15, 0.8, 8]} c="#2a3f6b" />
      <Box p={[-5, 5.5, 3.6]} s={[9, 1.5, 0.3]} c="#1f3a8a" />
      <Box p={[-5, 5.5, 3.8]} s={[1, 1, 0.1]} c="#d4a017" />
      <Box p={[-5, 5.5, 3.8]} s={[1, 1, 0.1]} c="#d4a017" r={[0, 0, Math.PI / 4]} />
      <Box p={[-5, 2, 3.6]} s={[2.6, 4, 0.2]} c="#1b2a52" />
      <Box p={[-9.5, 3.3, 3.55]} s={[2.4, 2, 0.15]} c="#9fd3f5" />
      <Box p={[-0.5, 3.3, 3.55]} s={[2.4, 2, 0.15]} c="#9fd3f5" />
      <Box p={[-8, 8.3, 0]} s={[1.4, 0.6, 0.8]} c={red ? "#ff3b30" : "#5a1511"} emissive={red ? "#ff3b30" : "#000000"} />
      <Box p={[-2, 8.3, 0]} s={[1.4, 0.6, 0.8]} c={red ? "#1b3a7a" : "#3b82ff"} emissive={red ? "#000000" : "#3b82ff"} />

      {/* jail wing */}
      <Box p={[7, 0.2, 0]} s={[10, 0.4, 7]} c="#8d8f94" />
      <Box p={[7, 3.5, -3.4]} s={[10, 7, 0.3]} c="#9a9ca3" />
      <Box p={[2, 3.5, 0]} s={[0.3, 7, 7]} c="#9a9ca3" />
      <Box p={[12, 3.5, 0]} s={[0.3, 7, 7]} c="#9a9ca3" />
      <Box p={[7, 7.4, 0]} s={[11, 0.8, 8]} c="#3a3f4a" />
      {/* hazard-striped lintel */}
      {Array.from({ length: 10 }).map((_, i) => (
        <Box key={i} p={[2.5 + i * 1, 6.9, 3.5]} s={[0.5, 0.5, 0.2]} c={i % 2 ? "#f2c81b" : "#111111"} />
      ))}
      {/* bars on the front (open view) */}
      {Array.from({ length: 10 }).map((_, i) => (
        <Box key={i} p={[2.6 + i * 0.98, 3.5, 3.4]} s={[0.2, 6.2, 0.2]} c="#2b2d33" />
      ))}
      <Box p={[7, 0.7, 3.4]} s={[10, 0.25, 0.25]} c="#2b2d33" />
      <Box p={[7, 3.6, 3.4]} s={[10, 0.25, 0.25]} c="#2b2d33" />
      <Box p={[7, 6.5, 3.4]} s={[10, 0.25, 0.25]} c="#2b2d33" />
      {/* barred window on the back wall */}
      <Box p={[7, 4.8, -3.2]} s={[2.4, 1.8, 0.1]} c="#9fd3f5" />
      {[-0.7, 0, 0.7].map((x) => (
        <Box key={x} p={[7 + x, 4.8, -3.1]} s={[0.1, 1.8, 0.1]} c="#2b2d33" />
      ))}
      {/* cot, pillow, toilet, lamp */}
      <Box p={[10, 0.9, -1.6]} s={[3.2, 0.5, 1.7]} c="#6b6f78" />
      <Box p={[10, 1.2, -1.6]} s={[3, 0.2, 1.5]} c="#c9cfd8" />
      <Box p={[11.2, 1.45, -1.6]} s={[0.9, 0.3, 1.1]} c="#ffffff" />
      <Box p={[3.6, 0.9, -2.7]} s={[1, 1, 1]} c="#f4f4f4" />
      <Box p={[3.6, 1.9, -3]} s={[1, 1.2, 0.4]} c="#e7e7e7" />
      <Box p={[7, 6.7, 0]} s={[1, 0.3, 1]} c="#ffe9a0" emissive="#b98a1a" />
      {/* chain + ball for fun */}
      <Box p={[5.6, 0.7, 0.5]} s={[0.9, 0.9, 0.9]} c="#333333" />
    </group>
  );
};

const PoliceCar: React.FC<{ p: V3 }> = ({ p }) => {
  const f = useCurrentFrame();
  const red = Math.floor(f / 6) % 2 === 0;
  return (
    <group position={p}>
      <Box p={[0, 1.0, 0]} s={[6, 1.2, 2.8]} c="#f2f2f2" />
      <Box p={[0, 0.7, 0]} s={[6.04, 0.5, 2.84]} c="#1f3a8a" />
      <Box p={[-0.2, 2.0, 0]} s={[3, 1, 2.4]} c="#2a3f6b" />
      <Box p={[-0.8, 2.9, 0]} s={[0.7, 0.35, 0.7]} c={red ? "#ff3b30" : "#5a1511"} emissive={red ? "#ff3b30" : "#000000"} />
      <Box p={[0.2, 2.9, 0]} s={[0.7, 0.35, 0.7]} c={red ? "#1b3a7a" : "#3b82ff"} emissive={red ? "#000000" : "#3b82ff"} />
      {[-2, 2].map((x) =>
        [-1.3, 1.3].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.5, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 0.5, 12]} />
            <meshLambertMaterial color="#1a1a1a" />
          </mesh>
        ))
      )}
    </group>
  );
};

// -------------------------------------------------------------- THE TOWN
export type BombTownProps = {
  isNight?: boolean;
  skyColor?: string;
  /** optional override of the BILLBOARDS list above */
  billboards?: BillboardConfig[];
  /** scene key `variant`: "live" = villain's live broadcast on every billboard, "gta" = GTA board photo on every billboard */
  variant?: string;
  sceneStartFrame?: number;
};

export const BombTown: React.FC<BombTownProps> = ({ isNight = false, billboards, variant, sceneStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - sceneStartFrame);
  const lit = isNight;
  const live = variant === "live";
  const gta = variant === "gta";
  const rotted = variant === "rotted"; // scene key variant: "rotted" -> corroded bomb reveal
  const isPressScene = variant === "press";
  // Button visibly depresses on first press (~frames 14-24) and 3 frustrated presses (~frames 66-73, 78-85, 90-97)
  const buttonPressed =
    isPressScene &&
    ((localFrame >= 14 && localFrame <= 24) ||
      (localFrame >= 66 && localFrame <= 73) ||
      (localFrame >= 78 && localFrame <= 85) ||
      (localFrame >= 90 && localFrame <= 97));
  const BB: BillboardConfig[] = (gta || live)
    ? [0, 1, 2, 3].map(() => ({ src: GTA_BOARD_SRC }))
    : billboards ?? BILLBOARDS;
  const grass = isNight ? "#3b7f38" : "#5fb856";
  return (
    <group>
      <hemisphereLight args={[isNight ? "#6670a8" : "#ffffff", "#6a6a6a", isNight ? 0.55 : 0.9]} />
      <directionalLight position={[30, 60, 40]} intensity={isNight ? 0.35 : 0.8} />

      <Bomb rotted={rotted} />
      <Ground grass={grass} />
      <BombReveal rotted={rotted} />
      {rotted && <pointLight position={[22, -16, 44]} intensity={8.5} distance={85} color="#ffe7c2" />}

      {/* deep background row (staggered in -Z for real 3D skyline depth) */}
      <Skyscraper p={[-32, 0, -24]} w={10} d={10} h={48} c="#455a75" lit={lit} />
      <Skyscraper p={[-15, 0, -25]} w={11} d={10} h={56} c="#5a6978" lit={lit} />
      <Skyscraper p={[7, 0, -23]} w={10} d={10} h={50} c="#47637d" lit={lit} />
      <Skyscraper p={[24, 0, -24]} w={11} d={10} h={42} c="#5b6e61" lit={lit} />
      <Skyscraper p={[39, 0, -22]} w={9} d={9} h={34} c="#635a72" lit={lit} />

      {/* mid-back row (billboard buildings stay aligned; neighbors staggered) */}
      <School p={[-40, 0, -13]} lit={lit} />
      <Shop p={[-27, 0, -9]} c="#e07a5f" />
      <Skyscraper p={[-20, 0, -16]} w={9} d={9} h={44} c="#5d7ea6" lit={lit} />
      <Skyscraper p={[-9, 0, -13]} w={10} d={10} h={62} c="#7b8794" lit={lit} />
      <Skyscraper p={[3, 0, -18]} w={9} d={9} h={38} c="#4d6a88" lit={lit} />
      <Skyscraper p={[14, 0, -13]} w={8} d={8} h={52} c="#6f7f6e" lit={lit} />
      <Shop p={[21, 0, -9.5]} c="#81b29a" />
      <Bank p={[28, 0, -12]} lit={lit} />
      <Tree p={[-28, 0, -5]} s={1} />
      <Tree p={[20, 0, -5]} s={0.9} />

      {/* front row (beyond the road, z > 8): 5 staggered houses + police station with jail */}
      <Park p={[-33, 0, 13.5]} />
      <Tree p={[-30, 0, 12]} s={1.25} />
      <House s={0.85} p={[-9, 0, 13.8]} wall="#f1e3c4" roof="#b5483b" />
      <House s={0.85} p={[-0.8, 0, 15.2]} wall="#cfe3ef" roof="#3f5f8a" />
      <House s={0.85} p={[7.4, 0, 13.4]} wall="#e9c9d1" roof="#6a4a8a" />
      <House s={0.85} p={[15.6, 0, 15.0]} wall="#d6ecc6" roof="#3d7a4a" />
      <House s={0.85} p={[23.8, 0, 13.6]} wall="#f7d9a8" roof="#a8552f" />
      {/* police station (x 35) + jail wing (cell floor centre x 47, z 13) */}
      <PoliceStation p={[40, 0, 13]} />
      <PoliceCar p={[33, 0, 6.4]} />

      {/* billboards (custom ads / photos / animations: edit BILLBOARDS at the top) */}
      <Billboard p={[-9, 62, -9.4]} w={16} h={9} poleH={2} cfg={BB[0]} defColor="#ff5a36" live={live} liveStartFrame={sceneStartFrame} />
      <Billboard p={[28, 15.1, -8.8]} w={10} h={5.6} poleH={2} cfg={BB[1]} defColor="#2f80ed" live={live} liveStartFrame={sceneStartFrame} />
      <Billboard p={[-46, 9.9, -6.5]} w={12} h={6} poleH={2.5} cfg={BB[2]} defColor="#27ae60" live={live} liveStartFrame={sceneStartFrame} />
      <Billboard p={[14, 24, -8.6]} w={6.5} h={18} cfg={BB[3]} defColor="#9b51e0" live={live} liveStartFrame={sceneStartFrame} />

      {/* street lamps along the sidewalk */}
      {[-40, -20, 0, 20].map((x) => (
        <React.Fragment key={x}>
          <Box p={[x, 3, -3.6]} s={[0.3, 6, 0.3]} c="#333" />
          <Box p={[x, 6.1, -3.6]} s={[1.1, 0.6, 1.1]} c="#ffe9a0" emissive="#b98a1a" />
        </React.Fragment>
      ))}

      {/* villain room + trigger button at the tail end of the bomb */}
      <VillainRoom p={[46, 0, -8]} lit={lit} />
      <TriggerButton p={[44, 0, 2]} pressed={buttonPressed} />
    </group>
  );
};

export default BombTown;
