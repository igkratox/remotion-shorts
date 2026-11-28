// src/environments/GamingRoom.tsx
// Lightweight gaming room: ~35 meshes, Lambert/Basic materials only, no shadows, no textures.
// Stage origin = floor center. Actors stand at x in [-6, 6], z in [-3, 5]. Camera is on +Z looking to -Z.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";

// Put your reference images in  public/monitor/  (16:9, ~640x360 jpg/png). List the file names here,
// or pass them per scene with the `images` prop.
// All 3 monitors show your GTA photo. File must be in public/monitor/ (change the extension if yours is .png).
const DEFAULT_IMAGES: string[] = ["gta6ref2.webp"];

type Props = {
  isNight?: boolean;
  variant?: "purple" | "blue" | "red";
  images?: string[]; // file names inside public/monitor/
  imageHoldFrames?: number; // frames each image stays on screen (17fps engine: 17 = 1 s)
  sceneStartFrame?: number;
};

const THEMES = {
  purple: { wall: "#3b2a66", accent: "#b46bff", floor: "#241a3d" },
  blue: { wall: "#1f3a66", accent: "#4db8ff", floor: "#16233d" },
  red: { wall: "#5a2230", accent: "#ff5577", floor: "#2c1219" },
};

const Box = ({ p, s, m, r }: { p: [number, number, number]; s: [number, number, number]; m: THREE.Material; r?: [number, number, number] }) => (
  <mesh position={p} rotation={r ?? [0, 0, 0]} material={m}>
    <boxGeometry args={s} />
  </mesh>
);

