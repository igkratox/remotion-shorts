import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { HairSystem } from './HairSystem';
import { AnimationMode, ExpressionId, PropId } from '../types/schema';
import {
  CHARACTER_PRESETS,
  CharacterLook,
  normalizeAccessories,
  resolveColor,
  resolveHairColors,
  resolveSkin,
} from '../characters/look';
import { createJeansTexture, createSleeveTexture, createTopTexture, shade, sleeveColorFor } from '../characters/clothing';
import { FacialHairMesh, HeadAccessory } from '../characters/Accessories';

interface R6CharacterProps {
  /** Full look from the character constructor (see src/characters/look.ts). */
  look?: CharacterLook;
  position: [number, number, number];
  rotationY: number;
  rotationX?: number;
  rotationZ?: number;
  anim: AnimationMode;
  prevAnim?: AnimationMode;
  animBlend?: number;
  expression: ExpressionId;
  prop?: PropId;
  chatBubble?: string;
  glowColor?: string;
  glowIntensity?: number;
  children?: React.ReactNode;
}

interface FaceExtras {
  freckles?: boolean;
  blush?: boolean;
  stubble?: string;
  mrbeastBeard?: string;
  villainFace?: boolean;
  creatorFace?: boolean;
  creatorPowerEyes?: boolean;
  goldenEyes?: boolean;
  villainGoldEyes?: boolean;
}

