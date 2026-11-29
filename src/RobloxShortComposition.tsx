import React from 'react';
import * as THREE from 'three';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { AnimationMode, CharacterId, CharacterKeyframe, CameraShot, RobloxShortStory } from './types/schema';
import { R6Character } from './components/R6Character';
import { AnimalActor, AnimalLook } from './components/AnimalActor';
import { GlbModel } from './components/GlbModel';
import { VillainGear } from './characters/VillainGear';
import { EnvironmentSwitch } from './environments/Environments';
import { ShortsHUD } from './components/ShortsHUD';
import { CURRENT_STORY } from './story/currentStory';
import { lookForActor } from './characters/look';
import { LOCATION_INFO } from './environments/locations';

const ANIM_BLEND_FRAMES = 4;

/**
 * Snappy spring-overshoot curve (from town-story-engine Bounce Style):
 * snaps fast in the first ~3 frames, overshoots ~12% past target, settles back once.
 */
function springSnap(u: number, overshoot = 0.12): number {
  const c = Math.max(0, Math.min(1, u));
  if (c >= 1) return 1;
  return 1 - Math.exp(-6.5 * c) * Math.cos(c * Math.PI * 1.45) * (1 + overshoot * (1 - c));
}

interface EvaluatedCharacterState extends CharacterKeyframe {
  prevAnim?: AnimationMode;
  animBlend: number;
}

function evaluateCharacterKeyframes(keyframes: CharacterKeyframe[], frame: number): EvaluatedCharacterState {
  if (keyframes.length === 1 || frame <= keyframes[0].frame) {
    return { ...keyframes[0], animBlend: 1 };
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return { ...last, animBlend: 1 };
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const k0 = keyframes[i];
    const k1 = keyframes[i + 1];
    if (frame >= k0.frame && frame <= k1.frame) {
      const span = Math.max(1, k1.frame - k0.frame);
      const t = (frame - k0.frame) / span;
      const prevAnim = i > 0 ? keyframes[i - 1].anim : undefined;
      const rawBlend = Math.min(1, (frame - k0.frame) / ANIM_BLEND_FRAMES);
      const animBlend = prevAnim && prevAnim !== k0.anim ? springSnap(rawBlend, 0.14) : 1;
      // Snappy spring-ease on rotation turns; linear on walking/position travel
      const rotT = k0.anim === 'walk' || k0.anim === 'sprint' ? t : springSnap(Math.min(1, t * 1.6), 0.10);
      return {
        frame,
        position: [
          THREE.MathUtils.lerp(k0.position[0], k1.position[0], t),
          THREE.MathUtils.lerp(k0.position[1], k1.position[1], t),
          THREE.MathUtils.lerp(k0.position[2], k1.position[2], t),
        ],
        rotationY: THREE.MathUtils.lerp(k0.rotationY, k1.rotationY, rotT),
        rotationX: THREE.MathUtils.lerp(k0.rotationX ?? 0, k1.rotationX ?? 0, rotT),
        rotationZ: THREE.MathUtils.lerp(k0.rotationZ ?? 0, k1.rotationZ ?? 0, rotT),
        anim: k0.anim,
        prevAnim,
        animBlend,
        expression: k0.expression,
        prop: k0.prop,
        chatBubble: k0.chatBubble,
        glowColor: k0.glowColor || k1.glowColor,
        glowIntensity: THREE.MathUtils.lerp(k0.glowIntensity ?? 0, k1.glowIntensity ?? 0, t),
      };
    }
  }

  return { ...last, animBlend: 1 };
}

