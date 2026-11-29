import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimationMode, ExpressionId, PropId } from '../types/schema';

export type AnimalSpecies = 'cat' | 'dog' | 'cow' | 'goat' | 'chicken';

export interface AnimalLook {
  species: AnimalSpecies;
  color?: string;
  secondaryColor?: string;
  spotColor?: string;
  scale?: number;
}

interface AnimalActorProps {
  look: AnimalLook;
  position: [number, number, number];
  rotationY: number;
  rotationX?: number;
  rotationZ?: number;
  anim: AnimationMode;
  expression?: ExpressionId;
  prop?: PropId;
  chatBubble?: string;
}

const DEFAULT_COLORS: Record<AnimalSpecies, { main: string; sec: string; spot: string; scale: number }> = {
  cat: { main: '#FB923C', sec: '#FFF7ED', spot: '#EA580C', scale: 0.72 },
  dog: { main: '#FBBF24', sec: '#FEF3C7', spot: '#B45309', scale: 0.85 },
  cow: { main: '#F8FAFC', sec: '#FBCFE8', spot: '#1E293B', scale: 1.35 },
  goat: { main: '#E2E8F0', sec: '#CBD5E1', spot: '#94A3B8', scale: 1.0 },
  chicken: { main: '#FFFFFF', sec: '#F97316', spot: '#EF4444', scale: 0.65 },
};