function createFaceTexture(skinColor: string, expression: ExpressionId, extras: FaceExtras = {}): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.52;

  if (extras.mrbeastBeard) {
    const bCol = extras.mrbeastBeard;
    ctx.save();
    // Trimmed jawline beard + sideburns framing the lower face (matching part_0.webp & part_1.webp)
    ctx.fillStyle = bCol;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    // Outer jaw & sideburn contour rising smoothly at edges of the face wrap
    ctx.moveTo(0, cy - 55);
    ctx.lineTo(cx - 204, cy - 55);
    ctx.quadraticCurveTo(cx - 196, cy + 76, cx - 144, cy + 104);
    ctx.quadraticCurveTo(cx - 72, cy + 124, cx, cy + 128);
    ctx.quadraticCurveTo(cx + 72, cy + 124, cx + 144, cy + 104);
    ctx.quadraticCurveTo(cx + 196, cy + 76, cx + 204, cy - 55);
    ctx.lineTo(w, cy - 55);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Fine vertical beard hair strokes along jawline
    ctx.strokeStyle = '#1E1108';
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = 0.45;
    for (let x = 8; x <= w - 8; x += 5) {
      const dist = Math.min(1, Math.abs(x - cx) / 215);
      const topY = cy + 124 - Math.pow(dist, 1.8) * 120;
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x + (x < cx ? -2 : 2), h);
      ctx.stroke();
    }

    // Soul patch tuft under lower lip
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = bCol;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 78);
    ctx.lineTo(cx + 28, cy + 78);
    ctx.quadraticCurveTo(cx + 18, cy + 118, cx, cy + 124);
    ctx.quadraticCurveTo(cx - 18, cy + 118, cx - 28, cy + 78);
    ctx.closePath();
    ctx.fill();

    // Arched mustache over upper lip
    ctx.beginPath();
    ctx.moveTo(cx, cy + 10);
    ctx.quadraticCurveTo(cx - 72, cy + 6, cx - 104, cy + 38);
    ctx.quadraticCurveTo(cx - 108, cy + 54, cx - 92, cy + 56);
    ctx.quadraticCurveTo(cx - 58, cy + 28, cx, cy + 26);
    ctx.quadraticCurveTo(cx + 58, cy + 28, cx + 92, cy + 56);
    ctx.quadraticCurveTo(cx + 108, cy + 54, cx + 104, cy + 38);
    ctx.quadraticCurveTo(cx + 72, cy + 6, cx, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (extras.stubble) {
    ctx.fillStyle = extras.stubble;
    ctx.globalAlpha = 0.45;
    let sd = 7;
    const rnd = () => {
      sd = (sd * 16807) % 2147483647;
      return (sd - 1) / 2147483646;
    };
    for (let i = 0; i < 900; i++) {
      const a = rnd() * Math.PI;
      const r = Math.sqrt(rnd());
      const x = cx + Math.cos(a) * r * 190;
      const y = cy + 70 + Math.sin(a) * r * 150;
      if (Math.abs(x - cx) < 70 && y < cy + 110) continue; // keep the mouth clear
      ctx.fillRect(x, y, 3, 3);
    }
    ctx.globalAlpha = 1;
  }
  if (extras.blush) {
    ctx.fillStyle = '#F472B6';
    ctx.globalAlpha = 0.32;
    ctx.beginPath();
    ctx.ellipse(cx - 118, cy + 22, 34, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 118, cy + 22, 34, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (extras.freckles) {
    ctx.fillStyle = '#9A5B34';
    ctx.globalAlpha = 0.7;
    const dots = [[-128, 14], [-110, 26], [-96, 10], [-120, 36], [-90, 30], [128, 14], [110, 26], [96, 10], [120, 36], [90, 30]];
    for (const [dx, dy] of dots) {
      ctx.beginPath();
      ctx.arc(cx + dx, cy + dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = '#141414';
  ctx.strokeStyle = '#141414';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (extras.creatorFace) {
    // Faceless pitch-black void head with sharp glowing purple eyes (brighter when using powers)
    const bright = Boolean(extras.creatorPowerEyes);
    for (const s of [-1, 1]) {
      ctx.fillStyle = bright ? 'rgba(192, 132, 252, 0.85)' : 'rgba(168, 85, 247, 0.55)';
      ctx.beginPath();
      ctx.ellipse(cx + s * 74, cy - 22, bright ? 68 : 54, bright ? 42 : 32, s * -0.22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = bright ? '#F0ABFC' : '#C084FC';
      ctx.beginPath();
      ctx.moveTo(cx + s * 24, cy - 12);
      ctx.quadraticCurveTo(cx + s * 74, cy - 52, cx + s * 124, cy - 34);
      ctx.quadraticCurveTo(cx + s * 76, cy + 2, cx + s * 24, cy - 12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(cx + s * 74, cy - 22, bright ? 22 : 14, bright ? 12 : 8, s * -0.22, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  if (extras.villainFace) {
    // Supernatural Final-Boss Face: Dark abyssal eye sockets + intense glowing violet/crimson eyes + expressive mouth
    for (const s of [-1, 1]) {
      // Glowing purple (or intense golden-violet) outer eye aura
      ctx.fillStyle = extras.villainGoldEyes ? 'rgba(250, 204, 21, 0.78)' : 'rgba(168, 85, 247, 0.55)';
      ctx.beginPath();
      ctx.ellipse(cx + s * 72, cy - 32, extras.villainGoldEyes ? 62 : 54, extras.villainGoldEyes ? 40 : 34, s * -0.18, 0, Math.PI * 2);
      ctx.fill();

      // Sharp menacing glowing eye core
      ctx.fillStyle = extras.villainGoldEyes ? '#FDE047' : '#E879F9';
      ctx.strokeStyle = '#581C87';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx + s * 28, cy - 22);
      ctx.quadraticCurveTo(cx + s * 72, cy - 62, cx + s * 118, cy - 38);
      ctx.quadraticCurveTo(cx + s * 76, cy - 6, cx + s * 28, cy - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bright white-hot inner pupil slit
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(cx + s * 72, cy - 32, 16, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Heavy armored dark brow ridge
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 16;
      ctx.beginPath();
      if (expression === 'deadpan') {
        ctx.moveTo(cx + s * 28, cy - 66);
        ctx.lineTo(cx + s * 118, cy - 66);
      } else if (expression === 'shocked') {
        ctx.moveTo(cx + s * 28, cy - 82);
        ctx.lineTo(cx + s * 118, cy - 68);
      } else {
        ctx.moveTo(cx + s * 26, cy - 52);
        ctx.lineTo(cx + s * 120, cy - 84);
      }
      ctx.stroke();
    }

    // Mouth by expression
    ctx.strokeStyle = '#09090B';
    ctx.lineWidth = 12;
    if (expression === 'laugh') {
      ctx.fillStyle = '#3B0764';
      ctx.beginPath();
      ctx.arc(cx, cy + 24, 68, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F3E8FF';
      ctx.fillRect(cx - 56, cy + 24, 112, 18);
    } else if (expression === 'deadpan') {
      ctx.beginPath();
      ctx.moveTo(cx - 48, cy + 48);
      ctx.lineTo(cx + 48, cy + 48);
      ctx.stroke();
    } else if (expression === 'angry') {
      ctx.fillStyle = '#3B0764';
      ctx.beginPath();
      ctx.roundRect(cx - 58, cy + 26, 116, 56, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F3E8FF';
      ctx.fillRect(cx - 50, cy + 28, 100, 16);
      ctx.fillRect(cx - 50, cy + 64, 100, 14);
    } else {
      // Sinister smirk
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy + 46);
      ctx.quadraticCurveTo(cx + 10, cy + 64, cx + 64, cy + 28);
      ctx.stroke();
    }
  } else if (expression === 'xx_eyes') {
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    for (const ex of [cx - 72, cx + 72]) {
      ctx.beginPath();
      ctx.moveTo(ex - 26, cy - 52);
      ctx.lineTo(ex + 26, cy - 4);
      ctx.moveTo(ex + 26, cy - 52);
      ctx.lineTo(ex - 26, cy - 4);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy + 56, 26, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (expression === 'sleeping') {
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx - 72, cy - 22, 30, 0.15 * Math.PI, 0.85 * Math.PI, false);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx + 72, cy - 22, 30, 0.15 * Math.PI, 0.85 * Math.PI, false);
    ctx.stroke();

    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 52);
    ctx.lineTo(cx + 28, cy + 52);
    ctx.stroke();
  } else if (expression === 'shocked' || expression === 'panic') {
    // Expressive Roblox terror/shock face like ref_1_t25
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.ellipse(cx - 70, cy - 34, 34, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx + 70, cy - 34, 34, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Constricted pupils
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.ellipse(cx - 70, cy - 34, 11, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 70, cy - 34, 11, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Raised worried eyebrows
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(cx - 108, cy - 88);
    ctx.lineTo(cx - 38, cy - 102);
    ctx.moveTo(cx + 108, cy - 88);
    ctx.lineTo(cx + 38, cy - 102);
    ctx.stroke();

    // Tall gasping mouth with white teeth bar like ref_1_t25
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(cx - 48, cy + 20, 96, 86, 24);
    ctx.fill();
    ctx.lineWidth = 13;
    ctx.stroke();
  } else if (expression === 'angry') {
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(cx - 105, cy - 84);
    ctx.lineTo(cx - 32, cy - 52);
    ctx.moveTo(cx + 105, cy - 84);
    ctx.lineTo(cx + 32, cy - 52);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx - 68, cy - 26, 20, 28, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 68, cy - 26, 20, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.arc(cx, cy + 88, 52, 1.2 * Math.PI, 1.8 * Math.PI, false);
    ctx.stroke();
  } else if (expression === 'cool') {
    // Worried/smirk face with expressive brows like ref_5_t2
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(cx - 102, cy - 78);
    ctx.lineTo(cx - 40, cy - 92);
    ctx.moveTo(cx + 102, cy - 78);
    ctx.lineTo(cx + 40, cy - 92);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx - 66, cy - 32, 20, 28, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 66, cy - 32, 20, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.roundRect(cx - 64, cy + 24, 128, 54, 22);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy + 51);
    ctx.lineTo(cx + 60, cy + 51);
    ctx.stroke();
  } else if (expression === 'laugh') {
    // Happy curved-eye laugh like ref_5_t20
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx - 66, cy - 24, 28, 1.1 * Math.PI, 1.9 * Math.PI, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 66, cy - 24, 28, 1.1 * Math.PI, 1.9 * Math.PI, false);
    ctx.stroke();

    ctx.fillStyle = '#991B1B';
    ctx.beginPath();
    ctx.arc(cx, cy + 20, 68, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 12;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx - 58, cy + 20, 116, 20);
  } else if (expression === 'deadpan') {
    // Tired/unimpressed eyes like ref_3_t2 & ref_4_t2
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cx - 100, cy - 42);
    ctx.lineTo(cx - 34, cy - 42);
    ctx.moveTo(cx + 34, cy - 42);
    ctx.lineTo(cx + 100, cy - 42);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx - 66, cy - 22, 16, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 66, cy - 22, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx - 52, cy + 48);
    ctx.lineTo(cx + 52, cy + 48);
    ctx.stroke();
  } else if (expression === 'sad') {
    // Sad upturned inner eyebrows + worried eyes + downturned sad mouth
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(cx - 102, cy - 58);
    ctx.lineTo(cx - 38, cy - 82);
    ctx.moveTo(cx + 102, cy - 58);
    ctx.lineTo(cx + 38, cy - 82);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx - 66, cy - 22, 16, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 66, cy - 22, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy + 86, 48, 1.22 * Math.PI, 1.78 * Math.PI, false);
    ctx.stroke();
  } else if (extras.mrbeastBeard) {
    // Mr Beast't signature warm face: thick brown eyebrows, brown iris eyes with white sclera & catchlights, subtle nose, toothy smile
    ctx.fillStyle = extras.mrbeastBeard;
    for (const s of [-1, 1]) {
      // Thick sculpted brown eyebrow (matching part_0.webp proportions)
      ctx.beginPath();
      ctx.moveTo(cx + s * 28, cy - 90);
      ctx.quadraticCurveTo(cx + s * 78, cy - 104, cx + s * 132, cy - 82);
      ctx.lineTo(cx + s * 126, cy - 62);
      ctx.quadraticCurveTo(cx + s * 76, cy - 82, cx + s * 28, cy - 70);
      ctx.closePath();
      ctx.fill();

      // White eye sclera + dark upper lash line
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(cx + s * 76, cy - 38, 45, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#1E1108';
      ctx.stroke();

      // Warm dark-brown iris + black pupil
      ctx.fillStyle = '#4A2812';
      ctx.beginPath();
      ctx.arc(cx + s * 76, cy - 38, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F0A06';
      ctx.beginPath();
      ctx.arc(cx + s * 76, cy - 38, 14, 0, Math.PI * 2);
      ctx.fill();

      // Bright white eye catchlight
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx + s * 66, cy - 46, 7.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = extras.mrbeastBeard;
    }

    // Subtle nose tip shadow above mustache
    ctx.strokeStyle = 'rgba(115, 68, 36, 0.52)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 17, 0.18 * Math.PI, 0.82 * Math.PI);
    ctx.stroke();

    // Warm toothy smile under mustache
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#2A160B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 68, cy + 36);
    ctx.quadraticCurveTo(cx, cy + 44, cx + 68, cy + 36);
    ctx.quadraticCurveTo(cx + 52, cy + 70, cx, cy + 70);
    ctx.quadraticCurveTo(cx - 52, cy + 70, cx - 68, cy + 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Classic warm Roblox smile with eyebrows
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(cx - 66, cy - 58, 32, 1.2 * Math.PI, 1.8 * Math.PI, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 66, cy - 58, 32, 1.2 * Math.PI, 1.8 * Math.PI, false);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx - 66, cy - 30, 17, 27, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 66, cy - 30, 17, 27, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.arc(cx, cy - 4, 78, 0.22 * Math.PI, 0.78 * Math.PI, false);
    ctx.stroke();
  }

  if (extras.goldenEyes && expression !== 'sleeping') {
    for (const s of [-1, 1]) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.52)';
      ctx.beginPath();
      ctx.ellipse(cx + s * 66, cy - 30, 34, 40, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(cx + s * 66, cy - 30, 20, 28, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.ellipse(cx + s * 66, cy - 30, 11, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function applyBoxUVs(mesh: THREE.Mesh | null, sx: number, sy: number, sz: number) {
  if (!mesh || !mesh.geometry) return;
  const geo = mesh.geometry;
  if (geo.userData.boxUvApplied) return;
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  if (!pos || !norm || !uv) return;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const nz = Math.abs(norm.getZ(i));
    if (nz >= nx && nz >= ny) {
      uv.setXY(i, x / sx + 0.5, y / sy + 0.5);
    } else if (nx >= ny) {
      uv.setXY(i, z / sz + 0.5, y / sy + 0.5);
    } else {
      uv.setXY(i, x / sx + 0.5, z / sz + 0.5);
    }
  }
  uv.needsUpdate = true;
  geo.userData.boxUvApplied = true;
}

function createWordCounterTexture(prop: PropId): THREE.CanvasTexture | null {
  const configs: Partial<Record<PropId, { label: string; sub?: string; border: string; glow: string; textCol: string }>> = {
    counter_high: { label: '912,450', sub: 'WORDS LEFT', border: '#38BDF8', glow: '#0284C7', textCol: '#F8FAFC' },
    counter_mid: { label: '42,810', sub: 'WORDS LEFT', border: '#4ADE80', glow: '#16A34A', textCol: '#F8FAFC' },
    counter_bully: { label: '614,200', sub: 'WORDS LEFT', border: '#C084FC', glow: '#9333EA', textCol: '#F8FAFC' },
    mouth_tape: { label: '912,450', sub: 'WORDS LEFT', border: '#38BDF8', glow: '#0284C7', textCol: '#F8FAFC' },
    counter_3: { label: '3', sub: 'WORDS LEFT', border: '#F59E0B', glow: '#D97706', textCol: '#FDE047' },
    counter_2: { label: '2', sub: 'WORDS LEFT!', border: '#F97316', glow: '#EA580C', textCol: '#FFEDD5' },
    counter_1: { label: '1', sub: 'WORD LEFT!', border: '#EF4444', glow: '#DC2626', textCol: '#FEE2E2' },
    counter_0: { label: '0', sub: 'SILENT FOREVER', border: '#FACC15', glow: '#EAB308', textCol: '#FEF08A' },
    counter_100: { label: '100', sub: 'WORDS LEFT', border: '#38BDF8', glow: '#0284C7', textCol: '#F8FAFC' },
    counter_99: { label: '99', sub: 'WORDS LEFT', border: '#38BDF8', glow: '#0284C7', textCol: '#F8FAFC' },
    counter_98: { label: '98', sub: 'WORDS LEFT', border: '#4ADE80', glow: '#16A34A', textCol: '#F8FAFC' },
    counter_50: { label: '50', sub: 'WORDS LEFT', border: '#C084FC', glow: '#9333EA', textCol: '#F8FAFC' },
    counter_12: { label: '12', sub: 'WORDS LEFT', border: '#F97316', glow: '#EA580C', textCol: '#FFEDD5' },
  };
  const cfg = configs[prop];
  if (!cfg) return null;

  const w = 512;
  const h = 220;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  // Dark rounded hologram pill with glowing border
  ctx.fillStyle = 'rgba(9, 13, 22, 0.90)';
  ctx.strokeStyle = cfg.border;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.roundRect(16, 16, w - 32, h - 32, 48);
  ctx.fill();
  ctx.stroke();

  // Main number
  ctx.fillStyle = cfg.textCol;
  ctx.font = cfg.label.length <= 2 ? '900 112px "Segoe UI", Arial, sans-serif' : '900 84px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.label, w / 2, h * 0.44);

  // Subtitle label
  if (cfg.sub) {
    ctx.fillStyle = cfg.border;
    ctx.font = '800 28px "Segoe UI", Arial, sans-serif';
    ctx.fillText(cfg.sub, w / 2, h * 0.80);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Smoothly beveled Roblox cylinder head geometry (rounded top and bottom rims).
 */
function buildBeveledHeadGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const r = 0.62;
  const h = 1.15;
  const bevel = 0.16;
  const halfH = h / 2;

  pts.push(new THREE.Vector2(0, -halfH));
  // Bottom bevel
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - bevel + Math.cos(a) * bevel, -halfH + bevel + Math.sin(a) * bevel));
  }
  // Top bevel
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - bevel + Math.cos(a) * bevel, halfH - bevel + Math.sin(a) * bevel));
  }
  pts.push(new THREE.Vector2(0, halfH));

  return new THREE.LatheGeometry(pts, 32);
}

// ---------------------------------------------------------------------------
// Body-part building blocks
// ---------------------------------------------------------------------------

const ArmSleeve: React.FC<{
  skin: string;
  sleeves: 'long' | 'short' | 'none';
  color: string;
  texture: THREE.Texture;
  fullWrist?: boolean;
}> = ({ skin, sleeves, color, texture, fullWrist }) => {
  const long = sleeves === 'long';
  const cy = fullWrist ? -0.34 : long ? -0.2 : 0.16;
  const hh = fullWrist ? 1.68 : long ? 1.44 : 0.74;
  const th = fullWrist ? 1.60 : long ? 1.34 : 0.66;
  // With sleeves the skin block only reaches a little inside the sleeve, so the
  // shoulder top is covered by clothing instead of showing a skin cap.
  const skinTop = sleeves === 'none' ? 0.5 : cy - hh / 2 + 0.2;
  const skinH = skinTop + 1.5;
  return (
    <>
      <RoundedBox position={[0, skinTop - skinH / 2, 0]} args={[0.98, skinH, 0.98]} radius={0.08} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={skin} roughness={0.4} />
      </RoundedBox>
      {sleeves !== 'none' && (
        <>
          <RoundedBox position={[0, cy, 0]} args={[1.03, hh, 1.03]} radius={0.07} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color={color} roughness={0.48} />
          </RoundedBox>
          <mesh position={[0, cy, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.04, th, 0.94]} />
            <meshStandardMaterial map={texture} roughness={0.48} />
          </mesh>
          <mesh position={[0, cy, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.94, th, 1.04]} />
            <meshStandardMaterial map={texture} roughness={0.48} />
          </mesh>
        </>
      )}
    </>
  );
};

const Leg: React.FC<{
  bottomStyle: 'pants' | 'jeans' | 'shorts' | 'skirt';
  bottomColor: string;
  legColor: string;
  jeansTexture: THREE.Texture | null;
  shoeStyle: 'sneakers' | 'boots' | 'formal' | 'beastSneakers';
  shoeColor: string;
  soleColor: string;
}> = ({ bottomStyle, bottomColor, legColor, jeansTexture, shoeStyle, shoeColor, soleColor }) => {
  const fullPants = bottomStyle === 'pants' || bottomStyle === 'jeans';
  const isCargo = bottomColor.toUpperCase() === '#18181C';
  return (
    <>
      <RoundedBox position={[0, -0.84, 0]} args={[1.0, 1.68, 1.0]} radius={0.06} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={fullPants ? bottomColor : legColor} roughness={0.5} />
      </RoundedBox>
      {bottomStyle === 'jeans' && jeansTexture && (
        <>
          <mesh position={[0, -0.84, 0]}>
            <boxGeometry args={[1.005, 1.6, 0.95]} />
            <meshStandardMaterial map={jeansTexture} roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.84, 0]}>
            <boxGeometry args={[0.95, 1.6, 1.005]} />
            <meshStandardMaterial map={jeansTexture} roughness={0.7} />
          </mesh>
        </>
      )}
      {/* 3D Side Cargo Pockets on outer/inner leg for Mr Beast't cargo pants */}
      {isCargo && (
        <group>
          {[-1, 1].map((s) => (
            <group key={`cp${s}`}>
              <RoundedBox position={[s * 0.48, -0.62, 0.0]} args={[0.10, 0.44, 0.56]} radius={0.02} castShadow>
                <meshStandardMaterial color="#141418" roughness={0.65} />
              </RoundedBox>
              <RoundedBox position={[s * 0.49, -0.44, 0.0]} args={[0.11, 0.11, 0.58]} radius={0.02}>
                <meshStandardMaterial color="#0E0E12" roughness={0.6} />
              </RoundedBox>
            </group>
          ))}
        </group>
      )}
      {bottomStyle === 'shorts' && (
        <RoundedBox position={[0, -0.38, 0]} args={[1.04, 0.8, 1.04]} radius={0.06} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color={bottomColor} roughness={0.55} />
        </RoundedBox>
      )}
      {shoeStyle === 'boots' ? (
        <RoundedBox position={[0, -1.64, 0.03]} args={[1.05, 0.6, 1.08]} radius={0.06} castShadow>
          <meshStandardMaterial color={shoeColor} roughness={0.55} />
        </RoundedBox>
      ) : shoeStyle === 'beastSneakers' ? (
        <group>
          {/* Main black sneaker body (back & mid foot) */}
          <RoundedBox position={[0, -1.75, -0.02]} args={[1.05, 0.34, 1.04]} radius={0.05} castShadow>
            <meshStandardMaterial color="#16161A" roughness={0.45} />
          </RoundedBox>
          {/* Black front outer toe-cap bumper */}
          <RoundedBox position={[0, -1.81, 0.48]} args={[1.02, 0.22, 0.34]} radius={0.06} castShadow>
            <meshStandardMaterial color="#16161A" roughness={0.45} />
          </RoundedBox>
          {/* Bright White front toe box (rises above black toe bumper so clearly visible from front & side) */}
          <RoundedBox position={[0, -1.72, 0.42]} args={[0.76, 0.24, 0.38]} radius={0.05}>
            <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
          </RoundedBox>
          {/* White tongue & 3 crisp white horizontal shoelace bars on front instep */}
          <RoundedBox position={[0, -1.58, 0.38]} rotation={[0.35, 0, 0]} args={[0.54, 0.22, 0.26]} radius={0.03}>
            <meshStandardMaterial color="#F8FAFC" roughness={0.35} />
          </RoundedBox>
          {[0, 1, 2].map((li) => (
            <mesh key={`lace${li}`} position={[0, -1.56 - li * 0.045, 0.48 + li * 0.03]} rotation={[0.35, 0, 0]}>
              <boxGeometry args={[0.62, 0.032, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
            </mesh>
          ))}
          {/* Cyan & Hot Pink diagonal side slashes on both sides of the sneaker */}
          {[-1, 1].map((s) => (
            <group key={`ss${s}`} position={[s * 0.535, -1.75, 0.0]}>
              <mesh position={[0, 0.02, 0.10]} rotation={[0.68, 0, 0]}>
                <boxGeometry args={[0.025, 0.095, 0.46]} />
                <meshStandardMaterial color="#00C8FF" roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.03, 0.22]} rotation={[0.68, 0, 0]}>
                <boxGeometry args={[0.028, 0.068, 0.36]} />
                <meshStandardMaterial color="#FF1493" roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.05, -0.34]} rotation={[-0.45, 0, 0]}>
                <boxGeometry args={[0.025, 0.13, 0.30]} />
                <meshStandardMaterial color="#00C8FF" roughness={0.3} />
              </mesh>
            </group>
          ))}
          {/* Bright Cyan heel counter patch on back (-Z) + Hot Pink upper heel tabs (matching part_2.webp) */}
          <RoundedBox position={[0, -1.80, -0.51]} args={[0.92, 0.20, 0.10]} radius={0.04}>
            <meshStandardMaterial color="#00C8FF" roughness={0.3} />
          </RoundedBox>
          {[-0.28, 0.28].map((hx, hi) => (
            <mesh key={`ht${hi}`} position={[hx, -1.64, -0.53]}>
              <boxGeometry args={[0.20, 0.065, 0.06]} />
              <meshStandardMaterial color="#FF1493" roughness={0.3} />
            </mesh>
          ))}
        </group>
      ) : (
        <RoundedBox position={[0, -1.8, 0.02]} args={[1.01, 0.28, 1.04]} radius={0.05} castShadow>
          <meshStandardMaterial
            color={shoeColor}
            roughness={shoeStyle === 'formal' ? 0.18 : 0.45}
            metalness={shoeStyle === 'formal' ? 0.15 : 0}
          />
        </RoundedBox>
      )}
      <RoundedBox position={[0, -1.96, shoeStyle === 'beastSneakers' ? 0.08 : 0.03]} args={[1.06, 0.11, shoeStyle === 'beastSneakers' ? 1.24 : 1.14]} radius={0.03}>
        <meshStandardMaterial color={soleColor} roughness={0.3} />
      </RoundedBox>
    </>
  );
};

/** Flared skirt hanging from the hips (attached to the torso, so legs swing under it). */
const Skirt: React.FC<{ color: string }> = ({ color }) => (
  <group position={[0, -1.42, 0]} scale={[1, 1, 0.58]}>
    <mesh rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.43, 1.72, 0.92, 4, 1]} />
      <meshStandardMaterial color={color} roughness={0.55} flatShading />
    </mesh>
  </group>
);

export const R6Character: React.FC<R6CharacterProps> = ({
  look: lookProp,
  position,
  rotationY,
  rotationX = 0,
  rotationZ = 0,
  anim,
  prevAnim,
  animBlend = 1,
  expression,
  prop = 'none',
  chatBubble,
  glowColor,
  glowIntensity = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const look = lookProp ?? CHARACTER_PRESETS.kid_boy;

  // ---- resolve the constructor look into concrete colors ----
  const skin = resolveSkin(look.skin);
  const hair = resolveHairColors(look.hair);
  const topStyle = look.top.style;
  const topColor = resolveColor(look.top.color);
  const topSecondary = look.top.secondary
    ? resolveColor(look.top.secondary)
    : topStyle === 'tshirt'
    ? topColor
    : shade(topColor, 0.6);
  const sleeves =
    look.top.sleeves ??
    (topStyle === 'tank' ? 'none' : topStyle === 'tshirt' || topStyle === 'polo' || topStyle === 'dress' ? 'short' : 'long');
  const sleeveColor = sleeveColorFor(topStyle, topColor, topSecondary);
  const bottom =
    topStyle === 'dress' ? { style: 'skirt' as const, color: look.top.color, legs: look.bottom.legs } : look.bottom;
  const bottomColor = resolveColor(bottom.color);
  const legColor = resolveColor(bottom.legs, skin);
  const shoeStyle = look.shoes.style ?? 'sneakers';
  const shoeColor = resolveColor(look.shoes.color);
  const soleColor = resolveColor(look.shoes.sole, shoeStyle === 'sneakers' ? '#F8FAFC' : shade(shoeColor, 0.55));
  const accessories = normalizeAccessories(look.accessories);
  const facialHair = look.facialHair ?? 'none';
  const facialHairColor = resolveColor(look.facialHairColor, hair.color);

  const isGoldenEyes =
    prop === 'golden_eyes_aura' ||
    prop === 'golden_arms_aura' ||
    prop === 'golden_awakened_symbol';
  const isVillainGoldEyes = prop === 'villain_gold_dark_aura';

  const headGeo = useMemo(() => buildBeveledHeadGeometry(), []);
  const faceTexture = useMemo(
    () =>
      createFaceTexture(skin, expression, {
        freckles: look.freckles,
        blush: look.blush,
        stubble: facialHair === 'stubble' || facialHair === 'beard' ? facialHairColor : undefined,
        mrbeastBeard: facialHair === 'mrbeastBeard' ? facialHairColor : undefined,
        villainFace: topStyle === 'villainArmor',
        creatorFace: topStyle === 'creatorCoat',
        creatorPowerEyes: prop === 'origin_core' || prop === 'creator_aura',
        goldenEyes: isGoldenEyes,
        villainGoldEyes: isVillainGoldEyes,
      }),
    [skin, expression, look.freckles, look.blush, facialHair, facialHairColor, topStyle, prop, isGoldenEyes, isVillainGoldEyes]
  );
  const torsoMaterials = useMemo(() => {
    const mk = (face: 'front' | 'back' | 'side') =>
      new THREE.MeshStandardMaterial({ map: createTopTexture(topStyle, topColor, topSecondary, skin, face), roughness: 0.5 });
    const side = mk('side');
    // BoxGeometry face order: +x, -x, +y, -y, +z (front), -z (back)
    return [side, side, side, side, mk('front'), mk('back')];
  }, [topStyle, topColor, topSecondary, skin]);
  const sleeveTexture = useMemo(
    () => createSleeveTexture(topStyle, topColor, topSecondary),
    [topStyle, topColor, topSecondary]
  );
  const jeansTexture = useMemo(
    () => (bottom.style === 'jeans' ? createJeansTexture(bottomColor) : null),
    [bottom.style, bottomColor]
  );
  const counterTexture = useMemo(() => createWordCounterTexture(prop), [prop]);

  const bubbleTexture = useMemo(() => {
    if (!chatBubble) return null;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 224;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, c.width, c.height);
    // Rounded white speech/thought bubble with bold dark outline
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
    ctx.fillText(chatBubble.slice(0, 18), c.width / 2, ry + rh / 2 + 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [chatBubble]);
  const legProps = {
    bottomStyle: bottom.style,
    bottomColor,
    legColor,
    jeansTexture,
    shoeStyle,
    shoeColor,
    soleColor,
  };

  // Deterministic frame-based procedural joint rotations (with smooth transition blending)
  const t = frame / fps;

  const computePose = (poseAnim: AnimationMode) => {
    let torsoOffsetY = 3.0;
    let torsoOffsetX = 0;
    let torsoRotX = 0;
    let torsoRotY = 0;
    let torsoRotZ = 0;

    let neckRotX = 0;
    let neckRotY = 0;
    let neckRotZ = 0;

    let rShoulderX = 0;
    let rShoulderZ = 0;
    let lShoulderX = 0;
    let lShoulderZ = 0;

    let rHipX = 0;
    let rHipZ = 0;
    let lHipX = 0;
    let lHipZ = 0;

    if (poseAnim === 'idle') {
    const breath = Math.sin(t * 2.0);
    torsoOffsetY = 3.0;
    rShoulderZ = -0.05 - breath * 0.015;
    lShoulderZ = 0.05 + breath * 0.015;
    rShoulderX = Math.sin(t * 1.5) * 0.04;
    lShoulderX = -Math.sin(t * 1.5) * 0.04;
    neckRotY = Math.sin(t * 1.1) * 0.06;
  } else if (anim === 'talk') {
    // Steady body on the ground, calm natural conversational hand gestures that loop seamlessly (frame 0 === last frame)
    const cycles = Math.max(1, Math.round((durationInFrames / fps) / 2.35));
    const phase = (frame / Math.max(1, durationInFrames - 1)) * Math.PI * 2 * cycles;
    torsoOffsetY = 3.0;
    torsoRotY = Math.sin(phase) * 0.04;
    rShoulderX = -0.60 + Math.sin(phase * 2) * 0.22;
    lShoulderX = -0.44 - Math.sin(phase * 2) * 0.16;
    rShoulderZ = -0.12 - (1 - Math.cos(phase * 2)) * 0.05;
    lShoulderZ = 0.12 + (1 - Math.cos(phase * 2)) * 0.05;
    neckRotY = Math.sin(phase) * 0.10;
    neckRotX = Math.sin(phase * 2) * 0.08;
    neckRotZ = Math.cos(phase) * 0.05;
  } else if (poseAnim === 'eat' || poseAnim === 'eat_spoon') {
    // Scoop from plate/bowl up to mouth repeatedly + subtle chew nod
    const cycle = (Math.sin(t * 4.2) + 1) * 0.5; // 0 = plate, 1 = mouth
    torsoOffsetY = 3.0;
    torsoRotX = 0.06 * (1 - cycle);
    rShoulderX = -0.75 - cycle * 1.15;
    rShoulderZ = -0.15 + cycle * 0.25;
    lShoulderX = -0.25;
    lShoulderZ = 0.12;
    neckRotX = 0.16 * (1 - cycle) + Math.sin(t * 14) * 0.04;
  } else if (poseAnim === 'sit') {
    torsoOffsetY = 1.65;
    rHipX = -1.45;
    lHipX = -1.45;
    rHipZ = -0.06;
    lHipZ = 0.06;
    rShoulderX = -0.22;
    lShoulderX = -0.22;
    rShoulderZ = -0.08;
    lShoulderZ = 0.08;
    neckRotY = Math.sin(t * 1.2) * 0.06;
  } else if (poseAnim === 'sit_talk') {
    const phase = t * 4.5;
    torsoOffsetY = 1.65;
    rHipX = -1.45;
    lHipX = -1.45;
    rShoulderX = -0.58 + Math.sin(phase) * 0.24;
    lShoulderX = -0.45 - Math.sin(phase) * 0.18;
    rShoulderZ = -0.14;
    lShoulderZ = 0.14;
    neckRotY = Math.sin(phase * 0.6) * 0.10;
    neckRotX = Math.sin(phase * 1.2) * 0.07;
  } else if (poseAnim === 'nod') {
    torsoOffsetY = 3.0;
    neckRotX = 0.22 * Math.sin(t * 7.5);
    rShoulderZ = -0.06;
    lShoulderZ = 0.06;
  } else if (poseAnim === 'head_shake') {
    torsoOffsetY = 3.0;
    neckRotY = 0.34 * Math.sin(t * 8.5);
    rShoulderZ = -0.06;
    lShoulderZ = 0.06;
  } else if (poseAnim === 'lie_down') {
    torsoOffsetY = 0.65;
    torsoRotX = -Math.PI / 2;
    rShoulderZ = -0.15;
    lShoulderZ = 0.15;
    neckRotX = 0.12;
  } else if (poseAnim === 'peek') {
    torsoOffsetY = 2.95;
    torsoRotX = 0.20;
    torsoRotZ = 0.12;
    neckRotY = -0.22 + Math.sin(t * 2.5) * 0.08;
    rShoulderX = -0.5;
    lShoulderX = -0.35;
  } else if (anim === 'sleep') {
    const snore = Math.sin(t * 2.5);
    torsoOffsetY = 3.0;
    rShoulderZ = -0.15;
    lShoulderZ = 0.15;
    neckRotX = 0.12 + snore * 0.04;
  } else if (anim === 'walk') {
    const speed = 7.5;
    const swing = Math.sin(t * speed);
    torsoOffsetY = 3.0 + Math.abs(Math.cos(t * speed)) * 0.06;
    rShoulderX = swing * 0.75;
    lShoulderX = -swing * 0.75;
    rHipX = -swing * 0.75;
    lHipX = swing * 0.75;
    torsoRotY = swing * 0.06;
  } else if (anim === 'sprint') {
    const speed = 15.0;
    const swing = Math.sin(t * speed);
    torsoOffsetY = 3.0 + Math.abs(Math.cos(t * speed)) * 0.14;
    torsoRotX = 0.28;
    rShoulderX = swing * 1.45;
    lShoulderX = -swing * 1.45;
    rShoulderZ = -0.15;
    lShoulderZ = 0.15;
    rHipX = -swing * 1.3;
    lHipX = swing * 1.3;
    neckRotX = -0.2;
    neckRotY = Math.sin(t * 8) * 0.1;
  } else if (anim === 'jump') {
    rShoulderX = -2.85;
    lShoulderX = -2.85;
    rShoulderZ = -0.2;
    lShoulderZ = 0.2;
    rHipX = -0.45;
    lHipX = 0.45;
    neckRotX = -0.15;
  } else if (anim === 'wave') {
    rShoulderX = -2.65;
    rShoulderZ = -0.25 + Math.sin(t * 6.0) * 0.25;
    lShoulderX = Math.sin(t * 2.0) * 0.06;
    neckRotY = -0.12;
  } else if (anim === 'point') {
    torsoOffsetY = 3.0;
    rShoulderX = -1.35 + Math.sin(t * 2.6) * 0.08;
    rShoulderZ = -0.1;
    lShoulderX = -0.2 + Math.cos(t * 2.2) * 0.06;
    neckRotY = -0.08;
  } else if (anim === 'panting') {
    // Calm tired/sick posture without vertical bobbing or rapid rocking
    torsoOffsetY = 3.0;
    torsoRotX = 0.14;
    rShoulderX = -0.35 + Math.sin(t * 2.4) * 0.10;
    lShoulderX = -0.25 - Math.sin(t * 2.0) * 0.08;
    rShoulderZ = -0.08;
    lShoulderZ = 0.08;
    neckRotX = 0.12;
  } else if (anim === 'knocked') {
    // Lying flat on the ground (knocked out / dead, no spinning)
    torsoOffsetY = 0.65;
    torsoRotX = -1.48;
    rShoulderX = 0.18;
    lShoulderX = 0.22;
    rShoulderZ = -0.22;
    lShoulderZ = 0.25;
    rHipX = -0.08;
    lHipX = 0.08;
    rHipZ = -0.08;
    lHipZ = 0.08;
  } else if (anim === 'celebrate') {
    // Victorious proud pose: both arms raised up, proud posture, NO DISCO SWAY!
    const pump = Math.sin(t * 3.5);
    rShoulderX = -2.6 + pump * 0.12;
    lShoulderX = -2.6 + pump * 0.12;
    rShoulderZ = -0.28;
    lShoulderZ = 0.28;
    neckRotX = -0.15;
  } else if (anim === 'hero_pose') {
    // Exaggerated full-body superhero pose for Chad: chest puffed, right fist raised skyward, left hand on hip, wide heroic stance
    const flex = Math.sin(t * 4.0) * 0.06;
    torsoOffsetY = 3.06;
    torsoRotX = -0.16;
    torsoRotY = -0.24;
    torsoRotZ = 0.08;
    rShoulderX = -2.85 + flex;
    rShoulderZ = -0.38;
    lShoulderX = 0.28;
    lShoulderZ = 0.68;
    rHipX = -0.22;
    rHipZ = -0.24;
    lHipX = 0.22;
    lHipZ = 0.24;
    neckRotX = -0.18;
    neckRotY = 0.22;
  } else if (anim === 'dance') {
    const beat = t * 8.0;
    const sway = Math.sin(beat);
    torsoOffsetX = sway * 0.32;
    torsoOffsetY = 3.0 + Math.abs(Math.cos(beat * 2)) * 0.2;
    torsoRotZ = -sway * 0.14;
    torsoRotY = Math.cos(beat) * 0.4;
    rShoulderZ = -0.95 + Math.sin(beat * 2) * 0.55;
    lShoulderZ = 0.95 + Math.cos(beat * 2) * 0.55;
    rShoulderX = -2.2 + sway * 0.5;
    lShoulderX = -2.2 - sway * 0.5;
    rHipZ = sway * 0.25;
    lHipZ = sway * 0.25;
    neckRotY = -sway * 0.3;
  } else if (anim === 'float') {
    // Gentle hovering in air
    const hover = Math.sin(t * 3.5);
    torsoOffsetY = 3.0 + hover * 0.16;
    rShoulderX = -0.3 + hover * 0.08;
    lShoulderX = -0.3 - hover * 0.08;
    rShoulderZ = -0.35;
    lShoulderZ = 0.35;
    rHipX = 0.22;
    lHipX = -0.14;
  } else if (anim === 'fly') {
    // Flying forward superhero posture
    torsoRotX = 0.65;
    torsoOffsetY = 3.2;
    rShoulderX = -2.85;
    lShoulderX = -2.85;
    rShoulderZ = -0.15;
    lShoulderZ = 0.15;
    rHipX = -0.35;
    lHipX = -0.35;
    neckRotX = -0.58;
  } else if (anim === 'point_down') {
    // Chad floating above, pointing downward and laughing
    rShoulderX = -0.7;
    rShoulderZ = -0.22;
    lShoulderX = 0.35;
    lShoulderZ = 0.28;
    neckRotX = 0.48;
  } else if (anim === 'stare_palms') {
    // Staring at open hands in shock/disbelief
    rShoulderX = -1.4;
    lShoulderX = -1.4;
    rShoulderZ = -0.45;
    lShoulderZ = 0.45;
    neckRotX = 0.55;
  } else if (anim === 'wipe_nose') {
    // Hand wiping nose with tissue
    rShoulderX = -2.15;
    rShoulderZ = -0.55;
    neckRotX = 0.2;
  } else if (anim === 'sneeze') {
    // Sneeze pose without rapid up-down rocking
    torsoOffsetY = 3.0;
    torsoRotX = 0.28;
    neckRotX = 0.32;
    rShoulderX = -1.05;
    lShoulderX = -0.85;
  } else if (anim === 'faceplant') {
    // Flat on floor with head slightly lifted so shocked face is visible
    torsoRotX = Math.PI / 2 - 0.15;
    torsoOffsetY = 0.72;
    rShoulderX = -2.5;
    lShoulderX = -2.5;
    rShoulderZ = -0.65;
    lShoulderZ = 0.65;
    neckRotX = -0.65;
    rHipX = 0.15;
    lHipX = -0.15;
  } else if (anim === 'sad_down') {
    // Looking down with sad/worried posture (Nami beside Pickles)
    torsoOffsetY = 3.0;
    torsoRotX = 0.08;
    neckRotX = 0.36;
    rShoulderX = 0.12;
    lShoulderX = 0.12;
    rShoulderZ = -0.02;
    lShoulderZ = 0.02;
  } else if (anim === 'unconscious') {
    // Lying flat unconscious on the ground (gentle breathing, no spinning)
    torsoOffsetY = 0.65;
    torsoRotX = -1.48;
    rShoulderX = 0.18;
    lShoulderX = 0.22;
    rShoulderZ = -0.22;
    lShoulderZ = 0.25;
    rHipX = -0.08;
    lHipX = 0.08;
    rHipZ = -0.08;
    lHipZ = 0.08;
  } else if (anim === 'kneel') {
    // Kneeling beside fallen ally, leaning forward & shaking gently
    const shake = Math.sin(t * 7.0) * 0.08;
    torsoOffsetY = 2.15;
    torsoRotX = 0.28;
    neckRotX = 0.32;
    rShoulderX = -0.85 + shake;
    lShoulderX = -0.85 - shake;
    rShoulderZ = -0.14;
    lShoulderZ = 0.14;
    rHipX = -1.15;
    lHipX = -1.15;
  } else if (anim === 'guard') {
    // Defensive fighting stance with raised trembling fists
    const tremble = Math.sin(t * 18.0) * 0.04;
    torsoOffsetY = 2.88;
    torsoRotX = 0.12;
    rShoulderX = -1.48 + tremble;
    lShoulderX = -1.35 - tremble;
    rShoulderZ = -0.22;
    lShoulderZ = 0.22;
    rHipX = -0.24;
    lHipX = 0.24;
    rHipZ = -0.16;
    lHipZ = 0.16;
  } else if (poseAnim === 'reach_hand') {
    // Villain extending right hand forward to drain/command energy
    torsoOffsetY = 3.0 + Math.sin(t * 2.0) * 0.08;
    torsoRotX = 0.06;
    rShoulderX = -1.55 + Math.sin(t * 3.0) * 0.05;
    rShoulderZ = -0.12;
    lShoulderX = 0.18;
    lShoulderZ = 0.22;
  }

    return {
      torsoOffsetY, torsoOffsetX, torsoRotX, torsoRotY, torsoRotZ,
      neckRotX, neckRotY, neckRotZ,
      rShoulderX, rShoulderZ, lShoulderX, lShoulderZ,
      rHipX, rHipZ, lHipX, lHipZ,
    };
  };

  const targetPose = computePose(anim);
  const activePose =
    prevAnim && prevAnim !== anim && animBlend < 1
      ? (() => {
          const fromPose = computePose(prevAnim);
          const b = Math.max(0, Math.min(1, animBlend));
          const ease = b * b * (3 - 2 * b);
          return {
            torsoOffsetY: THREE.MathUtils.lerp(fromPose.torsoOffsetY, targetPose.torsoOffsetY, ease),
            torsoOffsetX: THREE.MathUtils.lerp(fromPose.torsoOffsetX, targetPose.torsoOffsetX, ease),
            torsoRotX: THREE.MathUtils.lerp(fromPose.torsoRotX, targetPose.torsoRotX, ease),
            torsoRotY: THREE.MathUtils.lerp(fromPose.torsoRotY, targetPose.torsoRotY, ease),
            torsoRotZ: THREE.MathUtils.lerp(fromPose.torsoRotZ, targetPose.torsoRotZ, ease),
            neckRotX: THREE.MathUtils.lerp(fromPose.neckRotX, targetPose.neckRotX, ease),
            neckRotY: THREE.MathUtils.lerp(fromPose.neckRotY, targetPose.neckRotY, ease),
            neckRotZ: THREE.MathUtils.lerp(fromPose.neckRotZ, targetPose.neckRotZ, ease),
            rShoulderX: THREE.MathUtils.lerp(fromPose.rShoulderX, targetPose.rShoulderX, ease),
            rShoulderZ: THREE.MathUtils.lerp(fromPose.rShoulderZ, targetPose.rShoulderZ, ease),
            lShoulderX: THREE.MathUtils.lerp(fromPose.lShoulderX, targetPose.lShoulderX, ease),
            lShoulderZ: THREE.MathUtils.lerp(fromPose.lShoulderZ, targetPose.lShoulderZ, ease),
            rHipX: THREE.MathUtils.lerp(fromPose.rHipX, targetPose.rHipX, ease),
            rHipZ: THREE.MathUtils.lerp(fromPose.rHipZ, targetPose.rHipZ, ease),
            lHipX: THREE.MathUtils.lerp(fromPose.lHipX, targetPose.lHipX, ease),
            lHipZ: THREE.MathUtils.lerp(fromPose.lHipZ, targetPose.lHipZ, ease),
          };
        })()
      : targetPose;

  const {
    torsoOffsetY, torsoOffsetX, torsoRotX, torsoRotY, torsoRotZ,
    neckRotX, neckRotY, neckRotZ,
    rShoulderX, rShoulderZ, lShoulderX, lShoulderZ,
    rHipX, rHipZ, lHipX, lHipZ,
  } = activePose;

  const hasPowerGlow = Boolean(glowColor && glowIntensity > 0.01);
  const activeGlowCol = glowColor || '#38bdf8';
  const borderAlpha = Math.min(1, glowIntensity * 0.92);
  const auraAlpha = Math.min(1, glowIntensity * 0.24);

  return (
    <group position={position} rotation={[rotationX, rotationY, rotationZ]} scale={look.scale ?? 1}>
      {children}
      {/* Optional Creepy Shadow Tendrils under feet (like Shadow Tag ref_4_t2) */}
      {prop === 'creepy_shadow' && (
        <group position={[0, 0.04, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.45, 24]} />
            <meshBasicMaterial color="#050505" />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const ang = (i / 6) * Math.PI * 2 + Math.sin(t * 4 + i) * 0.15;
            return (
              <mesh
                key={i}
                position={[Math.cos(ang) * 1.5, 0.01, Math.sin(ang) * 1.5]}
                rotation={[-Math.PI / 2, 0, -ang]}
              >
                <coneGeometry args={[0.22, 1.3, 4]} />
                <meshBasicMaterial color="#050505" />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Full-Body Soft Glowing Power Aura Shell (fades smoothly via glowIntensity) */}
      {hasPowerGlow && (
        <group position={[0, 2.6, 0]}>
          <mesh>
            <cylinderGeometry args={[2.15, 2.15, 5.4, 20, 1, true]} />
            <meshBasicMaterial
              color={activeGlowCol}
              transparent
              opacity={auraAlpha * (0.85 + 0.15 * Math.sin(t * 8))}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, -2.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.2, 2.25, 24]} />
            <meshBasicMaterial color={activeGlowCol} transparent opacity={auraAlpha * 1.4} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* 3D Glowing Blue Aura Shield */}
      {prop === 'aura_blue' && (
        <group position={[0, 2.5, 0]}>
          <mesh>
            <cylinderGeometry args={[2.0, 2.0, 5.5, 20, 1, true]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={1.4}
              transparent
              opacity={0.35 + Math.sin(t * 8) * 0.1}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight color="#38bdf8" intensity={2.8} distance={10} />
        </group>
      )}

      {/* Invisibility Flicker Effect */}
      {prop === 'invisible_flicker' && (
        <group position={[0, 2.5, 0]}>
          <mesh>
            <cylinderGeometry args={[1.35, 1.35, 5.1, 16, 1, true]} />
            <meshBasicMaterial
              color="#c084fc"
              transparent
              opacity={0.14 + (Math.sin(t * 16) > 0 ? 0.28 : 0)}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* Scattered Dropped Books on Floor around Feet */}
      {prop === 'books_dropped' && (
        <group position={[0, 0.05, 0]}>
          {[
            { p: [-1.2, 0.05, 0.8], r: [0, 0.45, 0], c: '#ef4444' },
            { p: [0.9, 0.05, 1.1], r: [0, -0.65, 0], c: '#3b82f6' },
            { p: [0.1, 0.05, -0.9], r: [0, 1.1, 0], c: '#eab308' },
            { p: [-0.8, 0.05, -1.2], r: [0, -0.3, 0], c: '#10b981' },
          ].map((bk, i) => (
            <group key={`bk${i}`} position={bk.p as any} rotation={bk.r as any}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.95, 0.14, 1.25]} />
                <meshStandardMaterial color={bk.c} roughness={0.4} />
              </mesh>
              <mesh position={[0.42, 0, 0]}>
                <boxGeometry args={[0.12, 0.12, 1.2]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.6} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Wind Burst Scattering Loose Paper Sheets */}
      {prop === 'wind_papers' && (
        <group position={[0, 2.2, 0]}>
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i / 8) * Math.PI * 2 + t * 4.5;
            const dist = 1.4 + ((i * 0.4) % 2.2);
            const py = Math.sin(t * 6 + i) * 1.5;
            return (
              <mesh
                key={`wp${i}`}
                position={[Math.cos(ang) * dist, py, Math.sin(ang) * dist]}
                rotation={[t * 3 + i, t * 4 + i, 0.35]}
              >
                <planeGeometry args={[0.65, 0.85]} />
                <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} roughness={0.8} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Telekinesis: Suspended Floating School Locker */}
      {prop === 'telekinesis_locker' && (
        <group position={[0, 3.2 + Math.sin(t * 3.5) * 0.35, 3.6]} rotation={[0.12, -0.22, 0.08]}>
          {/* Main Locker Body */}
          <mesh castShadow>
            <boxGeometry args={[1.8, 4.4, 1.5]} />
            <meshStandardMaterial color="#2563eb" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Locker Vents */}
          {[-0.8, -0.5, 0.9, 1.2].map((vy, i) => (
            <mesh key={`vent${i}`} position={[0, vy, 0.76]}>
              <boxGeometry args={[1.1, 0.08, 0.04]} />
              <meshStandardMaterial color="#1e3a8a" roughness={0.5} />
            </mesh>
          ))}
          {/* Locker Handle */}
          <mesh position={[0.55, 0, 0.8]}>
            <boxGeometry args={[0.1, 0.45, 0.12]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Glowing Telekinesis Ring underneath */}
          <mesh position={[0, -2.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.4, 0.06, 8, 24]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1.5} />
          </mesh>
        </group>
      )}

      {/* Swirling Ring of Fire Shaped in Air */}
      {prop === 'fire_ring' && (
        <group position={[0, 2.5, 2.2]} rotation={[0.2, 0, t * 3.5]}>
          <mesh>
            <torusGeometry args={[1.65, 0.24, 12, 32]} />
            <meshStandardMaterial
              color="#ff4500"
              emissive="#ff2200"
              emissiveIntensity={2.5}
              roughness={0.2}
            />
          </mesh>
          {/* Fire tongue spikes along ring */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const rad = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={`flame${i}`}
                position={[Math.cos(rad) * 1.65, Math.sin(rad) * 1.65, 0]}
                rotation={[0, 0, rad + Math.PI / 2]}
              >
                <coneGeometry args={[0.2, 0.65, 4]} />
                <meshStandardMaterial color="#ffd700" emissive="#ff8c00" emissiveIntensity={3.0} />
              </mesh>
            );
          })}
          <pointLight color="#ff4500" intensity={4.5} distance={12} />
        </group>
      )}

      {/* Massive Crackling Lightning Bolt Striking Lockers */}
      {prop === 'lightning_bolt' && (
        <group position={[0, 0, 0]}>
          <group position={[1.8, 4.2, 0.8]} rotation={[0, 0, -0.15]}>
            <mesh>
              <cylinderGeometry args={[0.15, 0.25, 7.5, 6]} />
              <meshStandardMaterial color="#ffffff" emissive="#38bdf8" emissiveIntensity={4.5} />
            </mesh>
            <mesh position={[-0.4, -1.2, 0.2]} rotation={[0, 0, 0.6]}>
              <cylinderGeometry args={[0.08, 0.15, 2.8, 6]} />
              <meshStandardMaterial color="#67e8f9" emissive="#0284c7" emissiveIntensity={4.0} />
            </mesh>
            <pointLight color="#67e8f9" intensity={6.0} distance={15} />
          </group>
        </group>
      )}

      {/* HumanoidRootPart / Torso Pivot */}
      <group
        position={[torsoOffsetX, torsoOffsetY, 0]}
        rotation={[torsoRotX, torsoRotY, torsoRotZ]}
      >
        {/* 1. TORSO (2 x 2 x 1 studs) with textured clothing */}
        {hasPowerGlow && (
          <mesh>
            <boxGeometry args={[2.22, 2.22, 1.22]} />
            <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
          </mesh>
        )}
        <RoundedBox args={[2.0, 2.0, 1.0]} radius={0.08} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color={topColor} roughness={0.5} />
        </RoundedBox>
        <mesh castShadow receiveShadow material={torsoMaterials}>
          <boxGeometry args={[1.90, 1.90, 1.01]} />
        </mesh>
        {bottom.style === 'skirt' && <Skirt color={bottomColor} />}

        {/* Faint Golden Chest Flicker (Scene 4 Bed montage) */}
        {prop === 'chest_faint_glow' && (
          <group position={[0, 0.25, 0.52]}>
            <mesh>
              <sphereGeometry args={[0.22, 12, 12]} />
              <meshStandardMaterial
                color="#fde047"
                emissive="#facc15"
                emissiveIntensity={0.45 * (0.8 + 0.2 * Math.sin(t * 10))}
                roughness={0.2}
              />
            </mesh>
            <pointLight color="#facc15" intensity={0.65} distance={3.5} />
          </group>
        )}

        {/* Powerful Divine Golden Chest Glow (Scene 15 Transformation & Heart-Seed Symbol) */}
        {prop === 'chest_divine_glow' && (
          <group position={[0, 0.25, 0.53]}>
            {/* Radiant pulsing golden heart-seed core */}
            <mesh scale={[1 + Math.sin(t * 6) * 0.10, 1 + Math.sin(t * 6) * 0.10, 0.45]}>
              <sphereGeometry args={[0.32, 18, 18]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#facc15"
                emissiveIntensity={4.0}
                roughness={0.1}
              />
            </mesh>
            {/* Sacred Golden Heart-Seed Symbol (Slender 8-point star + concentric rune rings) */}
            <group position={[0, 0, 0.16]} rotation={[0, 0, t * 1.4]}>
              {/* Vertical & Horizontal slender golden diamond rays */}
              <mesh>
                <boxGeometry args={[0.10, 0.96, 0.02]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh>
                <boxGeometry args={[0.96, 0.10, 0.02]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              {/* Diagonal golden rays */}
              <mesh rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.08, 0.72, 0.015]} />
                <meshBasicMaterial color="#fde047" />
              </mesh>
              <mesh rotation={[0, 0, -Math.PI / 4]}>
                <boxGeometry args={[0.08, 0.72, 0.015]} />
                <meshBasicMaterial color="#fde047" />
              </mesh>
              {/* Inner crisp golden rune ring */}
              <mesh>
                <ringGeometry args={[0.36, 0.44, 32]} />
                <meshBasicMaterial color="#fde047" side={THREE.DoubleSide} />
              </mesh>
            </group>
            {/* Outer counter-rotating arcane ring */}
            <mesh position={[0, 0, 0.15]} rotation={[0, 0, -t * 2.2]}>
              <ringGeometry args={[0.56, 0.63, 6]} />
              <meshBasicMaterial color="#facc15" side={THREE.DoubleSide} transparent opacity={0.85} />
            </mesh>
            {/* Flight sonic golden shockwave rings when flying */}
            {anim === 'fly' && (
              <group position={[0, 0, -0.6]}>
                <mesh scale={[1 + ((t * 4) % 1.5), 1 + ((t * 4) % 1.5), 1]}>
                  <ringGeometry args={[1.1, 1.45, 24]} />
                  <meshBasicMaterial color="#fde047" side={THREE.DoubleSide} transparent opacity={0.75} />
                </mesh>
                <mesh position={[0, 0, -1.2]} scale={[1.4 + ((t * 4) % 1.5), 1.4 + ((t * 4) % 1.5), 1]}>
                  <ringGeometry args={[1.4, 1.85, 24]} />
                  <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.55} />
                </mesh>
              </group>
            )}
            {/* Dynamic illuminating golden pointLight */}
            <pointLight color="#ffd700" intensity={5.5} distance={22} />
          </group>
        )}

        {/* Flickering / Weakening Golden Chest Symbol (Part 3: unstable golden + purple glitch sparks) */}
        {prop === 'chest_flicker' && (
          <group position={[0, 0.25, 0.53]}>
            {Math.sin(t * 32) > -0.15 && (
              <group scale={[0.85 + Math.sin(t * 24) * 0.28, 0.85 + Math.sin(t * 24) * 0.28, 1]}>
                <mesh scale={[1, 1, 0.45]}>
                  <sphereGeometry args={[0.28, 16, 16]} />
                  <meshBasicMaterial color={Math.sin(t * 18) > 0.3 ? '#fef08a' : '#facc15'} />
                </mesh>
                <group position={[0, 0, 0.16]} rotation={[0, 0, t * 2.5]}>
                  <mesh>
                    <boxGeometry args={[0.09, 0.88, 0.02]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                  <mesh>
                    <boxGeometry args={[0.88, 0.09, 0.02]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                  <mesh>
                    <ringGeometry args={[0.34, 0.42, 24]} />
                    <meshBasicMaterial color="#fde047" side={THREE.DoubleSide} />
                  </mesh>
                </group>
                <pointLight color="#facc15" intensity={3.2} distance={10} />
              </group>
            )}
            {/* Unstable sputtering golden & dark-violet sparks around the flickering chest symbol */}
            {[0, 1, 2, 3, 4, 5].map((si) => {
              const ang = (si / 6) * Math.PI * 2 + t * 9;
              const rad = 0.42 + ((t * 3.5 + si * 0.3) % 0.55);
              return (
                <mesh
                  key={`fsp${si}`}
                  position={[Math.cos(ang) * rad, Math.sin(ang) * rad, 0.18]}
                  rotation={[0, 0, ang]}
                >
                  <boxGeometry args={[0.16, 0.05, 0.04]} />
                  <meshBasicMaterial color={si % 2 === 0 ? '#fde047' : '#c084fc'} />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Villain 3D Obsidian Final-Boss Armor, Spiked Pauldrons, Glowing Abyssal Core & Horned Crown */}
        {topStyle === 'villainArmor' && (
          <group>
            {/* Armored Obsidian Chestplate & Glowing Purple Abyssal Core */}
            <RoundedBox position={[0, 0.15, 0.48]} args={[1.92, 1.45, 0.22]} radius={0.05}>
              <meshStandardMaterial color="#09090B" metalness={0.75} roughness={0.28} />
            </RoundedBox>
            <mesh position={[0, 0.22, 0.61]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.58, 0.58, 0.06]} />
              <meshBasicMaterial color="#A855F7" />
            </mesh>
            <mesh position={[0, 0.22, 0.63]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.34, 0.34, 0.06]} />
              <meshBasicMaterial color="#F3E8FF" />
            </mesh>
            {/* Giant Spiked Dark-Armor Shoulder Pauldrons */}
            {[-1, 1].map((s) => (
              <group key={`pauldron${s}`} position={[s * 1.45, 0.88, 0]}>
                <RoundedBox args={[1.25, 0.62, 1.32]} radius={0.08} rotation={[0, 0, s * -0.22]}>
                  <meshStandardMaterial color="#09090B" metalness={0.8} roughness={0.25} />
                </RoundedBox>
                <mesh position={[s * 0.25, 0.48, 0]} rotation={[0, 0, s * -0.38]}>
                  <coneGeometry args={[0.24, 0.85, 4]} />
                  <meshBasicMaterial color="#7E22CE" />
                </mesh>
                <mesh position={[s * -0.15, 0.42, 0]} rotation={[0, 0, s * -0.18]}>
                  <coneGeometry args={[0.18, 0.62, 4]} />
                  <meshStandardMaterial color="#18181B" metalness={0.8} roughness={0.2} />
                </mesh>
              </group>
            ))}
            {/* Horned Dark Warlord Crown above Head */}
            <group position={[0, 2.32, 0]}>
              {[-1, 1].map((s) => (
                <mesh key={`vh${s}`} position={[s * 0.58, 0.38, 0.1]} rotation={[0.18, 0, s * -0.35]}>
                  <coneGeometry args={[0.22, 1.15, 5]} />
                  <meshBasicMaterial color="#9333EA" />
                </mesh>
              ))}
              <mesh position={[0, 0.42, 0.35]} rotation={[0.2, 0, 0]}>
                <coneGeometry args={[0.18, 0.85, 4]} />
                <meshBasicMaterial color="#E879F9" />
              </mesh>
            </group>
            {/* Flowing Dark Abyssal Cape behind Torso */}
            <mesh position={[0, -0.45, -0.58]} rotation={[0.12 + Math.sin(t * 3) * 0.05, 0, 0]}>
              <boxGeometry args={[2.35, 3.1, 0.12]} />
              <meshStandardMaterial color="#090514" roughness={0.85} />
            </mesh>
          </group>
        )}

        {/* Villain Dark Purple & Black Supernatural Energy Aura (Scene 2 & Scene 4) */}
        {prop === 'villain_dark_aura' && (
          <group position={[0, 0.0, -0.65]}>
            {/* Swirling dark-purple & black halo rings BEHIND the Villain so they never block his face */}
            <mesh position={[0, 0.6, -0.4]} rotation={[0, 0, t * 2.2]}>
              <ringGeometry args={[2.15, 2.42, 32]} />
              <meshBasicMaterial color="#9333EA" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, -1.85, 0.65]} rotation={[Math.PI / 2, 0, -t * 1.8]}>
              <ringGeometry args={[1.65, 2.05, 32]} />
              <meshBasicMaterial color="#A855F7" side={THREE.DoubleSide} transparent opacity={0.8} />
            </mesh>
            {/* Floating dark-purple & black energy orbs framing the Villain's sides */}
            {[-1, 1].map((side) =>
              [0, 1, 2].map((oi) => {
                const oy = -0.8 + oi * 1.15 + Math.sin(t * 3.5 + oi + side) * 0.25;
                const ox = side * (2.15 + (oi === 1 ? 0.35 : 0.0));
                return (
                  <mesh key={`vorb_${side}_${oi}`} position={[ox, oy, 0.2]}>
                    <sphereGeometry args={[0.26, 12, 12]} />
                    <meshBasicMaterial color={(oi + (side > 0 ? 1 : 0)) % 2 === 0 ? '#A855F7' : '#090514'} />
                  </mesh>
                );
              })
            )}
            <pointLight color="#9333EA" intensity={5.0} distance={18} />
          </group>
        )}

        {/* The Creator Cosmic Aura: Floating black cubes, purple energy particles & cosmic ring */}
        {(prop === 'creator_aura' || prop === 'origin_core') && (
          <group position={[0, 0.2, -0.35]}>
            {/* Subtle cosmic purple ring behind him */}
            <mesh position={[0, 0.7, -0.55]} rotation={[0, 0, t * 1.4]}>
              <ringGeometry args={[2.35, 2.52, 32]} />
              <meshBasicMaterial color="#A855F7" side={THREE.DoubleSide} transparent opacity={0.75} />
            </mesh>
            {/* Floating black cubes orbiting around him */}
            {[0, 1, 2, 3, 4, 5].map((ci) => {
              const ang = t * 0.9 + (ci * Math.PI) / 3;
              const rad = 2.0 + (ci % 2) * 0.65;
              const cy = -0.6 + (ci % 3) * 1.05 + Math.sin(t * 2.2 + ci) * 0.25;
              return (
                <mesh
                  key={`ccube_${ci}`}
                  position={[Math.cos(ang) * rad, cy, Math.sin(ang) * 0.9]}
                  rotation={[t * 1.2 + ci, t * 0.8 + ci, ci]}
                >
                  <boxGeometry args={[0.32, 0.32, 0.32]} />
                  <meshStandardMaterial color="#09090B" emissive="#581C87" emissiveIntensity={0.6} />
                </mesh>
              );
            })}
            {/* Purple cosmic energy particles */}
            {[-1, 1].map((side) =>
              [0, 1, 2, 3].map((pi) => (
                <mesh
                  key={`cpart_${side}_${pi}`}
                  position={[
                    side * (1.55 + (pi % 2) * 0.55) + Math.sin(t * 3 + pi) * 0.18,
                    -0.9 + pi * 0.85 + Math.cos(t * 2.5 + pi) * 0.22,
                    0.15,
                  ]}
                >
                  <sphereGeometry args={[0.14, 8, 8]} />
                  <meshBasicMaterial color={pi % 2 === 0 ? '#E879F9' : '#9333EA'} />
                </mesh>
              )),
            )}
            <pointLight color="#A855F7" intensity={5.5} distance={18} />
          </group>
        )}

        {/* Villain Absorbed Golden + Dark Mixed Supernatural Aura (Scene 2) */}
        {prop === 'villain_gold_dark_aura' && (
          <group position={[0, 0.0, -0.65]}>
            <mesh position={[0, 0.6, -0.4]} rotation={[0, 0, t * 2.8]}>
              <ringGeometry args={[2.25, 2.58, 32]} />
              <meshBasicMaterial color="#9333EA" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0.6, -0.25]} rotation={[0, 0, -t * 3.4]}>
              <ringGeometry args={[1.75, 2.02, 32]} />
              <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, -1.85, 0.65]} rotation={[Math.PI / 2, 0, -t * 2.2]}>
              <ringGeometry args={[1.8, 2.25, 32]} />
              <meshBasicMaterial color="#FDE047" side={THREE.DoubleSide} transparent opacity={0.85} />
            </mesh>
            {[-1, 1].map((side) =>
              [0, 1, 2, 3].map((oi) => {
                const oy = -0.9 + oi * 0.95 + Math.sin(t * 4.2 + oi + side) * 0.28;
                const ox = side * (2.25 + (oi % 2) * 0.35);
                return (
                  <mesh key={`vgorb_${side}_${oi}`} position={[ox, oy, 0.25]}>
                    <sphereGeometry args={[0.28, 12, 12]} />
                    <meshBasicMaterial color={(oi + (side > 0 ? 1 : 0)) % 2 === 0 ? '#FACC15' : '#9333EA'} />
                  </mesh>
                );
              })
            )}
            <pointLight color="#FACC15" intensity={7.5} distance={24} />
            <pointLight color="#9333EA" intensity={5.5} distance={24} />
          </group>
        )}

        {/* Pickles Awakened Golden Eyes / Body Aura (NO chest symbol) */}
        {(prop === 'golden_eyes_aura' || prop === 'golden_arms_aura') && (
          <group position={[0, 0.2, 0]}>
            <mesh position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, t * 2.0]}>
              <ringGeometry args={[1.25, 1.55, 28]} />
              <meshBasicMaterial color="#FDE047" side={THREE.DoubleSide} transparent opacity={0.78} />
            </mesh>
            <pointLight color="#FACC15" intensity={4.8} distance={14} />
          </group>
        )}

        {/* Pickles Mysterious Awakened Symbol Behind Him (Scene 5 & Cliffhanger) */}
        {prop === 'golden_awakened_symbol' && (
          <group position={[0, 0.8, -1.15]}>
            {/* Outer rotating sacred golden ring */}
            <mesh rotation={[0, 0, t * 1.4]}>
              <ringGeometry args={[2.55, 2.82, 36]} />
              <meshBasicMaterial color="#FACC15" side={THREE.DoubleSide} />
            </mesh>
            {/* Counter-rotating inner geometric ring */}
            <mesh position={[0, 0, 0.08]} rotation={[0, 0, -t * 2.1]}>
              <ringGeometry args={[1.65, 1.88, 6]} />
              <meshBasicMaterial color="#FEF08A" side={THREE.DoubleSide} />
            </mesh>
            {/* Mysterious 4-pointed star / diamond crest (clean hollow ring, no raw wireframe) */}
            <mesh position={[0, 0, 0.14]} rotation={[0, 0, Math.PI / 4 + Math.sin(t * 2.0) * 0.06]}>
              <ringGeometry args={[1.05, 1.24, 4]} />
              <meshBasicMaterial color="#FDE047" transparent opacity={0.92} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.18]} rotation={[0, 0, t * 1.1]}>
              <ringGeometry args={[0.42, 0.72, 4]} />
              <meshBasicMaterial color="#FFFFFF" side={THREE.DoubleSide} />
            </mesh>
            {/* Pulsing radial spokes */}
            {[0, 1, 2, 3].map((si) => (
              <mesh key={`gspoke_${si}`} position={[0, 0, 0.05]} rotation={[0, 0, (si * Math.PI) / 4 + t * 0.4]}>
                <boxGeometry args={[0.12, 5.4 + Math.sin(t * 5.0) * 0.25, 0.08]} />
                <meshBasicMaterial color="#FDE047" transparent opacity={0.78} />
              </mesh>
            ))}
            <pointLight color="#FDE047" intensity={9.0} distance={22} />
          </group>
        )}

        {/* Villain Supernatural Wind Gust Stream (Scene 3: blowing Mr. Beastn't away in world +X direction) */}
        {prop === 'villain_wind_gust' && (
          <group position={[0, 0.15, 1.4]}>
            {/* Expanding wind vortex rings rushing forward along the Villain's facing direction */}
            {[0, 1, 2, 3, 4].map((wi) => {
              const prog = ((t * 2.8 + wi * 0.2) % 1.0);
              const dist = 0.8 + prog * 6.5;
              const rad = 0.55 + prog * 1.45;
              return (
                <mesh key={`wring${wi}`} position={[0, prog * 0.85, dist]}>
                  <torusGeometry args={[rad, 0.07, 8, 24]} />
                  <meshBasicMaterial color={wi % 2 === 0 ? '#E0F2FE' : '#C084FC'} transparent opacity={0.85 * (1 - prog * 0.55)} />
                </mesh>
              );
            })}
            {/* Long rushing wind-streak lines showing exact wind direction */}
            {[-0.9, -0.45, 0, 0.45, 0.9].map((wy, li) => {
              const lprog = ((t * 3.6 + li * 0.18) % 1.0);
              const ldist = 1.2 + lprog * 6.0;
              return (
                <mesh key={`wline${li}`} position={[(li - 2) * 0.25, wy + lprog * 0.8, ldist]} rotation={[Math.PI / 2 - 0.12, 0, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 2.6, 6]} />
                  <meshBasicMaterial color="#F8FAFC" transparent opacity={0.85} />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Nami's 3D lowered hoodie collar/cap resting around shoulders & upper back */}
        {topStyle === 'namiHoodie' && (
          <group position={[0, 0.96, -0.08]}>
            {/* Left & Right folded hood collar flaps framing neck (open in front V) */}
            {[-1, 1].map((s) => (
              <mesh
                key={s}
                position={[s * 0.56, 0.04, 0.10]}
                rotation={[0.25, s * 0.35, s * -0.45]}
                scale={[0.85, 0.55, 1.35]}
              >
                <sphereGeometry args={[0.32, 14, 12]} />
                <meshStandardMaterial color={topColor} roughness={0.65} />
              </mesh>
            ))}
            {/* Folded hood pouch resting down on upper back (-Z) */}
            <mesh position={[0, -0.18, -0.52]} rotation={[0.32, 0, 0]} scale={[1.25, 0.85, 0.58]}>
              <sphereGeometry args={[0.66, 18, 14]} />
              <meshStandardMaterial color={topColor} roughness={0.68} />
            </mesh>
          </group>
        )}

        {/* Mr Beast't's 3D Black Hoodie Collar, Back Hood Pouch & Chunky Gold Cuban Link Chain */}
        {(topStyle === 'beastHoodie' || accessories.some((a) => a.type === 'goldChain')) && (
          <group>
            {topStyle === 'beastHoodie' && (
              <group position={[0, 0.98, -0.06]}>
                {/* Left & Right sculpted black hood collar rims framing the neck & gold chain */}
                {[-1, 1].map((s) => (
                  <group key={`bhc${s}`}>
                    <mesh
                      position={[s * 0.62, 0.03, 0.12]}
                      rotation={[0.28, s * 0.32, s * -0.42]}
                      scale={[0.82, 0.56, 1.48]}
                      castShadow
                    >
                      <sphereGeometry args={[0.34, 16, 12]} />
                      <meshStandardMaterial color="#16161A" roughness={0.62} />
                    </mesh>
                    {/* Front hood lapel angling down toward zipper track */}
                    <mesh
                      position={[s * 0.46, -0.18, 0.44]}
                      rotation={[0.15, 0, s * 0.42]}
                      scale={[0.42, 0.85, 0.36]}
                    >
                      <sphereGeometry args={[0.28, 12, 10]} />
                      <meshStandardMaterial color="#16161A" roughness={0.62} />
                    </mesh>
                  </group>
                ))}
                {/* Sculpted 3D V-shaped black hood pouch hanging flat against the upper back (matching part_1 & part_2) */}
                <mesh position={[0, -0.14, -0.48]} rotation={[0.16, 0, 0]} scale={[1.26, 0.58, 0.28]} castShadow>
                  <sphereGeometry args={[0.64, 20, 16]} />
                  <meshStandardMaterial color="#16161A" roughness={0.64} />
                </mesh>
                <mesh position={[0, -0.34, -0.48]} rotation={[0.12, 0, 0]} scale={[0.78, 0.54, 0.24]} castShadow>
                  <sphereGeometry args={[0.52, 18, 14]} />
                  <meshStandardMaterial color="#121216" roughness={0.66} />
                </mesh>
              </group>
            )}

            {/* Chunky 3D Gold Cuban Link Chain Necklace draping around neck & upper chest */}
            <group position={[0, 0, 0]}>
              {Array.from({ length: 22 }).map((_, i) => {
                const a = (i / 22) * Math.PI * 2;
                // a = 0 is front (+Z), a = PI is back (-Z)
                const sinA = Math.sin(a);
                const cosA = Math.cos(a);
                const frontDip = Math.max(0, cosA);
                const x = sinA * (0.48 + frontDip * 0.05);
                const y = 1.04 - Math.pow(frontDip, 1.35) * 0.38;
                const z = cosA > 0 ? 0.53 + (1 - frontDip) * 0.04 : cosA * 0.48 - 0.04;
                const tiltZ = -sinA * 0.55;
                const tiltY = a;
                const tiltX = Math.PI / 2 + (i % 2 === 0 ? 0.38 : -0.38);
                return (
                  <mesh
                    key={`gl${i}`}
                    position={[x, y, z]}
                    rotation={[tiltX, tiltY, tiltZ]}
                    scale={[1.15, 0.82, 1.0]}
                    castShadow
                  >
                    <torusGeometry args={[0.072, 0.032, 10, 16]} />
                    <meshStandardMaterial color="#FACC15" metalness={0.86} roughness={0.18} />
                  </mesh>
                );
              })}
            </group>
          </group>
        )}

        {/* The Creator's 3D Long Black Coat with high collar, glowing purple trim & cosmic chest symbol */}
        {topStyle === 'creatorCoat' && (
          <group position={[0, 0, 0]}>
            {/* Glowing 3D purple crosshair chest emblem */}
            <group position={[0, 0.28, 0.54]}>
              <mesh>
                <torusGeometry args={[0.21, 0.032, 8, 24]} />
                <meshBasicMaterial color="#C084FC" />
              </mesh>
              <mesh>
                <boxGeometry args={[0.05, 0.72, 0.04]} />
                <meshBasicMaterial color="#E879F9" />
              </mesh>
              <mesh>
                <boxGeometry args={[0.58, 0.05, 0.04]} />
                <meshBasicMaterial color="#E879F9" />
              </mesh>
            </group>

            {/* High popped black coat collar with glowing purple rim */}
            <group position={[0, 1.05, -0.08]}>
              <mesh position={[0, 0.14, -0.44]} rotation={[-0.18, 0, 0]}>
                <boxGeometry args={[1.52, 0.56, 0.14]} />
                <meshLambertMaterial color="#0A0A0F" />
              </mesh>
              <mesh position={[0, 0.42, -0.49]} rotation={[-0.18, 0, 0]}>
                <boxGeometry args={[1.56, 0.06, 0.16]} />
                <meshBasicMaterial color="#A855F7" />
              </mesh>
              {[-1, 1].map((s) => (
                <group key={`ccol_${s}`} position={[s * 0.78, 0.12, -0.08]} rotation={[0, s * 0.18, s * -0.18]}>
                  <mesh>
                    <boxGeometry args={[0.14, 0.54, 0.78]} />
                    <meshLambertMaterial color="#0A0A0F" />
                  </mesh>
                  <mesh position={[0, 0.27, 0]}>
                    <boxGeometry args={[0.16, 0.06, 0.80]} />
                    <meshBasicMaterial color="#A855F7" />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Long flared black coat tails draping down around legs */}
            {/* Back coat panel */}
            <mesh position={[0, -0.95, -0.58]} rotation={[0.14, 0, 0]}>
              <boxGeometry args={[2.15, 2.35, 0.14]} />
              <meshLambertMaterial color="#0A0A0F" />
            </mesh>
            {/* Glowing purple bottom hem on back coat */}
            <mesh position={[0, -2.1, -0.74]} rotation={[0.14, 0, 0]}>
              <boxGeometry args={[2.18, 0.08, 0.16]} />
              <meshBasicMaterial color="#A855F7" />
            </mesh>
            {/* Left & right flared side/front coat panels with glowing purple inner edge */}
            {[-1, 1].map((s) => (
              <group key={`ctail_${s}`} position={[s * 0.88, -0.95, -0.05]} rotation={[0.08, s * -0.18, s * -0.14]}>
                <mesh>
                  <boxGeometry args={[0.72, 2.32, 0.98]} />
                  <meshLambertMaterial color="#0A0A0F" />
                </mesh>
                <mesh position={[s * -0.34, 0, 0.48]}>
                  <boxGeometry args={[0.06, 2.32, 0.06]} />
                  <meshBasicMaterial color="#A855F7" />
                </mesh>
                <mesh position={[0, -1.14, 0]}>
                  <boxGeometry args={[0.74, 0.07, 1.0]} />
                  <meshBasicMaterial color="#A855F7" />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* Doflamingo's 3D Fluffy Pink Flamingo Feather Coat draped over shoulders & back */}
        {topStyle === 'doffyCoat' && (
          <group position={[0, 0.1, -0.15]}>
            {/* Fluffy high pink feather collar framing shoulders & neck */}
            {[-1.35, -1.05, -0.75, -0.42, 0, 0.42, 0.75, 1.05, 1.35].map((ang, i) => {
              const r = 1.25;
              const x = Math.sin(ang) * r;
              const z = -Math.cos(ang) * 0.72 - 0.12;
              const y = 0.95 + Math.cos(ang * 0.8) * 0.22;
              return (
                <group key={`fc${i}`} position={[x, y, z]}>
                  <mesh scale={[1.15, 0.85, 0.95]}>
                    <dodecahedronGeometry args={[0.42, 1]} />
                    <meshStandardMaterial color={i % 2 === 0 ? '#F472B6' : '#F9A8D4'} roughness={0.75} />
                  </mesh>
                  <mesh position={[x * 0.18, 0.22, -0.08]} rotation={[0.2, 0, -ang * 0.6]}>
                    <coneGeometry args={[0.22, 0.52, 5]} />
                    <meshStandardMaterial color="#F9A8D4" roughness={0.75} />
                  </mesh>
                </group>
              );
            })}
            {/* Wide feathered cape draping down behind arms & torso */}
            {[0, 1, 2, 3].map((row) => {
              const y = 0.45 - row * 0.62;
              const widthScale = 1.55 + row * 0.14;
              return (
                <group key={`fr${row}`} position={[0, y, -0.52]}>
                  {[-1.2, -0.85, -0.45, 0, 0.45, 0.85, 1.2].map((u, j) => (
                    <mesh
                      key={`fp${j}`}
                      position={[u * widthScale, (j % 2) * 0.08, Math.abs(u) * 0.28]}
                      rotation={[-0.15, 0, -u * 0.35]}
                      scale={[1.1, 1.25, 0.75]}
                    >
                      <dodecahedronGeometry args={[0.46, 1]} />
                      <meshStandardMaterial color={(row + j) % 2 === 0 ? '#F472B6' : '#F9A8D4'} roughness={0.78} />
                    </mesh>
                  ))}
                </group>
              );
            })}
          </group>
        )}

        {/* Backpack prop on back of torso */}
        {prop === 'backpack' && (
          <group position={[0, 0.1, -0.72]}>
            <RoundedBox args={[1.5, 1.6, 0.55]} radius={0.12} smoothness={3} castShadow>
              <meshStandardMaterial color="#EF4444" roughness={0.5} />
            </RoundedBox>
            <RoundedBox position={[0, -0.25, -0.25]} args={[1.1, 0.75, 0.25]} radius={0.08} castShadow>
              <meshStandardMaterial color="#B91C1C" roughness={0.5} />
            </RoundedBox>
          </group>
        )}

        {/* 2. NECK & HEAD */}
        <group position={[0, 1.0, 0]} rotation={[neckRotX, neckRotY, neckRotZ]}>
          <group position={[0, 0.62, 0]}>
            {/* Beveled Roblox Cylinder Head */}
            {hasPowerGlow && (
              <mesh scale={[1.15, 1.15, 1.15]} geometry={headGeo}>
                <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
              </mesh>
            )}
            <mesh geometry={headGeo} castShadow receiveShadow>
              <meshStandardMaterial color={skin} roughness={0.38} />
            </mesh>
            {/* Front Face Decal Wrap (+Z) */}
            <mesh>
              <cylinderGeometry args={[0.626, 0.626, 0.94, 28, 1, true, -Math.PI / 3, (2 * Math.PI) / 3]} />
              <meshStandardMaterial map={faceTexture} roughness={0.38} />
            </mesh>

            <FacialHairMesh type={facialHair} color={facialHairColor} />

            {/* Subtle 3D skin-toned ears on head sides for Mr Beast't (matching part_0, part_1, part_2) */}
            {facialHair === 'mrbeastBeard' &&
              [-1, 1].map((s) => (
                <mesh
                  key={`ear${s}`}
                  position={[s * 0.62, 0.04, 0.0]}
                  rotation={[0.12, 0, 0]}
                  scale={[0.38, 0.85, 0.58]}
                  castShadow
                >
                  <sphereGeometry args={[0.19, 12, 10]} />
                  <meshStandardMaterial color={skin} roughness={0.4} />
                </mesh>
              ))}

            {/* Sculpted Layered Hair System */}
            <HairSystem style={look.hair.style} color={hair.color} highlight={hair.highlight} ombre={hair.ombre} />

            {/* Hats, glasses, headphones, bows... */}
            {accessories.map((acc, i) => (
              <HeadAccessory key={`${acc.type}-${i}`} spec={acc} />
            ))}

            {/* Optional Glowing Halo above Head (like The Three Tokens ref_5) */}
            {(prop === 'halo_gold' || prop === 'halo_red' || prop === 'counter_0') && (
              <mesh position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.58, 0.08, 12, 32]} />
                <meshStandardMaterial
                  color={prop === 'halo_red' ? '#EF4444' : '#FDE047'}
                  emissive={prop === 'halo_red' ? '#DC2626' : '#FACC15'}
                  emissiveIntensity={0.85}
                  roughness={0.2}
                />
              </mesh>
            )}

            {/* White X Tape over Mouth at Night (for 'mouth_tape' prop) */}
            {prop === 'mouth_tape' && (
              <group position={[0, -0.18, 0.635]}>
                <mesh rotation={[0, 0, 0.35]}>
                  <boxGeometry args={[0.46, 0.11, 0.02]} />
                  <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
                </mesh>
                <mesh rotation={[0, 0, -0.35]}>
                  <boxGeometry args={[0.46, 0.11, 0.02]} />
                  <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
                </mesh>
              </group>
            )}

            {/* Wet towel on forehead + thermometer in mouth (Scene 4 Sick bed) */}
            {prop === 'thermometer_towel' && (
              <group position={[0, 0, 0]}>
                {/* Wet folded towel on forehead */}
                <mesh position={[0, 0.52, 0.35]} rotation={[-0.2, 0, 0]}>
                  <boxGeometry args={[1.15, 0.26, 0.55]} />
                  <meshStandardMaterial color="#f8fafc" roughness={0.7} />
                </mesh>
                {/* Thermometer in mouth */}
                <mesh position={[0.15, -0.22, 0.65]} rotation={[0.2, 0.45, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.75, 8]} />
                  <meshStandardMaterial color="#e0f2fe" metalness={0.2} roughness={0.1} />
                </mesh>
              </group>
            )}

            {/* Hand wiping nose with tissue (Scene 6 Runny nose) */}
            {prop === 'tissue_wipe' && (
              <group position={[0.0, -0.15, 0.72]}>
                <mesh scale={[1, 0.7, 0.8]}>
                  <dodecahedronGeometry args={[0.28, 0]} />
                  <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
                </mesh>
              </group>
            )}

            {/* Floating 3D Word Counter Hologram above Head */}
            {counterTexture && (
              <group
                position={[0, 1.38 + Math.sin(t * 4) * 0.04, 0]}
                rotation={[0, -rotationY - torsoRotY - neckRotY, 0]}
                scale={
                  prop === 'counter_2' || prop === 'counter_1'
                    ? [1.22, 1.22, 1.22]
                    : prop === 'counter_3' || prop === 'counter_0'
                    ? [1.12, 1.12, 1.12]
                    : [1.0, 1.0, 1.0]
                }
              >
                <mesh>
                  <planeGeometry args={[1.95, 0.84]} />
                  <meshBasicMaterial map={counterTexture} transparent side={THREE.DoubleSide} />
                </mesh>
              </group>
            )}
          </group>
        </group>

        {/* 3. RIGHT ARM (-1.5 X) with 3D Sleeve + Exposed Skin Hand */}
        <group position={[-1.5, 0.5, 0]} rotation={[rShoulderX, 0, rShoulderZ]}>
          {hasPowerGlow && (
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[1.22, 2.18, 1.22]} />
              <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
            </mesh>
          )}
          <ArmSleeve skin={skin} sleeves={sleeves} color={sleeveColor} texture={sleeveTexture} fullWrist={topStyle === 'beastHoodie'} />

          {/* Held Props in Right Hand */}
          {prop === 'bloxy_cola' && (
            <group position={[0, -1.55, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.72, 16]} />
                <meshStandardMaterial color="#92400E" roughness={0.25} metalness={0.3} />
              </mesh>
            </group>
          )}

          {prop === 'hammer' && (
            <group position={[0, -1.45, 0.55]} rotation={[Math.PI / 3, 0, 0]}>
              {/* Wooden handle */}
              <mesh castShadow>
                <cylinderGeometry args={[0.08, 0.10, 1.8, 12]} />
                <meshStandardMaterial color="#78350F" roughness={0.6} />
              </mesh>
              {/* Iron hammer head */}
              <RoundedBox position={[0, 0.85, 0]} args={[0.28, 0.28, 0.85]} radius={0.05} castShadow>
                <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
              </RoundedBox>
            </group>
          )}

          {prop === 'binoculars' && (
            <group position={[0.45, -1.35, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
              {[-0.22, 0.22].map((bx, i) => (
                <group key={i} position={[bx, 0, 0]}>
                  <mesh castShadow>
                    <cylinderGeometry args={[0.18, 0.14, 0.65, 16]} />
                    <meshStandardMaterial color="#0F172A" roughness={0.4} />
                  </mesh>
                  <mesh position={[0, 0.33, 0]}>
                    <cylinderGeometry args={[0.16, 0.16, 0.04, 16]} />
                    <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.4} />
                  </mesh>
                </group>
              ))}
            </group>
          )}

          {prop === 'pointer' && (
            <group position={[0, -1.45, 0.6]} rotation={[Math.PI / 3, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.05, 0.08, 2.6, 12]} />
                <meshStandardMaterial color="#FDE047" />
              </mesh>
            </group>
          )}

          {prop === 'sandwich' && (
            <group position={[0, -1.35, 0.48]} rotation={[0.2, 0, 0]}>
              <RoundedBox position={[0, 0.14, 0]} args={[0.72, 0.14, 0.62]} radius={0.04} castShadow>
                <meshStandardMaterial color="#F59E0B" roughness={0.75} />
              </RoundedBox>
              <mesh position={[0, 0.04, 0]} castShadow>
                <boxGeometry args={[0.76, 0.06, 0.64]} />
                <meshStandardMaterial color="#22C55E" roughness={0.6} />
              </mesh>
              <mesh position={[0, -0.03, 0]} castShadow>
                <boxGeometry args={[0.7, 0.08, 0.6]} />
                <meshStandardMaterial color="#B45309" roughness={0.8} />
              </mesh>
              <RoundedBox position={[0, -0.14, 0]} args={[0.72, 0.14, 0.62]} radius={0.04} castShadow>
                <meshStandardMaterial color="#F59E0B" roughness={0.75} />
              </RoundedBox>
            </group>
          )}

          {prop === 'phone' && (
            <group position={[0, -1.32, 0.45]} rotation={[-0.35, 0, 0]}>
              <RoundedBox args={[0.48, 0.88, 0.08]} radius={0.03} castShadow>
                <meshStandardMaterial color="#0F172A" roughness={0.3} metalness={0.5} />
              </RoundedBox>
              <mesh position={[0, 0, 0.045]}>
                <planeGeometry args={[0.40, 0.76]} />
                <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.8} />
              </mesh>
            </group>
          )}

          {prop === 'mic' && (
            <group position={[0, -1.35, 0.45]} rotation={[Math.PI / 3, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.07, 0.055, 0.85, 12]} />
                <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.6} />
              </mesh>
              <mesh position={[0, 0.5, 0]} castShadow>
                <sphereGeometry args={[0.17, 14, 12]} />
                <meshStandardMaterial color="#94A3B8" roughness={0.35} metalness={0.75} />
              </mesh>
            </group>
          )}

          {prop === 'trophy' && (
            <group position={[0, -1.2, 0.5]}>
              <mesh position={[0, -0.3, 0]} castShadow>
                <cylinderGeometry args={[0.25, 0.3, 0.25, 14]} />
                <meshStandardMaterial color="#78350F" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.15, 0]} castShadow>
                <cylinderGeometry args={[0.38, 0.14, 0.6, 16]} />
                <meshStandardMaterial color="#FACC15" metalness={0.85} roughness={0.2} />
              </mesh>
            </group>
          )}

          {prop === 'coffee_cup' && (
            <group position={[0, -1.35, 0.45]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.22, 0.18, 0.46, 16]} />
                <meshStandardMaterial color="#F8FAFC" roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.21, 0]}>
                <cylinderGeometry args={[0.19, 0.19, 0.04, 16]} />
                <meshStandardMaterial color="#451A03" roughness={0.2} />
              </mesh>
            </group>
          )}

          {(prop === 'spoon' || anim === 'eat_spoon') && (
            <group position={[0, -1.36, 0.45]} rotation={[Math.PI / 2.6, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.04, 0.03, 0.9, 10]} />
                <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.5, 0.03]} scale={[1.2, 1.4, 0.5]} castShadow>
                <sphereGeometry args={[0.13, 12, 10]} />
                <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
              </mesh>
            </group>
          )}

          {prop === 'plate_food' && (
            <group position={[0, -1.35, 0.55]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.48, 0.36, 0.08, 18]} />
                <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.09, 0]} castShadow>
                <sphereGeometry args={[0.24, 12, 10]} />
                <meshStandardMaterial color="#F59E0B" roughness={0.8} />
              </mesh>
              <mesh position={[0.14, 0.08, 0.08]} castShadow>
                <sphereGeometry args={[0.12, 10, 8]} />
                <meshStandardMaterial color="#22C55E" roughness={0.75} />
              </mesh>
            </group>
          )}

          {prop === 'cash_stack' && (
            <group position={[0, -1.35, 0.48]} rotation={[0.15, 0.2, 0]}>
              <RoundedBox args={[0.68, 0.22, 0.38]} radius={0.03} castShadow>
                <meshStandardMaterial color="#16A34A" roughness={0.7} />
              </RoundedBox>
              <mesh>
                <boxGeometry args={[0.18, 0.23, 0.39]} />
                <meshStandardMaterial color="#FEF08A" roughness={0.5} />
              </mesh>
            </group>
          )}

          {prop === 'pan' && (
            <group position={[0, -1.5, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.55, 0.5, 0.16, 20]} />
                <meshStandardMaterial color="#1F2937" metalness={0.6} roughness={0.3} />
              </mesh>
            </group>
          )}

          {/* Flame hands (Right Arm) */}
          {prop === 'flame_hands' && (
            <group position={[0, -1.3, 0]}>
              <mesh scale={[1, 1.4 + Math.sin(t * 12) * 0.25, 1]}>
                <dodecahedronGeometry args={[0.55, 1]} />
                <meshStandardMaterial color="#ff4500" emissive="#ff2200" emissiveIntensity={2.8} />
              </mesh>
              <pointLight color="#ff4500" intensity={3.5} distance={6} />
            </group>
          )}

          {/* Origin Core floating above Right Palm */}
          {prop === 'origin_core' && (
            <group position={[0, -1.55, 0.45]}>
              {/* Dark-purple energy core */}
              <mesh>
                <sphereGeometry args={[0.42, 16, 16]} />
                <meshBasicMaterial color="#2E1065" />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.24, 12, 12]} />
                <meshBasicMaterial color="#F0ABFC" />
              </mesh>
              {/* Glowing purple plasma ring */}
              <mesh rotation={[0.6, t * 3.0, t * 2.0]}>
                <torusGeometry args={[0.62, 0.055, 8, 24]} />
                <meshBasicMaterial color="#C084FC" />
              </mesh>
              <mesh rotation={[-0.7, -t * 2.5, t * 1.5]}>
                <torusGeometry args={[0.74, 0.035, 8, 24]} />
                <meshBasicMaterial color="#A855F7" />
              </mesh>
              {/* Tiny black cubes orbiting the Origin Core */}
              {[0, 1, 2, 3].map((oi) => {
                const a = t * 2.6 + (oi * Math.PI) / 2;
                return (
                  <mesh
                    key={`oc_${oi}`}
                    position={[Math.cos(a) * 0.85, Math.sin(a * 1.3) * 0.35, Math.sin(a) * 0.85]}
                    rotation={[t * 2 + oi, t * 1.5, oi]}
                  >
                    <boxGeometry args={[0.16, 0.16, 0.16]} />
                    <meshStandardMaterial color="#09090B" emissive="#9333EA" emissiveIntensity={0.8} />
                  </mesh>
                );
              })}
              <pointLight color="#C084FC" intensity={5.0} distance={10} />
            </group>
          )}

          {/* Lightning hands (Right Arm) */}
          {prop === 'lightning_hands' && (
            <group position={[0, -1.3, 0]}>
              <mesh rotation={[Math.PI / 3, 0, t * 15]}>
                <torusGeometry args={[0.52, 0.045, 8, 20]} />
                <meshStandardMaterial color="#ffffff" emissive="#38bdf8" emissiveIntensity={3.5} />
              </mesh>
              <mesh rotation={[-Math.PI / 3, t * 12, 0]}>
                <torusGeometry args={[0.48, 0.04, 8, 20]} />
                <meshStandardMaterial color="#e0f2fe" emissive="#38bdf8" emissiveIntensity={3.0} />
              </mesh>
              <pointLight color="#38bdf8" intensity={3.5} distance={7} />
            </group>
          )}
          {(prop === 'golden_arms_aura' || prop === 'golden_awakened_symbol') && (
            <group position={[0, -0.7, 0]}>
              <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, t * 6]}>
                <torusGeometry args={[0.46, 0.06, 8, 18]} />
                <meshBasicMaterial color="#FDE047" />
              </mesh>
              <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, -t * 8]}>
                <torusGeometry args={[0.44, 0.06, 8, 18]} />
                <meshBasicMaterial color="#FEF08A" />
              </mesh>
              <pointLight color="#FACC15" intensity={3.0} distance={6} />
            </group>
          )}

          {/* Villain Hand Dark-Purple & Black Energy Charge attached directly to Right Hand */}
          {prop === 'villain_hand_charge' && (
            <group position={[0, -1.45, 0.25]}>
              <mesh scale={[1 + Math.sin(t * 10) * 0.14, 1 + Math.sin(t * 10) * 0.14, 1 + Math.sin(t * 10) * 0.14]}>
                <sphereGeometry args={[0.62, 18, 18]} />
                <meshBasicMaterial color="#05020A" />
              </mesh>
              <mesh scale={[1.15 + Math.cos(t * 8) * 0.16, 1.15 + Math.cos(t * 8) * 0.16, 1.15 + Math.cos(t * 8) * 0.16]}>
                <sphereGeometry args={[0.88, 18, 18]} />
                <meshBasicMaterial color="#9333EA" transparent opacity={0.65} />
              </mesh>
              <mesh rotation={[t * 4, t * 3, 0]}>
                <torusGeometry args={[1.18, 0.08, 10, 28]} />
                <meshBasicMaterial color="#E879F9" />
              </mesh>
              <mesh rotation={[-t * 3.5, 0, t * 4]}>
                <torusGeometry args={[1.38, 0.06, 10, 28]} />
                <meshBasicMaterial color="#090514" />
              </mesh>
              <pointLight color="#A855F7" intensity={7.0} distance={16} />
            </group>
          )}
        </group>

        {/* 4. LEFT ARM (+1.5 X) with 3D Sleeve + Exposed Skin Hand */}
        <group position={[1.5, 0.5, 0]} rotation={[lShoulderX, 0, lShoulderZ]}>
          {hasPowerGlow && (
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[1.22, 2.18, 1.22]} />
              <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
            </mesh>
          )}
          <ArmSleeve skin={skin} sleeves={sleeves} color={sleeveColor} texture={sleeveTexture} fullWrist={topStyle === 'beastHoodie'} />
          {/* Flame hands (Left Arm) */}
          {prop === 'flame_hands' && (
            <group position={[0, -1.3, 0]}>
              <mesh scale={[1, 1.4 + Math.cos(t * 12) * 0.25, 1]}>
                <dodecahedronGeometry args={[0.55, 1]} />
                <meshStandardMaterial color="#ff4500" emissive="#ff2200" emissiveIntensity={2.8} />
              </mesh>
            </group>
          )}
          {/* Lightning hands (Left Arm) */}
          {prop === 'lightning_hands' && (
            <group position={[0, -1.3, 0]}>
              <mesh rotation={[Math.PI / 3, 0, -t * 15]}>
                <torusGeometry args={[0.52, 0.045, 8, 20]} />
                <meshStandardMaterial color="#ffffff" emissive="#38bdf8" emissiveIntensity={3.5} />
              </mesh>
              <mesh rotation={[-Math.PI / 3, -t * 12, 0]}>
                <torusGeometry args={[0.48, 0.04, 8, 20]} />
                <meshStandardMaterial color="#e0f2fe" emissive="#38bdf8" emissiveIntensity={3.0} />
              </mesh>
            </group>
          )}
          {(prop === 'golden_arms_aura' || prop === 'golden_awakened_symbol') && (
            <group position={[0, -0.7, 0]}>
              <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, -t * 6]}>
                <torusGeometry args={[0.46, 0.06, 8, 18]} />
                <meshBasicMaterial color="#FDE047" />
              </mesh>
              <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, t * 8]}>
                <torusGeometry args={[0.44, 0.06, 8, 18]} />
                <meshBasicMaterial color="#FEF08A" />
              </mesh>
            </group>
          )}
          {/* Red Lie Tokens on Left Arm (like ref_5_t10) */}
          {(prop === 'halo_gold' || prop === 'halo_red') &&
            [-0.45, -0.80, -1.15].map((ty, idx) => (
              <mesh key={idx} position={[0.52, ty, 0.12]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.13, 0.13, 0.06, 16]} />
                <meshStandardMaterial color="#DC2626" roughness={0.3} />
              </mesh>
            ))}
        </group>

        {/* Floating 3D Speech / Emoji Thought Bubble */}
        {bubbleTexture && (
          <sprite position={[0, 3.6 + Math.sin(t * 4) * 0.08, 0]} scale={[3.4, 1.5, 1]}>
            <spriteMaterial map={bubbleTexture} transparent depthWrite={false} />
          </sprite>
        )}

        {/* Floating Reaction Props: Love Hearts & Sweat Drop */}
        {prop === 'love_hearts' && (
          <group position={[0, 2.2, 0]}>
            {[-0.95, 0, 0.95].map((hx, hi) => (
              <mesh
                key={`heart_${hi}`}
                position={[hx, Math.sin(t * 5 + hi * 1.4) * 0.35 + hi * 0.25, 0.45]}
                rotation={[0, 0, Math.PI / 4]}
              >
                <boxGeometry args={[0.32, 0.32, 0.14]} />
                <meshStandardMaterial color="#FB7185" emissive="#F43F5E" emissiveIntensity={0.9} />
              </mesh>
            ))}
          </group>
        )}
        {prop === 'sweat_drop' && (
          <mesh position={[0.72, 1.95 - ((t * 0.6) % 0.35), 0.52]} scale={[0.7, 1.2, 0.7]}>
            <sphereGeometry args={[0.16, 12, 10]} />
            <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.6} roughness={0.15} />
          </mesh>
        )}
        {prop === 'sleep_zzz' && (
          <group position={[0.85, 2.3, 0.2]}>
            {[0, 1, 2].map((zi) => {
              const phase = (t * 0.9 + zi * 0.33) % 1;
              return (
                <mesh
                  key={`zzz_${zi}`}
                  position={[zi * 0.32, phase * 1.35, 0]}
                  scale={[0.2 + zi * 0.08, 0.2 + zi * 0.08, 0.1]}
                >
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={0.8} />
                </mesh>
              );
            })}
          </group>
        )}

        {/* 5. RIGHT LEG (-0.5 X) with Pants + Shoe + White Sole */}
        <group position={[-0.5, -1.0, 0]} rotation={[rHipX, 0, rHipZ]}>
          {hasPowerGlow && (
            <mesh position={[0, -0.98, 0]}>
              <boxGeometry args={[1.20, 2.16, 1.20]} />
              <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
            </mesh>
          )}
          <Leg {...legProps} />
        </group>

        {/* 6. LEFT LEG (+0.5 X) with Pants + Shoe + White Sole */}
        <group position={[0.5, -1.0, 0]} rotation={[lHipX, 0, lHipZ]}>
          {hasPowerGlow && (
            <mesh position={[0, -0.98, 0]}>
              <boxGeometry args={[1.20, 2.16, 1.20]} />
              <meshBasicMaterial color={activeGlowCol} transparent opacity={borderAlpha} side={THREE.BackSide} />
            </mesh>
          )}
          <Leg {...legProps} />
        </group>
      </group>
    </group>
  );
};