const CameraRig: React.FC<{ shots: CameraShot[]; frame: number }> = ({ shots, frame }) => {
  const { camera } = useThree();

  const activeShot =
    shots.find((s) => frame >= s.startFrame && frame <= s.endFrame) ||
    shots[shots.length - 1];

  const rawProgress = interpolate(
    frame,
    [activeShot.startFrame, Math.max(activeShot.startFrame + 1, activeShot.endFrame)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  // Camera never bounces: opens every shot already moving, eases out, and keeps drifting slowly (town-story-engine style)
  const easeOut = 1 - Math.pow(1 - rawProgress, 2.2);
  const progress = 0.25 * rawProgress + 0.75 * easeOut;

  const shakeAmp = activeShot.shake ?? 0;
  const shakeX = shakeAmp ? Math.sin(frame * 1.9) * shakeAmp : 0;
  const shakeY = shakeAmp ? Math.cos(frame * 2.3) * shakeAmp : 0;

  const camX = THREE.MathUtils.lerp(activeShot.fromPos[0], activeShot.toPos[0], progress) + shakeX;
  const camY = THREE.MathUtils.lerp(activeShot.fromPos[1], activeShot.toPos[1], progress) + shakeY;
  const camZ = THREE.MathUtils.lerp(activeShot.fromPos[2], activeShot.toPos[2], progress);

  const targetX = THREE.MathUtils.lerp(activeShot.fromTarget[0], activeShot.toTarget[0], progress);
  const targetY = THREE.MathUtils.lerp(activeShot.fromTarget[1], activeShot.toTarget[1], progress);
  const targetZ = THREE.MathUtils.lerp(activeShot.fromTarget[2], activeShot.toTarget[2], progress);

  camera.position.set(camX, camY, camZ);
  if ('fov' in camera && activeShot.fov) {
    (camera as THREE.PerspectiveCamera).fov = activeShot.fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(targetX, targetY, targetZ);
  if (activeShot.roll) {
    camera.rotateZ(THREE.MathUtils.degToRad(activeShot.roll));
  }

  return null;
};

const RainOverlay3D: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / 17;
  const drops = Array.from({ length: 48 }).map((_, i) => {
    const rx = ((i * 7.3) % 24) - 12;
    const rz = ((i * 5.1) % 14) - 2;
    const ry = 18 - ((t * 36 + i * 1.7) % 18);
    return { x: rx, y: ry, z: rz };
  });
  return (
    <group>
      {drops.map((d, idx) => (
        <mesh key={`rain3d_${idx}`} position={[d.x, d.y, d.z]} rotation={[0, 0, -0.07]}>
          <boxGeometry args={[0.045, 1.55, 0.045]} />
          <meshBasicMaterial color="#94a3b8" transparent opacity={0.58} />
        </mesh>
      ))}
    </group>
  );
};

const SkyCrackOverlay3D: React.FC<{ frame: number; sceneStartFrame: number }> = ({ frame, sceneStartFrame }) => {
  const t = frame / 17;
  const openProg = Math.min(1, Math.max(0.15, (frame - sceneStartFrame + 4) / 14));
  return (
    <group position={[0, 17.5, -7.5]}>
      {/* Dark rolling storm cloud clusters around the rift */}
      {[-9.5, -4.8, 0, 4.8, 9.5].map((cx, ci) => (
        <mesh key={`scloud_${ci}`} position={[cx, 2.2 + (ci % 2) * 1.1, -1.8]} scale={[2.6, 1.1, 1.2]}>
          <dodecahedronGeometry args={[2.2, 1]} />
          <meshBasicMaterial color={ci % 2 === 0 ? '#090514' : '#110926'} />
        </mesh>
      ))}
      {/* Main Supernatural Dimensional Sky Crack (Glowing Violet Outer Rift + Pitch-Black Abyssal Core) */}
      <group scale={[openProg, 0.75 + openProg * 0.25, 1]}>
        {/* Outer purple-magenta rift glow */}
        <mesh rotation={[0, 0, -0.14]}>
          <boxGeometry args={[18.5, 2.1, 0.3]} />
          <meshBasicMaterial color="#9333EA" />
        </mesh>
        <mesh position={[0, 0, 0.12]} rotation={[0, 0, -0.14]}>
          <boxGeometry args={[16.2, 1.25, 0.3]} />
          <meshBasicMaterial color="#E879F9" />
        </mesh>
        {/* Jagged pitch-black dimensional tear center */}
        <mesh position={[0, 0, 0.24]} rotation={[0, 0, -0.14]}>
          <boxGeometry args={[14.5, 0.68, 0.3]} />
          <meshBasicMaterial color="#030108" />
        </mesh>
        {/* Jagged branching dimensional fracture bolts */}
        {[-6.2, -2.8, 0.8, 4.2, 6.8].map((bx, bi) => (
          <group key={`riftb_${bi}`} position={[bx, (bi % 2 === 0 ? 1 : -1) * 1.1, 0.15]} rotation={[0, 0, bi % 2 === 0 ? 0.55 : -0.62]}>
            <mesh>
              <boxGeometry args={[0.36, 4.4, 0.2]} />
              <meshBasicMaterial color={bi % 2 === 0 ? '#F0ABFC' : '#A855F7'} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Crackling purple lightning bolts descending from the sky rift */}
      {Math.sin(t * 14) > -0.2 && (
        <group position={[Math.sin(t * 7) * 3.5, -4.5, 0.4]} rotation={[0, 0, 0.18]}>
          <mesh>
            <boxGeometry args={[0.28, 9.5, 0.18]} />
            <meshBasicMaterial color="#F3E8FF" />
          </mesh>
        </group>
      )}
      <pointLight color="#A855F7" intensity={9.5} distance={48} />
    </group>
  );
};

const DarkProjectile3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['darkProjectile']>;
}> = ({ frame, cfg }) => {
  const { startFrame, impactFrame, cutToBlackFrame, fromPos, toPos } = cfg;
  const t = frame / 17;
  if (frame < startFrame || frame >= cutToBlackFrame) return null;

  if (frame < impactFrame) {
    const prog = Math.min(1, Math.max(0, (frame - startFrame) / Math.max(1, impactFrame - startFrame)));
    const x = THREE.MathUtils.lerp(fromPos[0], toPos[0], prog);
    const y = THREE.MathUtils.lerp(fromPos[1], toPos[1], prog);
    const z = THREE.MathUtils.lerp(fromPos[2], toPos[2], prog);
    const dx = toPos[0] - fromPos[0];
    const dy = toPos[1] - fromPos[1];
    const dz = toPos[2] - fromPos[2];
    const trailAngleZ = Math.atan2(dx, -dy);
    return (
      <group position={[x, y, z]}>
        {/* Pitch-black void core */}
        <mesh>
          <sphereGeometry args={[1.15, 20, 20]} />
          <meshBasicMaterial color="#05010A" />
        </mesh>
        {/* Glowing dark-purple plasma outer shell */}
        <mesh scale={[1.25 + Math.sin(t * 18) * 0.15, 1.25 + Math.sin(t * 18) * 0.15, 1.25 + Math.sin(t * 18) * 0.15]}>
          <sphereGeometry args={[1.38, 20, 20]} />
          <meshBasicMaterial color="#9333EA" transparent opacity={0.72} />
        </mesh>
        {/* Spinning chaotic dark-energy rings */}
        <mesh rotation={[t * 8, t * 6, 0]}>
          <torusGeometry args={[1.95, 0.15, 10, 28]} />
          <meshBasicMaterial color="#E879F9" />
        </mesh>
        <mesh rotation={[-t * 7, 0, t * 9]}>
          <torusGeometry args={[2.25, 0.12, 10, 28]} />
          <meshBasicMaterial color="#090514" />
        </mesh>
        {/* Trailing dark-purple energy beam wake */}
        <group rotation={[0, 0, trailAngleZ]} position={[-dx * 0.12, -dy * 0.12, -dz * 0.12]}>
          <mesh>
            <cylinderGeometry args={[0.35, 1.25, 5.5, 12]} />
            <meshBasicMaterial color="#A855F7" transparent opacity={0.68} />
          </mesh>
        </group>
        <pointLight color="#A855F7" intensity={14.0} distance={32} />
      </group>
    );
  }

  // Impact Explosion & Shockwave phase (impactFrame <= frame < cutToBlackFrame)
  const expProg = Math.min(1, Math.max(0, (frame - impactFrame) / Math.max(1, cutToBlackFrame - impactFrame)));
  const expScale = 1.0 + expProg * 14.0;
  return (
    <group position={toPos}>
      {/* Massive expanding dark-purple & black blast dome */}
      <mesh scale={[expScale * 0.7, expScale * 0.7, expScale * 0.7]}>
        <sphereGeometry args={[1.6, 24, 24]} />
        <meshBasicMaterial color="#9333EA" transparent opacity={0.88} />
      </mesh>
      <mesh scale={[expScale * 0.45, expScale * 0.45, expScale * 0.45]}>
        <sphereGeometry args={[1.5, 20, 20]} />
        <meshBasicMaterial color="#F3E8FF" />
      </mesh>
      {/* Explosive shockwave rings */}
      <mesh scale={[expScale * 1.15, expScale * 1.15, 1]}>
        <ringGeometry args={[1.4, 2.2, 36]} />
        <meshBasicMaterial color="#E879F9" side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0, 0]} scale={[expScale * 1.3, expScale * 1.3, 1]}>
        <ringGeometry args={[1.5, 2.3, 36]} />
        <meshBasicMaterial color="#090514" side={THREE.DoubleSide} />
      </mesh>
      <pointLight color="#E879F9" intensity={28.0} distance={80} />
    </group>
  );
};

const SmokeDustOverlay3D: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / 17;
  const puffs = Array.from({ length: 18 }).map((_, i) => {
    const baseX = ((i * 5.7) % 24) - 12;
    const x = baseX + Math.sin(t * 0.6 + i * 1.3) * 1.2;
    const y = 0.5 + ((i * 1.1 + t * 0.85) % 4.5);
    const z = ((i * 3.9) % 12) - 4;
    const s = 0.75 + (i % 4) * 0.35;
    return { x, y, z, s };
  });
  return (
    <group>
      {puffs.map((p, idx) => (
        <mesh key={`smoke_${idx}`} position={[p.x, p.y, p.z]} scale={[p.s, p.s * 0.7, p.s]}>
          <dodecahedronGeometry args={[0.9, 0]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#475569' : '#334155'} transparent opacity={0.34} />
        </mesh>
      ))}
    </group>
  );
};

const GoldenSparkOverlay3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['goldenSpark']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame || frame > cfg.endFrame) return null;
  const t = frame / 17;
  const pulse = 1 + Math.sin(t * 16) * 0.28;
  return (
    <group position={cfg.pos}>
      <mesh scale={[pulse, pulse, pulse]}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshBasicMaterial color="#FEF08A" />
      </mesh>
      <mesh rotation={[0, 0, t * 5]} scale={[pulse * 1.4, pulse * 1.4, 1]}>
        <ringGeometry args={[0.28, 0.42, 16]} />
        <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
      <pointLight color="#FACC15" intensity={5.5} distance={10} />
    </group>
  );
};