function createAnimalFaceTexture(
  species: AnimalSpecies,
  mainColor: string,
  secColor: string,
  expression: ExpressionId
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = mainColor;
  ctx.fillRect(0, 0, 256, 256);

  // Muzzle / lower face patch
  ctx.fillStyle = secColor;
  ctx.beginPath();
  ctx.ellipse(128, 176, species === 'cow' ? 86 : 64, species === 'cow' ? 54 : 44, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  const eyeY = 104;
  for (const ex of [78, 178]) {
    if (expression === 'sleeping') {
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(ex - 18, eyeY);
      ctx.lineTo(ex + 18, eyeY);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(ex, eyeY, expression === 'shocked' ? 22 : 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex - 5, eyeY - 6, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Nose
  ctx.fillStyle = species === 'cow' ? '#EC4899' : species === 'cat' ? '#FB7185' : '#1E293B';
  ctx.beginPath();
  if (species === 'cow') {
    ctx.ellipse(128, 166, 28, 16, 0, 0, Math.PI * 2);
  } else {
    ctx.arc(128, 152, 12, 0, Math.PI * 2);
  }
  ctx.fill();

  // Mouth
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 6;
  ctx.beginPath();
  if (expression === 'shocked' || expression === 'panic') {
    ctx.arc(128, 198, 14, 0, Math.PI * 2);
  } else if (expression === 'sad') {
    ctx.arc(128, 206, 18, Math.PI * 1.15, Math.PI * 1.85);
  } else {
    ctx.arc(116, 184, 12, 0.1, Math.PI - 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(140, 184, 12, 0.1, Math.PI - 0.1);
  }
  ctx.stroke();

  // Cat whiskers
  if (species === 'cat') {
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 4;
    for (const dy of [-8, 6]) {
      ctx.beginPath();
      ctx.moveTo(22, 148 + dy);
      ctx.lineTo(68, 154 + dy * 0.5);
      ctx.moveTo(234, 148 + dy);
      ctx.lineTo(188, 154 + dy * 0.5);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBubbleTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 224;
  const ctx = c.getContext('2d')!;
  const rx = 24, ry = 18, rw = 464, rh = 152, rad = 38;
  ctx.beginPath();
  ctx.moveTo(rx + rad, ry);
  ctx.lineTo(rx + rw - rad, ry);
  ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rad);
  ctx.lineTo(rx + rw, ry + rh - rad);
  ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rad, ry + rh);
  ctx.lineTo(290, ry + rh);
  ctx.lineTo(256, ry + rh + 40);
  ctx.lineTo(222, ry + rh);
  ctx.lineTo(rx + rad, ry + rh);
  ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rad);
  ctx.lineTo(rx, ry + rad);
  ctx.quadraticCurveTo(rx, ry, rx + rad, ry);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 18), c.width / 2, ry + rh / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const AnimalActor: React.FC<AnimalActorProps> = ({
  look,
  position,
  rotationY,
  rotationX = 0,
  rotationZ = 0,
  anim,
  expression = 'smile',
  prop = 'none',
  chatBubble,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const species = look.species;
  const defs = DEFAULT_COLORS[species] || DEFAULT_COLORS.cat;
  const mainCol = look.color || defs.main;
  const secCol = look.secondaryColor || defs.sec;
  const spotCol = look.spotColor || defs.spot;
  const sc = look.scale ?? defs.scale;

  const faceTex = useMemo(
    () => createAnimalFaceTexture(species, mainCol, secCol, expression),
    [species, mainCol, secCol, expression]
  );
  const bubbleTex = useMemo(() => (chatBubble ? createBubbleTexture(chatBubble) : null), [chatBubble]);

  // Procedural animation state
  const isWalking = anim === 'walk' || anim === 'sprint';
  const walkSpeed = anim === 'sprint' ? 14 : 8;
  const legSwing = isWalking ? Math.sin(t * walkSpeed) * 0.65 : 0;
  const isEating = anim === 'eat' || anim === 'eat_spoon';
  const isSitting = anim === 'sit' || anim === 'sit_talk';
  const isSleeping = anim === 'sleep' || anim === 'lie_down' || anim === 'unconscious';
  const isJumping = anim === 'jump' || anim === 'celebrate' || anim === 'hero_pose';
  const isTalking = anim === 'talk' || anim === 'sit_talk' || anim === 'nod';

  const eatBob = isEating ? (Math.sin(t * 7.5) + 1) * 0.5 : 0;
  const headPitch = isEating
    ? 0.62 + eatBob * 0.24
    : isTalking
    ? Math.sin(t * 7) * 0.14
    : isSleeping
    ? 0.25
    : 0;
  const headYaw =
    anim === 'head_shake'
      ? Math.sin(t * 9) * 0.35
      : isTalking
      ? Math.sin(t * 3.5) * 0.12
      : Math.sin(t * 1.3) * 0.06;

  const tailWag = Math.sin(t * (isEating || isJumping ? 12 : 4)) * 0.35;
  const bodyY = isSleeping ? 0.55 : isSitting ? 0.95 : isJumping ? 1.55 + Math.abs(Math.sin(t * 6)) * 0.5 : 1.25 + (isWalking ? Math.abs(Math.cos(t * walkSpeed)) * 0.08 : 0);
  const bodyPitch = isSitting ? -0.35 : 0;

  const isCow = species === 'cow';
  const isChicken = species === 'chicken';
  const bodyLen = isCow ? 2.5 : isChicken ? 1.3 : 1.85;
  const bodyW = isCow ? 1.35 : isChicken ? 1.05 : 1.0;
  const bodyH = isCow ? 1.25 : isChicken ? 0.95 : 0.92;

  return (
    <group position={position} rotation={[rotationX, rotationY, rotationZ]} scale={[sc, sc, sc]}>
      {/* Main Body */}
      <group position={[0, bodyY, 0]} rotation={[bodyPitch, 0, 0]}>
        <RoundedBox args={[bodyW, bodyH, bodyLen]} radius={0.18} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={mainCol} roughness={0.75} />
        </RoundedBox>

        {/* Cow spots */}
        {isCow && (
          <>
            <mesh position={[bodyW * 0.48, 0.18, 0.3]} castShadow>
              <boxGeometry args={[0.1, 0.55, 0.65]} />
              <meshStandardMaterial color={spotCol} roughness={0.8} />
            </mesh>
            <mesh position={[-bodyW * 0.48, -0.08, -0.45]} castShadow>
              <boxGeometry args={[0.1, 0.5, 0.7]} />
              <meshStandardMaterial color={spotCol} roughness={0.8} />
            </mesh>
          </>
        )}

        {/* Head */}
        <group position={[0, bodyH * 0.55, bodyLen * 0.52]} rotation={[headPitch, headYaw, 0]}>
          <RoundedBox args={[bodyW * 0.96, bodyW * 0.9, bodyW * 0.9]} radius={0.16} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={mainCol} roughness={0.7} />
          </RoundedBox>
          {/* Face Plate */}
          <mesh position={[0, 0, bodyW * 0.455]}>
            <planeGeometry args={[bodyW * 0.84, bodyW * 0.78]} />
            <meshStandardMaterial map={faceTex} roughness={0.6} />
          </mesh>

          {/* Ears / Horns */}
          {!isChicken && (
            <>
              {[-1, 1].map((s) => (
                <mesh
                  key={`ear_${s}`}
                  position={[s * bodyW * 0.42, bodyW * 0.42, -0.05]}
                  rotation={[0, 0, species === 'dog' ? s * 0.7 : s * -0.25]}
                  castShadow
                >
                  <boxGeometry args={[0.24, species === 'dog' ? 0.52 : 0.34, 0.18]} />
                  <meshStandardMaterial color={species === 'dog' ? spotCol : mainCol} roughness={0.7} />
                </mesh>
              ))}
            </>
          )}
          {(isCow || species === 'goat') &&
            [-1, 1].map((s) => (
              <mesh key={`horn_${s}`} position={[s * bodyW * 0.3, bodyW * 0.55, 0.05]} rotation={[0.2, 0, s * -0.35]} castShadow>
                <coneGeometry args={[0.1, 0.38, 10]} />
                <meshStandardMaterial color="#FEF3C7" roughness={0.5} />
              </mesh>
            ))}

          {/* Chicken beak & comb */}
          {isChicken && (
            <>
              <mesh position={[0, -0.06, bodyW * 0.55]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <coneGeometry args={[0.14, 0.32, 8]} />
                <meshStandardMaterial color={secCol} roughness={0.5} />
              </mesh>
              <mesh position={[0, bodyW * 0.5, 0.05]} castShadow>
                <boxGeometry args={[0.16, 0.28, 0.42]} />
                <meshStandardMaterial color={spotCol} roughness={0.5} />
              </mesh>
            </>
          )}
        </group>

        {/* Tail */}
        <group position={[0, bodyH * 0.25, -bodyLen * 0.52]} rotation={[0.45, tailWag, 0]}>
          <RoundedBox position={[0, 0.25, -0.25]} args={[0.16, 0.16, isCow ? 0.95 : 0.72]} radius={0.05} castShadow>
            <meshStandardMaterial color={isCow ? spotCol : mainCol} roughness={0.75} />
          </RoundedBox>
        </group>

        {/* Legs */}
        {!isSleeping &&
          (isChicken
            ? [
                [-0.25, -bodyH * 0.72, 0, legSwing],
                [0.25, -bodyH * 0.72, 0, -legSwing],
              ]
            : [
                [-bodyW * 0.32, -bodyH * 0.7, bodyLen * 0.34, legSwing],
                [bodyW * 0.32, -bodyH * 0.7, bodyLen * 0.34, -legSwing],
                [-bodyW * 0.32, -bodyH * 0.7, -bodyLen * 0.34, -legSwing],
                [bodyW * 0.32, -bodyH * 0.7, -bodyLen * 0.34, legSwing],
              ]
          ).map(([lx, ly, lz, rot], idx) => (
            <group key={`leg_${idx}`} position={[lx, ly, lz]} rotation={[rot, 0, 0]}>
              <RoundedBox args={[0.26, 0.72, 0.26]} radius={0.05} castShadow receiveShadow>
                <meshStandardMaterial color={isChicken ? secCol : mainCol} roughness={0.75} />
              </RoundedBox>
            </group>
          ))}
      </group>

      {/* Food Bowl right in front when eating or food_bowl prop active */}
      {(isEating || prop === 'food_bowl') && (
        <group position={[0, 0.18, bodyLen * 0.85]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.42, 0.32, 16]} />
            <meshStandardMaterial color="#2563EB" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.44, 0.44, 0.1, 16]} />
            <meshStandardMaterial color="#B45309" roughness={0.85} />
          </mesh>
        </group>
      )}

      {/* Floating Speech / Emoji Thought Bubble */}
      {bubbleTex && (
        <sprite position={[0, bodyY + bodyH + 1.45, 0]} scale={[3.4, 1.5, 1]}>
          <spriteMaterial map={bubbleTex} transparent depthWrite={false} />
        </sprite>
      )}
    </group>
  );
};
