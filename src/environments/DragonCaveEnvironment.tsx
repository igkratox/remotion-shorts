import React from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';
import { Box, Cyl } from './kit';

/**
 * DragonCaveEnvironment:
 * Pitch-black underground cavern with giant blocky Roblox-style dragon face,
 * glowing blood-red slit eyes that slowly open, scar, jagged teeth, nostril smoke, and red flash.
 */
export const DragonCaveEnvironment: React.FC<{
  flashRed?: boolean;
  sceneStartFrame?: number;
}> = ({ flashRed = false, sceneStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - sceneStartFrame);
  const t = frame / 17;
  const activeFlash = flashRed || localFrame >= 38;

  // Slowly open eyes from closed slit (0.04) to full open (1.0) over ~22 frames in dark cave;
  // during activeFlash, eyes are wide open (1.0).
  const eyeOpen = activeFlash ? 1.0 : Math.min(1.0, Math.max(0.04, (localFrame - 2) / 20));
  // Eyes/head slowly turn to lock straight onto the camera
  const headTurnY = activeFlash ? 0 : (1 - Math.min(1, localFrame / 28)) * 0.22;
  const headBreathY = Math.sin(t * 2.2) * 0.14;
  const smokePuff = Math.sin(t * 3.5);

  const scaleMain = activeFlash ? '#451218' : '#18080c';
  const scaleDark = activeFlash ? '#2c090d' : '#100508';
  const hornCol = activeFlash ? '#5c1d24' : '#261015';

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Pitch-Black Subterranean Cavern Backdrop */}
      <mesh position={[0, 8, -18]}>
        <planeGeometry args={[90, 70]} />
        <meshBasicMaterial color={activeFlash ? '#1a0406' : '#010103'} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[90, 90]} />
        <meshBasicMaterial color={activeFlash ? '#140305' : '#020204'} />
      </mesh>

      {/* Subtle Cavern Rock Pillars framing the sides */}
      {[-11, 11].map((rx, i) => (
        <group key={`rock${i}`} position={[rx, 0, -4]}>
          <Cyl p={[0, 7, 0]} rt={2.2} rb={3.4} h={14} c={activeFlash ? '#24080b' : '#080406'} />
          <Cyl p={[rx > 0 ? -1.5 : 1.5, 12, 1]} rt={2.8} rb={1.6} h={8} c={activeFlash ? '#1f0609' : '#060305'} />
        </group>
      ))}

      {/* Red eye-glow light illuminating the dragon's face in pitch black */}
      <pointLight position={[0, 5.5, 5.5]} color="#ff1111" intensity={eyeOpen * 6.5} distance={22} />

      {/* Crimson Lightning / Cavern Flare when activeFlash is active */}
      {activeFlash && (
        <>
          <pointLight position={[0, 8, 10]} color="#ff2222" intensity={18.0} distance={50} />
          <directionalLight position={[0, 12, 15]} color="#ff3333" intensity={3.5} />
        </>
      )}

      {/* 2. Colossal Ancient Dragon Head Model */}
      <group position={[0, 3.6 + headBreathY, -1.0]} rotation={[0, headTurnY, 0]}>
        {/* Main Head Cranium */}
        <Box p={[0, 1.4, -0.4]} s={[7.2, 4.4, 6.2]} c={scaleMain} />
        {/* Sculpted Angry Brow Ridges */}
        {[-1, 1].map((s) => (
          <Box
            key={`brow${s}`}
            p={[s * 1.9, 2.75, 2.85]}
            r={[0.1, 0, s * -0.24]}
            s={[2.8, 0.72, 1.4]}
            c={scaleDark}
          />
        ))}

        {/* Snout / Muzzle projecting forward */}
        <Box p={[0, 0.15, 4.4]} s={[4.6, 2.4, 4.8]} c={scaleDark} />
        <Box p={[0, 0.95, 5.2]} s={[3.6, 1.3, 3.6]} c={scaleMain} />

        {/* Glowing Nostrils & Smoke */}
        {[-1.1, 1.1].map((s) => (
          <group key={`nostril${s}`} position={[s, 1.15, 7.05]}>
            <Box s={[0.65, 0.45, 0.35]} c={flashRed ? '#ff3300' : '#1a0505'} />
            <mesh position={[s * 0.2, 0.55 + smokePuff * 0.18, 0.35]}>
              <sphereGeometry args={[0.42, 8, 8]} />
              <meshBasicMaterial color={flashRed ? '#f97316' : '#475569'} transparent opacity={0.45 * eyeOpen} />
            </mesh>
            <mesh position={[s * 0.45, 1.15 + smokePuff * 0.25, 0.65]}>
              <sphereGeometry args={[0.58, 8, 8]} />
              <meshBasicMaterial color={flashRed ? '#dc2626' : '#334155'} transparent opacity={0.3 * eyeOpen} />
            </mesh>
          </group>
        ))}

        {/* Massive Curved Horns */}
        {[-1, 1].map((s) => (
          <group key={`horn${s}`} position={[s * 2.9, 3.2, -0.8]} rotation={[-0.35, s * 0.25, s * -0.35]}>
            <Cyl p={[0, 2.0, 0]} rt={0.62} rb={1.05} h={4.0} c={hornCol} />
            <Cyl p={[0, 4.8, -0.5]} r={[-0.3, 0, 0]} rt={0.28} rb={0.62} h={2.8} c={hornCol} />
            <Cyl p={[0, 6.7, -1.3]} r={[-0.5, 0, 0]} rt={0.08} rb={0.28} h={2.0} c="#3f3f46" />
          </group>
        ))}

        {/* Crown Spikes */}
        {[-1.5, 0, 1.5].map((x, idx) => (
          <Cyl key={`spike${idx}`} p={[x, 3.9, -1.2]} r={[-0.3, 0, 0]} rt={0.08} rb={0.38} h={1.8} c={hornCol} />
        ))}

        {/* Lower Jaw & Fiery Mouth Interior */}
        <group position={[0, -1.45, 3.8]} rotation={[flashRed ? 0.38 : 0.18, 0, 0]}>
          <Box p={[0, -0.35, 0]} s={[4.4, 1.2, 5.2]} c={scaleDark} />
          {/* Glowing magma throat inside jaw */}
          <mesh position={[0, 0.3, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.4, 3.8]} />
            <meshBasicMaterial color={flashRed ? '#ff4500' : '#450a0a'} />
          </mesh>
          {/* Lower Jaw Fangs */}
          {[-1.6, -1.0, -0.4, 0.4, 1.0, 1.6].map((x, i) => (
            <mesh key={`lt${i}`} position={[x, 0.55, 2.1 - Math.abs(x) * 0.25]}>
              <coneGeometry args={[0.18, 0.85, 4]} />
              <meshBasicMaterial color={flashRed ? '#f8fafc' : '#94a3b8'} />
            </mesh>
          ))}
        </group>

        {/* Upper Jaw Jagged Fangs */}
        {[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((x, i) => (
          <mesh key={`ut${i}`} position={[x, -0.95, 5.8 - Math.abs(x) * 0.35]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.21, 1.05, 4]} />
            <meshBasicMaterial color={flashRed ? '#ffffff' : '#cbd5e1'} />
          </mesh>
        ))}

        {/* Battle Scar across Left Eye */}
        <mesh position={[-1.95, 1.85, 2.95]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.22, 2.9, 0.15]} />
          <meshBasicMaterial color="#991b1b" />
        </mesh>

        {/* 3. HUGE GLOWING BLOOD-RED SLIT EYES (Slowly opening via eyeOpen) */}
        {[-1, 1].map((s) => (
          <group
            key={`eye${s}`}
            position={[s * 1.95, 1.85, 2.88]}
            rotation={[0, s * 0.12, s * -0.16]}
            scale={[1, eyeOpen, 1]}
          >
            {/* Outer Crimson Glow Aura */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.65, 1.05, 0.18]} />
              <meshBasicMaterial color="#991b1b" />
            </mesh>
            {/* Main Blood-Red Sclera */}
            <mesh position={[0, 0, 0.08]}>
              <boxGeometry args={[1.42, 0.82, 0.18]} />
              <meshBasicMaterial color="#ff0000" />
            </mesh>
            {/* Inner Fiery Orange-Red Highlight */}
            <mesh position={[0, 0, 0.16]}>
              <boxGeometry args={[1.05, 0.58, 0.12]} />
              <meshBasicMaterial color="#ff5533" />
            </mesh>
            {/* Sharp Vertical Black Slit Pupil */}
            <mesh position={[0, 0, 0.24]}>
              <boxGeometry args={[0.18, 0.78, 0.08]} />
              <meshBasicMaterial color="#000000" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/**
 * MountainDragonEnvironment:
 * Stormy night sky behind jagged mountain ridge with colossal winged dragon silhouette,
 * glowing red eyes, lightning bolts, and heavy rain.
 */
export const MountainDragonEnvironment: React.FC<{
  isNight?: boolean;
  flashRed?: boolean;
  sceneStartFrame?: number;
}> = ({ isNight = true, flashRed = false, sceneStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - sceneStartFrame);
  const t = frame / 17;
  const wingFlap = Math.sin(t * 4.8) * 0.26;
  const hoverY = Math.sin(t * 2.4) * 0.85;
  const turningToLight = !isNight;
  const lightProgress = turningToLight ? Math.min(1, localFrame / 32) : 0;

  // Rain streaks close to camera (only when isNight is true)
  const rainDrops = isNight
    ? Array.from({ length: 40 }).map((_, i) => {
        const rx = ((i * 11) % 32) - 16;
        const rz = ((i * 7) % 18) + 2;
        const ry = 28 - ((t * 40 + i * 2.1) % 28);
        return { x: rx, y: ry, z: rz };
      })
    : [];

  // Consistent dark-crimson dragon scales matching DragonCaveEnvironment, turning to golden-white light on impact
  const bodyCol = turningToLight
    ? lightProgress > 0.55
      ? '#ffffff'
      : '#fde047'
    : flashRed
    ? '#451218'
    : '#2b1018';
  const darkCol = turningToLight
    ? lightProgress > 0.55
      ? '#fef08a'
      : '#facc15'
    : flashRed
    ? '#2c090d'
    : '#1a080e';
  const hornCol = turningToLight ? '#fef08a' : flashRed ? '#7f1d1d' : '#4c1d28';
  const wingCol = turningToLight
    ? lightProgress > 0.55
      ? '#fef08a'
      : '#eab308'
    : '#14060b';
  const rimCol = turningToLight ? '#ffffff' : flashRed ? '#ff4500' : '#dc2626';
  const dragonScale = turningToLight ? Math.max(0.25, 1.75 * (1 - lightProgress * 0.55)) : 1.75;

  return (
    <group position={[0, 0, 0]}>
      {/* Deep Stormy Sky Backdrop (high contrast so golden explosion & dragon silhouette pop clearly) */}
      <mesh position={[0, 18, -28]}>
        <planeGeometry args={[150, 110]} />
        <meshBasicMaterial
          color={
            turningToLight
              ? lightProgress > 0.65
                ? '#1e3a8a'
                : '#172554'
              : flashRed
              ? '#2a080e'
              : '#151e32'
          }
        />
      </mesh>

      {/* Ground plane so wide tracking shots never show empty void below mountains */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshBasicMaterial color={turningToLight ? '#1e293b' : '#05070c'} />
      </mesh>

      {/* Giant Crackling Lightning Bolts in the Sky behind the Dragon */}
      {[-11, 10].map((lx, i) => (
        <group key={`bolt${i}`} position={[lx, 22, -22]} rotation={[0, 0, i === 0 ? 0.18 : -0.22]}>
          <mesh>
            <boxGeometry args={[0.45, 28, 0.2]} />
            <meshBasicMaterial color={turningToLight ? '#fef08a' : flashRed ? '#fca5a5' : '#e0f2fe'} />
          </mesh>
          <mesh position={[i === 0 ? 1.4 : -1.4, -3, 0]} rotation={[0, 0, i === 0 ? -0.55 : 0.55]}>
            <boxGeometry args={[0.28, 11, 0.2]} />
            <meshBasicMaterial color={turningToLight ? '#ffffff' : flashRed ? '#ef4444' : '#7dd3fc'} />
          </mesh>
        </group>
      ))}

      {/* Jagged Mountain Peaks in Foreground/Midground */}
      <group position={[0, -1, -15]}>
        {[-26, -13, 0, 13, 26].map((mx, idx) => (
          <mesh key={`mtn${idx}`} position={[mx, 5.0 + (idx % 2) * 1.8, 0]}>
            <coneGeometry args={[9.5, 14, 4]} />
            <meshBasicMaterial
              color={
                turningToLight
                  ? idx % 2 === 0
                    ? '#1e293b'
                    : '#334155'
                  : idx % 2 === 0
                  ? '#090d16'
                  : '#111827'
              }
            />
          </mesh>
        ))}
      </group>

      {/* Cinematic Golden Shockwave Rings & Light Beams when BOOM / Dragon turns to light */}
      {turningToLight && (
        <group position={[0, 16.5, -15.5]}>
          {/* Crisp expanding outer shockwave ring */}
          <mesh scale={[1 + lightProgress * 6.5, 1 + lightProgress * 6.5, 1]}>
            <ringGeometry args={[2.2, 2.85, 36]} />
            <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          {/* Second golden energy wave */}
          <mesh scale={[0.6 + lightProgress * 4.2, 0.6 + lightProgress * 4.2, 1]}>
            <ringGeometry args={[1.8, 2.5, 32]} />
            <meshBasicMaterial color="#facc15" side={THREE.DoubleSide} />
          </mesh>
          {/* Radiant golden starburst beams behind dragon (does not obscure foreground) */}
          {[0, 1, 2, 3, 4, 5].map((b) => (
            <mesh key={`beam${b}`} position={[0, 0, -1.5]} rotation={[0, 0, (b * Math.PI) / 6 + t * 0.8]}>
              <boxGeometry args={[0.85, 26.0 * (0.5 + lightProgress * 0.8), 0.1]} />
              <meshBasicMaterial color={b % 2 === 0 ? '#fef08a' : '#facc15'} />
            </mesh>
          ))}
          <pointLight color="#ffd700" intensity={12.0} distance={60} />
        </group>
      )}

      {/* Colossal Winged Dragon Flying in the Sky (Consistent detailed head & scar matching DragonCave) */}
      <group
        position={[0, 9.2 + hoverY + lightProgress * 3.5, -18]}
        scale={[dragonScale, dragonScale, dragonScale]}
      >
        {/* Dragon Torso & Armored Belly Scales */}
        <Box p={[0, 2.5, 0]} s={[4.6, 7.0, 3.6]} c={bodyCol} />
        {/* Glowing Crimson/Golden Chest Core */}
        <mesh position={[0, 3.2, 1.85]}>
          <boxGeometry args={[1.9, 3.4, 0.22]} />
          <meshBasicMaterial color={turningToLight ? '#ffffff' : flashRed ? '#ff2200' : '#dc2626'} />
        </mesh>

        {/* Neck & Detailed Intimidating Dragon Head */}
        <group position={[0, 6.2, 0.6]} rotation={[0.18, 0, 0]}>
          <Cyl p={[0, 2.0, 0]} rt={1.25} rb={1.8} h={4.5} c={bodyCol} />
          <group position={[0, 4.4, 0.8]} rotation={[-0.22, 0, 0]}>
            {/* Main Cranium & Snout */}
            <Box p={[0, 0.7, 0.6]} s={[3.2, 2.1, 3.2]} c={bodyCol} />
            <Box p={[0, 0.1, 2.6]} s={[2.2, 1.2, 2.4]} c={darkCol} />
            {/* Angry Sculpted Brow Ridges */}
            {[-1, 1].map((s) => (
              <Box
                key={`mbrow${s}`}
                p={[s * 0.95, 1.35, 1.95]}
                r={[0.1, 0, s * -0.24]}
                s={[1.3, 0.36, 0.8]}
                c={darkCol}
              />
            ))}
            {/* Battle Scar across Left Eye */}
            <mesh position={[-0.95, 0.88, 2.28]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.14, 1.35, 0.1]} />
              <meshBasicMaterial color={turningToLight ? '#ffffff' : '#991b1b'} />
            </mesh>
            {/* Massive Curved Horns & Crown Spikes */}
            {[-1, 1].map((s) => (
              <group key={`mhorn${s}`} position={[s * 1.35, 1.6, -0.4]} rotation={[-0.45, s * 0.25, s * -0.3]}>
                <Cyl p={[0, 1.2, 0]} rt={0.22} rb={0.48} h={2.4} c={hornCol} />
                <Cyl p={[0, 2.8, -0.3]} r={[-0.35, 0, 0]} rt={0.08} rb={0.22} h={1.6} c={hornCol} />
              </group>
            ))}
            {/* Bright Glowing Slit Dragon Eyes */}
            {[-1, 1].map((s) => (
              <group key={`meye${s}`} position={[s * 1.05, 1.04, 2.35]}>
                <mesh>
                  <boxGeometry args={[0.72, 0.44, 0.18]} />
                  <meshBasicMaterial color={turningToLight ? '#ffffff' : '#ff0000'} />
                </mesh>
                {!turningToLight && (
                  <mesh position={[0, 0, 0.10]}>
                    <boxGeometry args={[0.14, 0.40, 0.06]} />
                    <meshBasicMaterial color="#000000" />
                  </mesh>
                )}
              </group>
            ))}
            {/* Jagged Upper Fangs & Fiery Roaring Mouth */}
            <mesh position={[0, -0.35, 2.55]}>
              <boxGeometry args={[1.6, 0.72, 0.4]} />
              <meshBasicMaterial color={turningToLight ? '#ffffff' : '#ff4500'} />
            </mesh>
            {[-0.65, -0.25, 0.25, 0.65].map((tx, ti) => (
              <mesh key={`mt${ti}`} position={[tx, -0.1, 3.5]} rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[0.12, 0.55, 4]} />
                <meshBasicMaterial color="#f8fafc" />
              </mesh>
            ))}
            {/* Crimson Fire Attack Beam when flashRed is true */}
            {flashRed && !turningToLight && (
              <group position={[0, -1.2, 8.2]} rotation={[Math.PI / 2.35, 0, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.65, 2.4, 14.0, 12]} />
                  <meshBasicMaterial color="#ff2200" transparent opacity={0.85} />
                </mesh>
                <mesh>
                  <cylinderGeometry args={[0.28, 1.15, 14.2, 12]} />
                  <meshBasicMaterial color="#fef08a" />
                </mesh>
              </group>
            )}
          </group>
        </group>

        {/* Colossal Spread Dragon Wings */}
        {[-1, 1].map((s) => (
          <group key={`mwing${s}`} position={[s * 2.1, 5.2, -0.4]} rotation={[0, 0, s * wingFlap]}>
            {/* Wing Arm */}
            <Cyl p={[s * 4.8, 2.3, 0]} r={[0, 0, s * -0.6]} rt={0.38} rb={0.65} h={11.2} c={bodyCol} />
            {/* Wing Membrane */}
            <mesh position={[s * 6.5, 0.8, -0.2]} rotation={[0, 0, s * -0.18]}>
              <boxGeometry args={[12.4, 7.6, 0.2]} />
              <meshBasicMaterial color={wingCol} />
            </mesh>
            {/* Wing Rim Accent */}
            <mesh position={[s * 6.5, 4.5, -0.15]} rotation={[0, 0, s * -0.18]}>
              <boxGeometry args={[12.4, 0.38, 0.24]} />
              <meshBasicMaterial color={rimCol} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Pouring Rain Streaks */}
      {rainDrops.map((d, idx) => (
        <mesh key={`mrain${idx}`} position={[d.x, d.y, d.z]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.06, 1.9, 0.06]} />
          <meshBasicMaterial color="#94a3b8" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
};