const GoldenOrbTransfer3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['goldenOrbTransfer']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame || frame > cfg.endFrame) return null;
  const t = frame / 17;
  const prog = Math.min(1, Math.max(0, (frame - cfg.startFrame) / Math.max(1, cfg.endFrame - cfg.startFrame)));
  const arcY = Math.sin(prog * Math.PI) * 1.6;
  const x = THREE.MathUtils.lerp(cfg.fromPos[0], cfg.toPos[0], prog);
  const y = THREE.MathUtils.lerp(cfg.fromPos[1], cfg.toPos[1], prog) + arcY;
  const z = THREE.MathUtils.lerp(cfg.fromPos[2], cfg.toPos[2], prog);
  const pulse = 1 + Math.sin(t * 14) * 0.16;
  return (
    <group position={[x, y, z]}>
      <mesh scale={[pulse, pulse, pulse]}>
        <sphereGeometry args={[0.52, 18, 18]} />
        <meshBasicMaterial color="#FEF9C3" />
      </mesh>
      <mesh scale={[pulse * 1.45, pulse * 1.45, pulse * 1.45]}>
        <sphereGeometry args={[0.68, 18, 18]} />
        <meshBasicMaterial color="#FACC15" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[t * 6, t * 4, 0]}>
        <torusGeometry args={[0.92, 0.08, 8, 24]} />
        <meshBasicMaterial color="#FDE047" />
      </mesh>
      <pointLight color="#FACC15" intensity={9.0} distance={18} />
    </group>
  );
};