// Screen that shows your reference images (cycles through them, cheap Basic material, delayRender-safe)
const ImageScreen: React.FC<{ urls: string[]; hold: number }> = ({ urls, hold }) => {
  const frame = useCurrentFrame();
  const [mats, setMats] = useState<THREE.MeshBasicMaterial[]>([]);
  const key = urls.join("|");

  useEffect(() => {
    if (!urls.length) {
      setMats([]);
      return;
    }
    const handle = delayRender("gaming room monitor textures");
    let alive = true;
    const loader = new THREE.TextureLoader();
    Promise.all(
      urls.map(
        (u) =>
          new Promise<THREE.MeshBasicMaterial>((res) =>
            loader.load(
              u,
              (tx) => {
                tx.colorSpace = THREE.SRGBColorSpace;
                tx.generateMipmaps = false;
                tx.minFilter = THREE.LinearFilter;
                res(new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }));
              },
              undefined,
              () => res(new THREE.MeshBasicMaterial({ color: "#1d3b72" }))
            )
          )
      )
    ).then((loaded) => {
      if (alive) setMats(loaded);
      continueRender(handle);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!mats.length) return null;
  const m = mats[Math.floor(frame / Math.max(1, hold)) % mats.length];
  return (
    <mesh position={[0, 3.6, 0.12]} material={m}>
      <planeGeometry args={[3.9, 2.2]} />
    </mesh>
  );
};

// One monitor = bezel + glowing screen + fake game UI blocks + stand
const Monitor = ({ x, ry, mats, hue, urls, hold }: { x: number; ry: number; mats: any; hue: THREE.Material; urls: string[]; hold: number }) => (
  <group position={[x, 0, -3.6]} rotation={[0, ry, 0]}>
    <Box p={[0, 3.6, 0]} s={[4.2, 2.5, 0.2]} m={mats.dark} />
    {urls.length > 0 ? (
      <ImageScreen urls={urls} hold={hold} />
    ) : (
      <>
        <mesh position={[0, 3.6, 0.12]} material={mats.screen}>
          <planeGeometry args={[3.9, 2.2]} />
        </mesh>
        <Box p={[-1.0, 3.9, 0.14]} s={[1.4, 0.7, 0.02]} m={hue} />
        <Box p={[0.9, 3.3, 0.14]} s={[1.6, 0.9, 0.02]} m={mats.green} />
        <Box p={[0, 2.85, 0.14]} s={[3.4, 0.14, 0.02]} m={mats.white} />
      </>
    )}
    <Box p={[0, 2.1, -0.1]} s={[0.35, 1.2, 0.2]} m={mats.dark} />
    <Box p={[0, 1.5, 0.1]} s={[1.6, 0.1, 1.0]} m={mats.dark} />
  </group>
);

export const GamingRoom: React.FC<Props> = React.memo(({ isNight = true, variant = "purple", images = DEFAULT_IMAGES, imageHoldFrames = 25, sceneStartFrame = 0 }) => {
  const t = THEMES[variant] ?? THEMES.purple;
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - sceneStartFrame);
  const daysElapsed = Math.min(5, Math.floor(localFrame / 10) + 1);
  const all = images.map((f) => staticFile(`monitor/${f}`));
  // All three monitors intentionally show the same supplied GTA reference image.
  const rot = (n: number) => (all.length ? [...all.slice(n % all.length), ...all.slice(0, n % all.length)] : []);

  // Materials/geometry created once and shared (cheap to render on mobile)
  const mats = useMemo(() => {
    const lam = (c: string) => new THREE.MeshLambertMaterial({ color: c });
    const bas = (c: string) => new THREE.MeshBasicMaterial({ color: c });
    return {
      wall: lam(t.wall),
      floor: lam(t.floor),
      desk: lam("#2b2b33"),
      dark: lam("#14141a"),
      chair: lam("#d62f4b"),
      rug: lam("#1b1b26"),
      bean: lam("#ff9f43"),
      shelf: lam("#4a3b2a"),
      screen: bas("#0d1b3a"),
      green: bas("#3ddc84"),
      white: bas("#ffffff"),
      accent: bas(t.accent),
      pink: bas("#ff4fd8"),
      cyan: bas("#35e0ff"),
      yellow: bas("#ffd23f"),
    };
  }, [t]);

  return (
    <group>
      {/* Room shell: floor, back wall, side walls (no front wall, camera lives there) */}
      <Box p={[0, -0.25, 0]} s={[26, 0.5, 20]} m={mats.floor} />
      <Box p={[0, 6, -7]} s={[26, 12, 0.5]} m={mats.wall} />
      <Box p={[-13, 6, 0]} s={[0.5, 12, 20]} m={mats.wall} />
      <Box p={[13, 6, 0]} s={[0.5, 12, 20]} m={mats.wall} />
      <Box p={[0, 0.02, 1.5]} s={[14, 0.05, 9]} m={mats.rug} />

      {/* RGB LED strips (Basic material = glow without any real light) */}
      <Box p={[0, 10.8, -6.7]} s={[24, 0.18, 0.1]} m={mats.accent} />
      <Box p={[0, 0.3, -6.7]} s={[24, 0.14, 0.1]} m={mats.pink} />
      <Box p={[-12.7, 10.8, 0]} s={[0.1, 0.18, 18]} m={mats.cyan} />
      <Box p={[12.7, 10.8, 0]} s={[0.1, 0.18, 18]} m={mats.pink} />

      {/* Desk (back wall, centered) */}
      <Box p={[0, 2.4, -4.2]} s={[13, 0.3, 3.2]} m={mats.desk} />
      <Box p={[-6, 1.2, -4.2]} s={[0.3, 2.4, 3]} m={mats.desk} />
      <Box p={[6, 1.2, -4.2]} s={[0.3, 2.4, 3]} m={mats.desk} />
      {/* Raised just enough for screens to sit above seated/standing player head height, not float over the room. */}
      <group position={[0, 0.7, 0]}>
        <Monitor x={-4.4} ry={0.35} mats={mats} hue={mats.pink} urls={rot(0)} hold={imageHoldFrames} />
        <Monitor x={0} ry={0} mats={mats} hue={mats.cyan} urls={rot(1)} hold={imageHoldFrames} />
        <Monitor x={4.4} ry={-0.35} mats={mats} hue={mats.yellow} urls={rot(2)} hold={imageHoldFrames} />
      </group>
      {/* keyboard + mouse */}
      <Box p={[-0.6, 2.62, -2.9]} s={[3.2, 0.12, 1.0]} m={mats.dark} />
      <Box p={[2.0, 2.62, -2.9]} s={[0.5, 0.12, 0.8]} m={mats.dark} />

      {/* PC tower with glowing edge */}
      <Box p={[7.6, 2.0, -4.6]} s={[1.6, 3.2, 2.2]} m={mats.dark} />
      <Box p={[7.6, 2.0, -3.45]} s={[0.12, 2.8, 0.1]} m={mats.accent} />

      {/* 3 stations: extra keyboards + mice + chairs so 3 people can play at once (x = -4.5, 0, 4.5) */}
      <Box p={[-5.0, 2.62, -2.9]} s={[3.0, 0.12, 1.0]} m={mats.dark} />
      <Box p={[-2.7, 2.62, -2.9]} s={[0.5, 0.12, 0.8]} m={mats.dark} />
      <Box p={[4.0, 2.62, -2.9]} s={[3.0, 0.12, 1.0]} m={mats.dark} />
      <Box p={[6.3, 2.62, -2.9]} s={[0.5, 0.12, 0.8]} m={mats.dark} />
      {[-4.5, 4.5].map((cx) => (
        <group key={cx}>
          <Box p={[cx, 1.5, -1.2]} s={[2.4, 0.4, 2.2]} m={mats.chair} />
          <Box p={[cx, 3.4, -0.2]} s={[2.4, 3.6, 0.4]} m={mats.chair} />
          <Box p={[cx, 0.75, -1.2]} s={[0.35, 1.5, 0.35]} m={mats.dark} />
          <Box p={[cx, 0.1, -1.2]} s={[2.2, 0.2, 2.2]} m={mats.dark} />
        </group>
      ))}

      {/* Gaming chair (back to camera, facing desk) */}
      <Box p={[0, 1.5, -1.2]} s={[2.4, 0.4, 2.2]} m={mats.chair} />
      <Box p={[0, 3.4, -0.2]} s={[2.4, 3.6, 0.4]} m={mats.chair} />
      <Box p={[0, 0.75, -1.2]} s={[0.35, 1.5, 0.35]} m={mats.dark} />
      <Box p={[0, 0.1, -1.2]} s={[2.2, 0.2, 2.2]} m={mats.dark} />

      {/* Five-day gaming binge cue: a fast-moving clock and five day markers light up in sequence. */}
      <mesh position={[9.1, 7.7, -6.62]}>
        <circleGeometry args={[1.25, 32]} />
        <meshBasicMaterial color="#e9edf4" />
      </mesh>
      <mesh position={[9.1, 7.7, -6.55]}>
        <circleGeometry args={[1.08, 32]} />
        <meshBasicMaterial color="#263044" />
      </mesh>
      <Box p={[9.1, 7.7, -6.42]} s={[0.1, 1.55, 0.08]} m={mats.white} r={[0, 0, -frame * 0.22]} />
      <Box p={[9.1, 8.05, -6.36]} s={[0.1, 0.85, 0.08]} m={mats.accent} r={[0, 0, frame * 0.11]} />
      {Array.from({ length: 5 }).map((_, i) => (
        <Box key={`day-${i}`} p={[7.55 + i * 0.72, 5.85, -6.55]} s={[0.42, 0.22, 0.08]} m={i < daysElapsed ? mats.yellow : mats.dark} />
      ))}

      {/* Shelf with trophies on the right wall */}
      <Box p={[11.8, 6, -1]} s={[0.8, 0.25, 6]} m={mats.shelf} />
      <Box p={[11.8, 6.7, -2.5]} s={[0.5, 1.0, 0.5]} m={mats.yellow} />
      <Box p={[11.8, 6.7, 0.5]} s={[0.5, 1.0, 0.5]} m={mats.cyan} />

      {/* Poster on back wall + bean bag on the left */}
      <Box p={[-8.5, 7.5, -6.7]} s={[3.5, 4.5, 0.1]} m={mats.accent} />
      <Box p={[-8.5, 7.5, -6.62]} s={[2.5, 3.2, 0.05]} m={mats.dark} />
      <Box p={[-9.5, 1.0, 2.5]} s={[3.6, 2.0, 3.6]} m={mats.bean} />

      {/* Night dimming overlay replacement: tint ceiling light off when it's day */}
      {!isNight && <Box p={[0, 11.9, 0]} s={[26, 0.2, 20]} m={mats.white} />}
    </group>
  );
});

export default GamingRoom;