const GoldenShieldOverlay3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['goldenShield']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame) return null;
  const t = frame / 17;
  const r = cfg.radius ?? 4.6;
  const openProg = Math.min(1, (frame - cfg.startFrame + 1) / 4);
  const isImpact = frame >= cfg.impactFrame && frame <= cfg.impactFrame + 10;
  const impProg = isImpact ? (frame - cfg.impactFrame) / 10 : 0;
  return (
    <group position={cfg.pos}>
      <mesh scale={[openProg, openProg, openProg]}>
        <sphereGeometry args={[r, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshBasicMaterial color="#FACC15" transparent opacity={0.28 + Math.sin(t * 10) * 0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh scale={[openProg, openProg, openProg]} rotation={[0, t * 1.2, 0]}>
        <sphereGeometry args={[r * 1.01, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshBasicMaterial color="#FEF08A" wireframe transparent opacity={0.58} />
      </mesh>
      {isImpact && (
        <group position={[0, r * 0.72, 0]}>
          <mesh scale={[1 + impProg * 4.5, 1 + impProg * 4.5, 1]}>
            <ringGeometry args={[0.9, 1.45, 28]} />
            <meshBasicMaterial color="#FEF08A" side={THREE.DoubleSide} transparent opacity={1 - impProg} />
          </mesh>
          <mesh scale={[1 + impProg * 3.8, 1 + impProg * 3.8, 1]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.8, 1.3, 28]} />
            <meshBasicMaterial color="#E879F9" side={THREE.DoubleSide} transparent opacity={1 - impProg} />
          </mesh>
          <pointLight color="#FEF08A" intensity={22.0} distance={40} />
        </group>
      )}
      <pointLight color="#FACC15" intensity={8.0} distance={22} />
    </group>
  );
};

const FloatingDebris3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['floatingDebris']>;
}> = ({ frame, cfg }) => {
  const t = frame / 17;
  const cx = cfg.centerPos?.[0] ?? 0;
  const cy = cfg.centerPos?.[1] ?? 1.5;
  const cz = cfg.centerPos?.[2] ?? 0;
  const isUpward = cfg.mode === 'upward';

  const rocks = Array.from({ length: 18 }).map((_, i) => {
    if (isUpward) {
      const rx = ((i * 5.7) % 18) - 9;
      const rz = ((i * 4.3) % 12) - 6;
      const ry = 0.4 + ((t * (2.6 + (i % 3) * 0.7) + i * 1.3) % 16.5);
      const pull = Math.min(1, ry / 17);
      return {
        x: THREE.MathUtils.lerp(rx, 0, pull * 0.6),
        y: ry,
        z: THREE.MathUtils.lerp(rz, -7.5, pull * 0.55),
        s: 0.14 + (i % 4) * 0.06,
        gold: i % 3 === 0,
      };
    }
    const ang = t * (0.9 + (i % 3) * 0.35) + i * 0.72;
    const rad = 1.6 + (i % 4) * 0.75;
    const ry = cy + ((i % 5) * 0.55) + Math.sin(t * 2.2 + i) * 0.35;
    return {
      x: cx + Math.cos(ang) * rad,
      y: ry,
      z: cz + Math.sin(ang) * rad,
      s: 0.12 + (i % 3) * 0.07,
      gold: i % 2 === 0,
    };
  });

  return (
    <group>
      {rocks.map((r, idx) => (
        <mesh key={`deb_${idx}`} position={[r.x, r.y, r.z]} rotation={[t * 1.4 + idx, t * 1.1, idx]}>
          <dodecahedronGeometry args={[r.s, 0]} />
          <meshBasicMaterial color={r.gold ? '#FDE047' : '#57534E'} transparent opacity={r.gold ? 0.85 : 0.9} />
        </mesh>
      ))}
    </group>
  );
};

const GoldenWave3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['goldenWave']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame || frame > cfg.endFrame) return null;
  const prog = Math.min(1, Math.max(0, (frame - cfg.startFrame) / Math.max(1, cfg.endFrame - cfg.startFrame)));
  const maxR = cfg.maxRadius ?? 13;
  const radius = 0.8 + prog * maxR;
  const fade = Math.max(0, 1 - prog * 0.85);
  const stopPos = cfg.stopProjectileAt;

  return (
    <group>
      <group position={cfg.origin}>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[radius, radius, 1]}>
          <ringGeometry args={[0.78, 1.0, 36]} />
          <meshBasicMaterial color="#FEF08A" side={THREE.DoubleSide} transparent opacity={fade} />
        </mesh>
        <mesh scale={[radius * 0.55, radius * 0.55, radius * 0.55]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshBasicMaterial color="#FACC15" transparent opacity={fade * 0.28} />
        </mesh>
        <pointLight color="#FEF08A" intensity={18 * fade} distance={38} />
      </group>
      {stopPos && prog < 0.75 && (
        <group position={stopPos}>
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i / 12) * Math.PI * 2 + prog * 3;
            const dist = prog * 3.2;
            const sc = Math.max(0.05, 1 - prog * 1.3);
            return (
              <mesh key={`shat_${i}`} position={[Math.cos(ang) * dist, Math.sin(ang * 1.3) * dist * 0.7, Math.sin(ang) * dist]} scale={[sc, sc, sc]}>
                <dodecahedronGeometry args={[0.24, 0]} />
                <meshBasicMaterial color={i % 2 === 0 ? '#A855F7' : '#FDE047'} transparent opacity={Math.max(0, 1 - prog * 1.35)} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};

const GroundOriginSymbol3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['groundOriginSymbol']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame) return null;
  const t = frame / 17;
  const open = Math.min(1, (frame - cfg.startFrame + 1) / 8);
  const pulse = 0.88 + Math.sin(t * 5) * 0.12;
  return (
    <group position={[cfg.pos[0], 0.06, cfg.pos[2]]} scale={[open, 1, open]}>
      <mesh rotation={[-Math.PI / 2, 0, t * 0.4]}>
        <ringGeometry args={[2.1, 2.35, 32]} />
        <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} transparent opacity={0.85 * pulse} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, -t * 0.6]}>
        <ringGeometry args={[1.25, 1.45, 28]} />
        <meshBasicMaterial color="#FEF08A" side={THREE.DoubleSide} transparent opacity={0.9 * pulse} />
      </mesh>
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((ang, i) => (
        <mesh key={`gsym_${i}`} position={[0, 0.01, 0]} rotation={[0, ang + t * 0.25, 0]}>
          <boxGeometry args={[4.4, 0.03, 0.14]} />
          <meshBasicMaterial color="#FEF9C3" transparent opacity={0.75 * pulse} />
        </mesh>
      ))}
      <pointLight position={[0, 0.8, 0]} color="#FACC15" intensity={6.5 * pulse} distance={14} />
    </group>
  );
};

const GoldenSkyCrack3D: React.FC<{
  frame: number;
  cfg: NonNullable<RobloxShortStory['scenes'][number]['goldenSkyCrack']>;
}> = ({ frame, cfg }) => {
  if (frame < cfg.startFrame) return null;
  const t = frame / 17;
  const openProg = Math.min(1, (frame - cfg.startFrame + 2) / 14);
  const widenProg =
    cfg.widenFrame != null && frame >= cfg.widenFrame
      ? Math.min(1, (frame - cfg.widenFrame) / 18)
      : 0;
  const scaleX = openProg * (1 + widenProg * 0.45);
  const scaleY = (0.7 + openProg * 0.35) * (1 + widenProg * 1.15);

  return (
    <group position={[0, 21.5, -10.5]}>
      {/* Radiant golden-white outer aura */}
      <group scale={[scaleX, scaleY, 1]}>
        <mesh rotation={[0, 0, -0.08]}>
          <boxGeometry args={[22, 3.2, 0.3]} />
          <meshBasicMaterial color="#FACC15" transparent opacity={0.75} />
        </mesh>
        <mesh position={[0, 0, 0.15]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[19, 2.0, 0.3]} />
          <meshBasicMaterial color="#FEF08A" transparent opacity={0.92} />
        </mesh>
        <mesh position={[0, 0, 0.28]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[16.5, 1.15, 0.3]} />
          <meshBasicMaterial color="#FFFBEB" />
        </mesh>
        {/* Golden fracture rays */}
        {[-6.5, -3.2, 0.2, 3.6, 6.8].map((bx, bi) => (
          <mesh
            key={`grift_${bi}`}
            position={[bx, (bi % 2 === 0 ? 1 : -1) * 1.3, 0.2]}
            rotation={[0, 0, bi % 2 === 0 ? 0.48 : -0.52]}
          >
            <boxGeometry args={[0.32, 5.0, 0.2]} />
            <meshBasicMaterial color={bi % 2 === 0 ? '#FFFBEB' : '#FDE047'} />
          </mesh>
        ))}
      </group>

      {/* Mysterious Humanoid Silhouette inside the blinding golden-white light (identity completely hidden) */}
      {cfg.showSilhouette && (
        <group position={[0, -0.6 + Math.sin(t * 2) * 0.12, 0.7]} scale={[1.15, 1.15, 1.15]}>
          {/* Backlit white-gold halo behind silhouette */}
          <mesh position={[0, 0.8, -0.25]}>
            <circleGeometry args={[2.9, 28]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
          </mesh>
          {/* Pitch-dark featureless humanoid silhouette: head, torso, arms, legs */}
          <mesh position={[0, 2.15, 0]}>
            <sphereGeometry args={[0.52, 16, 16]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[1.35, 1.7, 0.65]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
          <mesh position={[-0.95, 0.7, 0]} rotation={[0, 0, 0.14]}>
            <boxGeometry args={[0.45, 1.6, 0.45]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
          <mesh position={[0.95, 0.7, 0]} rotation={[0, 0, -0.14]}>
            <boxGeometry args={[0.45, 1.6, 0.45]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
          <mesh position={[-0.36, -0.85, 0]}>
            <boxGeometry args={[0.52, 1.6, 0.52]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
          <mesh position={[0.36, -0.85, 0]}>
            <boxGeometry args={[0.52, 1.6, 0.52]} />
            <meshBasicMaterial color="#07040C" />
          </mesh>
        </group>
      )}
      <pointLight color="#FEF08A" intensity={18.0} distance={75} />
    </group>
  );
};

const WorldLabel3D: React.FC<{ text: string; pos: [number, number, number]; color?: string; scale?: number }> = ({
  text,
  pos,
  color = '#FFFFFF',
  scale = 1,
}) => {
  const tex = React.useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 160;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = '900 72px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#0F172A';
    ctx.strokeText(text.slice(0, 20), c.width / 2, c.height / 2);
    ctx.fillStyle = color;
    ctx.fillText(text.slice(0, 20), c.width / 2, c.height / 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [text, color]);

  return (
    <sprite position={pos} scale={[4.8 * scale, 1.5 * scale, 1]}>
      <spriteMaterial map={tex} transparent depthWrite={false} />
    </sprite>
  );
};

export const RobloxShortComposition: React.FC<{ story?: RobloxShortStory }> = ({
  story = CURRENT_STORY,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const currentScene =
    story.scenes.find((s) => frame >= s.startFrame && frame < s.endFrame) ||
    story.scenes[story.scenes.length - 1];

  const exterior =
    currentScene.world?.exterior ??
    (LOCATION_INFO as Record<string, { exterior?: boolean }>)[currentScene.location]?.exterior ??
    true;
  const overview = currentScene.location === 'town_overview';
  const isBombTown = currentScene.location === 'bomb_town';
  const isDragonCave = currentScene.location === 'dragon_cave';
  const skyColor =
    currentScene.skyColor ||
    (isDragonCave ? '#010103' : currentScene.isNight ? '#090D16' : exterior ? '#38BDF8' : '#1E293B');
  const fogRange: [number, number] =
    currentScene.world?.fogRange ??
    (isBombTown ? [220, 520] : overview ? [140, 360] : exterior ? [55, 190] : [26, 68]);

  return (
    <AbsoluteFill style={{ backgroundColor: skyColor }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="soft"
        dpr={1}
        style={{ filter: 'contrast(1.06) saturate(1.16) brightness(1.03)' }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        camera={{ fov: 46, near: 0.5, far: 450, position: [0, 5, 10] }}
      >
        <color attach="background" args={[skyColor]} />
        <fog attach="fog" args={[skyColor, fogRange[0], fogRange[1]]} />

        {/* Dynamic Camera Rig */}
        <CameraRig shots={currentScene.cameraShots} frame={frame} />

        {/* Roblox Studio Style Lighting (pitch-dark in dragon_cave so only eye glow / flash illuminates) */}
        <ambientLight
          intensity={
            isDragonCave
              ? currentScene.flashRed || frame - currentScene.startFrame >= 38
                ? 0.55
                : 0.14
              : currentScene.isNight
              ? 0.42
              : 0.62
          }
          color={isDragonCave ? '#ff2222' : currentScene.isNight ? '#94A3B8' : '#F8FAFC'}
        />
        {!isDragonCave && (
          <hemisphereLight
            args={[currentScene.isNight ? '#475569' : '#BAE6FD', '#334155', currentScene.isNight ? 0.45 : 0.72]}
            position={[0, 25, 0]}
          />
        )}
        {!isDragonCave && (
          <directionalLight
            key={overview ? 'sun-overview' : exterior ? 'sun-exterior' : 'sun-interior'}
            position={overview ? [60, 110, 70] : exterior ? [24, 44, 28] : [12, 22, 14]}
            intensity={currentScene.isNight ? 1.15 : 2.35}
            color={currentScene.isNight ? '#CBD5E1' : '#FFFBEB'}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-bias={-0.0004}
            shadow-normalBias={0.025}
            shadow-camera-near={1}
            shadow-camera-far={overview ? 260 : 140}
            shadow-camera-left={overview ? -85 : -32}
            shadow-camera-right={overview ? 85 : 32}
            shadow-camera-top={overview ? 85 : 32}
            shadow-camera-bottom={overview ? -85 : -32}
          />
        )}
        {!isDragonCave && (
          <directionalLight
            position={[-20, 18, -26]}
            intensity={currentScene.isNight ? 0.55 : 0.65}
            color={currentScene.isNight ? '#60A5FA' : '#E0F2FE'}
          />
        )}

        {/* Active 3D location (town anchor, interior set, or custom procedural world) */}
        <EnvironmentSwitch
          location={currentScene.location}
          world={currentScene.world}
          frame={frame}
          isNight={currentScene.isNight}
          variant={currentScene.variant}
          boardText={currentScene.boardText}
          schoolName={currentScene.schoolName}
          flashRed={currentScene.flashRed}
          sceneStartFrame={currentScene.startFrame}
        />

        {/* Optional 3D Pouring Rain */}
        {currentScene.rain && <RainOverlay3D frame={frame} />}

        {/* Optional 3D Supernatural Sky Crack & Storm Clouds */}
        {currentScene.skyCrack && <SkyCrackOverlay3D frame={frame} sceneStartFrame={currentScene.startFrame} />}

        {/* Optional 3D Dark Energy Projectile & Impact Shockwave */}
        {currentScene.darkProjectile && <DarkProjectile3D frame={frame} cfg={currentScene.darkProjectile} />}

        {/* Optional 3D Smoke & Dust, Golden Spark, Golden Orb Transfer, and Golden Shield */}
        {currentScene.smokeDust && <SmokeDustOverlay3D frame={frame} />}
        {currentScene.goldenSpark && <GoldenSparkOverlay3D frame={frame} cfg={currentScene.goldenSpark} />}
        {currentScene.goldenOrbTransfer && <GoldenOrbTransfer3D frame={frame} cfg={currentScene.goldenOrbTransfer} />}
        {currentScene.goldenShield && <GoldenShieldOverlay3D frame={frame} cfg={currentScene.goldenShield} />}
        {currentScene.floatingDebris && <FloatingDebris3D frame={frame} cfg={currentScene.floatingDebris} />}
        {currentScene.goldenWave && <GoldenWave3D frame={frame} cfg={currentScene.goldenWave} />}
        {currentScene.groundOriginSymbol && <GroundOriginSymbol3D frame={frame} cfg={currentScene.groundOriginSymbol} />}
        {currentScene.goldenSkyCrack && <GoldenSkyCrack3D frame={frame} cfg={currentScene.goldenSkyCrack} />}
        {currentScene.worldLabels?.map((lbl, idx) => (
          <WorldLabel3D key={`wlbl_${idx}`} text={lbl.text} pos={lbl.pos} color={lbl.color} scale={lbl.scale} />
        ))}
        {(currentScene.glbModels || currentScene.world?.glbModels) && (
          <React.Suspense fallback={null}>
            {[...(currentScene.world?.glbModels ?? []), ...(currentScene.glbModels ?? [])].map((g, idx) => (
              <GlbModel key={`glb_${idx}_${g.path}`} spec={g} />
            ))}
          </React.Suspense>
        )}

        {/* Active R6 Characters & Animals in Scene */}
        {(Object.entries(currentScene.characters) as [CharacterId, CharacterKeyframe[]][]).map(
          ([charId, keyframes]) => {
            if (!keyframes || keyframes.length === 0) return null;
            const state = evaluateCharacterKeyframes(keyframes, frame);
            const castEntry = story.cast?.[charId];
            if (castEntry && typeof castEntry === 'object' && 'species' in castEntry) {
              return (
                <AnimalActor
                  key={charId}
                  look={castEntry as AnimalLook}
                  position={state.position}
                  rotationY={state.rotationY}
                  rotationX={state.rotationX}
                  rotationZ={state.rotationZ}
                  anim={state.anim}
                  expression={state.expression}
                  prop={state.prop}
                  chatBubble={state.chatBubble}
                />
              );
            }
            return (
              <R6Character
                key={charId}
                look={lookForActor(charId, story.cast as Record<string, any>)}
                position={state.position}
                rotationY={state.rotationY}
                rotationX={state.rotationX}
                rotationZ={state.rotationZ}
                anim={state.anim}
                prevAnim={state.prevAnim}
                animBlend={state.animBlend}
                expression={state.expression}
                prop={state.prop}
                chatBubble={state.chatBubble}
                glowColor={state.glowColor}
                glowIntensity={state.glowIntensity}
              >
                {charId === 'dr_doom' && <VillainGear />}
              </R6Character>
            );
          }
        )}
      </ThreeCanvas>

      {/* Subtle cinematic vignette for depth */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(0, 0, 0, 0) 58%, rgba(0, 0, 0, 0.28) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Scene-level Screen Overlays (CRT scanlines, Frost glass, Vent slats, Emotional tint) */}
      {currentScene.screenOverlay === 'crt' && (
        <AbsoluteFill
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 6px)',
            boxShadow: 'inset 0 0 90px rgba(0,0,0,0.55)',
            pointerEvents: 'none',
          }}
        />
      )}
      {currentScene.screenOverlay === 'frost' && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(224,242,254,0.06) 42%, rgba(186,230,253,0.48) 85%, rgba(240,249,255,0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
      {currentScene.screenOverlay === 'vent_bars' && (
        <AbsoluteFill
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(15,23,42,0.88) 0px, rgba(15,23,42,0.88) 44px, transparent 44px, transparent 150px)',
            pointerEvents: 'none',
          }}
        />
      )}
      {currentScene.screenOverlay === 'warm_love' && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(251,113,133,0.14) 0%, rgba(244,63,94,0.28) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
      {currentScene.screenOverlay === 'horror_vignette' && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 35%, rgba(2,6,23,0.78) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* 2D Shorts Captions, Leaderboard & Chat Bubbles */}
      {!(currentScene.darkProjectile && frame >= currentScene.darkProjectile.cutToBlackFrame) &&
        !(currentScene.cutToBlack && frame >= currentScene.cutToBlack.startFrame) && (
          <ShortsHUD story={story} />
        )}

      {/* Opening Fade-From-Black (e.g. Scene 1 continuing directly from Part 3's black screen) */}
      {currentScene.blackIntroEndFrame !== undefined && frame < currentScene.blackIntroEndFrame && (
        <AbsoluteFill
          style={{
            backgroundColor: '#000000',
            opacity: interpolate(
              frame,
              [currentScene.startFrame, Math.max(currentScene.startFrame + 1, currentScene.blackIntroEndFrame)],
              [1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            ),
            pointerEvents: 'none',
            zIndex: 9000,
          }}
        />
      )}

      {/* Sudden Gold Flash (Scene 4 Shield Awakening) */}
      {currentScene.goldFlashFrames &&
        frame >= currentScene.goldFlashFrames[0] &&
        frame <= currentScene.goldFlashFrames[1] && (
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 55%, rgba(254, 249, 195, 0.96) 0%, rgba(250, 204, 21, 0.78) 55%, rgba(234, 179, 8, 0.35) 100%)',
              pointerEvents: 'none',
              zIndex: 9100,
            }}
          />
        )}

      {/* Massive Dark Purple Flash on Impact */}
      {currentScene.darkProjectile &&
        !currentScene.darkProjectile.noImpactOverlay &&
        frame >= currentScene.darkProjectile.impactFrame &&
        frame < currentScene.darkProjectile.cutToBlackFrame && (
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 58%, rgba(243, 232, 255, 0.92) 0%, rgba(168, 85, 247, 0.78) 45%, rgba(15, 5, 29, 0.85) 100%)',
              pointerEvents: 'none',
            }}
          />
        )}

      {/* Immediate CUT TO BLACK at cliffhanger ending (with optional mystery text) */}
      {((currentScene.darkProjectile && frame >= currentScene.darkProjectile.cutToBlackFrame) ||
        (currentScene.cutToBlack && frame >= currentScene.cutToBlack.startFrame)) && (
        <AbsoluteFill
          style={{
            backgroundColor: '#000000',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 64px',
          }}
        >
          {currentScene.cutToBlack?.text && (
            <div
              style={{
                color: '#FDE047',
                fontFamily: "'Inter', 'Segoe UI', 'Arial Black', sans-serif",
                fontSize: 74,
                fontWeight: 900,
                textAlign: 'center',
                letterSpacing: '2px',
                lineHeight: 1.2,
                textShadow: '0 0 32px rgba(250, 204, 21, 0.65)',
              }}
            >
              {currentScene.cutToBlack.text}
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Voice + music + SFX */}
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
