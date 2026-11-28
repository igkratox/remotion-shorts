import * as THREE from 'three';
import { TopStyle } from './look';

/**
 * Procedural 2D clothing textures for the R6 torso, sleeves and legs.
 * Patterned textures always go on plain <boxGeometry> overlays (never on drei's
 * RoundedBox, whose bevel vertices stretch UVs).
 */

const SIZE = 256;

function canvas2d(w = SIZE, h = SIZE) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext('2d')! };
}

function toTexture(c: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function shade(hex: string, factor: number): string {
  const col = new THREE.Color(hex);
  if (factor < 1) col.multiplyScalar(factor);
  else col.lerp(new THREE.Color('#FFFFFF'), factor - 1);
  return `#${col.getHexString()}`;
}

const OUTLINE = '#09090B';

function drawPlaid(ctx: CanvasRenderingContext2D, secondary: string) {
  const step = 32;
  ctx.fillStyle = secondary;
  for (let i = 0; i < SIZE; i += step) {
    ctx.globalAlpha = 0.42;
    ctx.fillRect(i, 0, 10, SIZE);
    ctx.fillRect(0, i, SIZE, 10);
    ctx.globalAlpha = 0.75;
    ctx.fillRect(i + 14, 0, 3, SIZE);
    ctx.fillRect(0, i + 14, SIZE, 3);
  }
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#0F172A';
  for (let i = 0; i < SIZE; i += step) {
    ctx.fillRect(i + 20, 0, 4, SIZE);
    ctx.fillRect(0, i + 20, SIZE, 4);
  }
  ctx.globalAlpha = 1;
}

function drawKnit(ctx: CanvasRenderingContext2D, base: string) {
  ctx.strokeStyle = shade(base, 0.86);
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  for (let x = 6; x < SIZE; x += 12) {
    for (let y = 0; y < SIZE; y += 12) {
      ctx.beginPath();
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x, y + 8);
      ctx.lineTo(x + 4, y);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function drawHem(ctx: CanvasRenderingContext2D, base: string, h = 0.1) {
  ctx.fillStyle = shade(base, 0.82);
  ctx.fillRect(0, SIZE * (1 - h), SIZE, SIZE * h);
}

function drawButtons(ctx: CanvasRenderingContext2D, x: number, ys: number[], color: string, r = 6) {
  ctx.fillStyle = color;
  for (const y of ys) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTie(ctx: CanvasRenderingContext2D, color: string, top: number) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(SIZE * 0.45, top);
  ctx.lineTo(SIZE * 0.55, top);
  ctx.lineTo(SIZE * 0.53, top + 20);
  ctx.lineTo(SIZE * 0.57, top + 120);
  ctx.lineTo(SIZE * 0.5, top + 140);
  ctx.lineTo(SIZE * 0.43, top + 120);
  ctx.lineTo(SIZE * 0.47, top + 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = shade(color, 0.6);
  ctx.lineWidth = 2;
  ctx.stroke();
}

/** Blazer / suit front: open V showing a white shirt and a tie. */
function drawBlazer(ctx: CanvasRenderingContext2D, primary: string, tie: string, crest: boolean) {
  // shirt V
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.moveTo(SIZE * 0.28, 0);
  ctx.lineTo(SIZE * 0.72, 0);
  ctx.lineTo(SIZE * 0.5, SIZE * 0.62);
  ctx.closePath();
  ctx.fill();
  drawTie(ctx, tie, 6);
  // lapels
  ctx.fillStyle = shade(primary, 0.78);
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(SIZE * (0.5 + s * 0.22), 0);
    ctx.lineTo(SIZE * (0.5 + s * 0.32), 0);
    ctx.lineTo(SIZE * (0.5 + s * 0.2), SIZE * 0.3);
    ctx.lineTo(SIZE * 0.5, SIZE * 0.62);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = shade(primary, 0.55);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(SIZE * 0.5, SIZE * 0.62);
  ctx.lineTo(SIZE * 0.5, SIZE);
  ctx.stroke();
  drawButtons(ctx, SIZE * 0.55, [SIZE * 0.72, SIZE * 0.86], shade(primary, 0.45), 6);
  // pockets
  ctx.fillStyle = shade(primary, 0.7);
  ctx.fillRect(SIZE * 0.08, SIZE * 0.74, SIZE * 0.24, 6);
  ctx.fillRect(SIZE * 0.68, SIZE * 0.74, SIZE * 0.24, 6);
  if (crest) {
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(SIZE * 0.7, SIZE * 0.36);
    ctx.lineTo(SIZE * 0.86, SIZE * 0.36);
    ctx.lineTo(SIZE * 0.86, SIZE * 0.46);
    ctx.lineTo(SIZE * 0.78, SIZE * 0.54);
    ctx.lineTo(SIZE * 0.7, SIZE * 0.46);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#A16207';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

export type TorsoFace = 'front' | 'back' | 'side';

export function createTopTexture(
  style: TopStyle,
  primary: string,
  secondary: string,
  skin: string,
  face: TorsoFace
): THREE.CanvasTexture {
  const { c, ctx } = canvas2d();
  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const front = face === 'front';
  const back = face === 'back';

  switch (style) {
    case 'plaid':
      drawPlaid(ctx, secondary);
      if (front) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.fillRect(SIZE * 0.47, 0, SIZE * 0.06, SIZE);
        drawButtons(ctx, SIZE * 0.5, [40, 100, 160, 220], '#F8FAFC', 5);
      }
      break;

    case 'hoodie':
      if (front) {
        ctx.fillStyle = secondary;
        ctx.fillRect(SIZE * 0.33, 0, SIZE * 0.34, SIZE);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.33, 0);
        ctx.lineTo(SIZE * 0.33, SIZE);
        ctx.moveTo(SIZE * 0.67, 0);
        ctx.lineTo(SIZE * 0.67, SIZE);
        ctx.stroke();
        ctx.strokeRect(SIZE * 0.08, SIZE * 0.58, SIZE * 0.2, SIZE * 0.28);
        ctx.strokeRect(SIZE * 0.72, SIZE * 0.58, SIZE * 0.2, SIZE * 0.28);
      } else if (back) {
        // hood hanging on the back
        ctx.fillStyle = shade(primary, 0.8);
        ctx.beginPath();
        ctx.ellipse(SIZE * 0.5, 0, SIZE * 0.3, SIZE * 0.28, 0, 0, Math.PI);
        ctx.fill();
      }
      drawHem(ctx, primary, 0.08);
      break;

    case 'pullover':
      if (front) {
        // hood collar
        ctx.fillStyle = shade(primary, 0.78);
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.3, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.18);
        ctx.lineTo(SIZE * 0.7, 0);
        ctx.closePath();
        ctx.fill();
        // drawstrings
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.43, SIZE * 0.1);
        ctx.lineTo(SIZE * 0.42, SIZE * 0.36);
        ctx.moveTo(SIZE * 0.57, SIZE * 0.1);
        ctx.lineTo(SIZE * 0.58, SIZE * 0.36);
        ctx.stroke();
        // kangaroo pocket
        ctx.strokeStyle = shade(primary, 0.55);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.22, SIZE * 0.88);
        ctx.lineTo(SIZE * 0.3, SIZE * 0.6);
        ctx.lineTo(SIZE * 0.7, SIZE * 0.6);
        ctx.lineTo(SIZE * 0.78, SIZE * 0.88);
        ctx.stroke();
      } else if (back) {
        ctx.fillStyle = shade(primary, 0.8);
        ctx.beginPath();
        ctx.ellipse(SIZE * 0.5, 0, SIZE * 0.32, SIZE * 0.3, 0, 0, Math.PI);
        ctx.fill();
      }
      drawHem(ctx, primary, 0.1);
      break;

    case 'namiHoodie':
      if (front) {
        // Wide open off-shoulder V-neckline showing collarbone/skin (like Nami_ref.jpg)
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.18, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.24);
        ctx.lineTo(SIZE * 0.82, 0);
        ctx.closePath();
        ctx.fill();
        // Subtle collarbone lines on skin
        ctx.strokeStyle = shade(skin, 0.78);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.34, SIZE * 0.08);
        ctx.lineTo(SIZE * 0.46, SIZE * 0.15);
        ctx.moveTo(SIZE * 0.66, SIZE * 0.08);
        ctx.lineTo(SIZE * 0.54, SIZE * 0.15);
        ctx.stroke();
        // Folded navy hood lapels around V-neck
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.16, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.26);
        ctx.lineTo(SIZE * 0.84, 0);
        ctx.stroke();
        // Hanging navy drawstrings
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.41, SIZE * 0.21);
        ctx.lineTo(SIZE * 0.40, SIZE * 0.56);
        ctx.moveTo(SIZE * 0.59, SIZE * 0.21);
        ctx.lineTo(SIZE * 0.60, SIZE * 0.56);
        ctx.stroke();
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.41, SIZE * 0.21);
        ctx.lineTo(SIZE * 0.40, SIZE * 0.56);
        ctx.moveTo(SIZE * 0.59, SIZE * 0.21);
        ctx.lineTo(SIZE * 0.60, SIZE * 0.56);
        ctx.stroke();
        // Kangaroo pocket at bottom
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.22, SIZE * 0.90);
        ctx.lineTo(SIZE * 0.30, SIZE * 0.68);
        ctx.lineTo(SIZE * 0.70, SIZE * 0.68);
        ctx.lineTo(SIZE * 0.78, SIZE * 0.90);
        ctx.stroke();
      }
      drawHem(ctx, primary, 0.09);
      break;

    case 'creatorCoat':
      if (front) {
        // Coat lapels with glowing purple edge
        ctx.fillStyle = '#060609';
        ctx.fillRect(SIZE * 0.24, 0, SIZE * 0.52, SIZE);
        ctx.strokeStyle = secondary;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.24, 0);
        ctx.lineTo(SIZE * 0.24, SIZE);
        ctx.moveTo(SIZE * 0.76, 0);
        ctx.lineTo(SIZE * 0.76, SIZE);
        ctx.stroke();

        // Glowing purple cosmic crosshair chest symbol
        const cx = SIZE * 0.50;
        const cy = SIZE * 0.36;
        ctx.strokeStyle = '#C084FC';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, SIZE * 0.11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E879F9';
        // 4-point star spikes
        ctx.beginPath();
        ctx.moveTo(cx, cy - SIZE * 0.20);
        ctx.lineTo(cx + SIZE * 0.025, cy - SIZE * 0.03);
        ctx.lineTo(cx + SIZE * 0.18, cy);
        ctx.lineTo(cx + SIZE * 0.025, cy + SIZE * 0.03);
        ctx.lineTo(cx, cy + SIZE * 0.24);
        ctx.lineTo(cx - SIZE * 0.025, cy + SIZE * 0.03);
        ctx.lineTo(cx - SIZE * 0.18, cy);
        ctx.lineTo(cx - SIZE * 0.025, cy - SIZE * 0.03);
        ctx.closePath();
        ctx.fill();

        // Waist belt with metallic silver buckle
        ctx.fillStyle = '#18181B';
        ctx.fillRect(0, SIZE * 0.80, SIZE, SIZE * 0.11);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 7;
        ctx.strokeRect(SIZE * 0.42, SIZE * 0.79, SIZE * 0.16, SIZE * 0.13);
      }
      break;

    case 'doffyCoat':
      if (front) {
        // Open white shirt showing muscular tanned chest & abs in center
        ctx.fillStyle = skin;
        ctx.fillRect(SIZE * 0.27, 0, SIZE * 0.46, SIZE * 0.88);
        // Chest & 6-pack abs shading lines
        ctx.strokeStyle = shade(skin, 0.70);
        ctx.lineWidth = 5;
        ctx.beginPath();
        // Pectorals
        ctx.moveTo(SIZE * 0.28, SIZE * 0.28);
        ctx.lineTo(SIZE * 0.49, SIZE * 0.31);
        ctx.lineTo(SIZE * 0.72, SIZE * 0.28);
        // Center abs line
        ctx.moveTo(SIZE * 0.50, SIZE * 0.14);
        ctx.lineTo(SIZE * 0.50, SIZE * 0.84);
        // Horizontal ab lines
        ctx.moveTo(SIZE * 0.36, SIZE * 0.46);
        ctx.lineTo(SIZE * 0.64, SIZE * 0.46);
        ctx.moveTo(SIZE * 0.36, SIZE * 0.62);
        ctx.lineTo(SIZE * 0.64, SIZE * 0.62);
        ctx.moveTo(SIZE * 0.37, SIZE * 0.76);
        ctx.lineTo(SIZE * 0.63, SIZE * 0.76);
        ctx.stroke();
        // Open white shirt panels on left & right with black buttons
        ctx.fillStyle = primary;
        ctx.fillRect(0, 0, SIZE * 0.27, SIZE * 0.88);
        ctx.fillRect(SIZE * 0.73, 0, SIZE * 0.27, SIZE * 0.88);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.27, 0);
        ctx.lineTo(SIZE * 0.25, SIZE * 0.88);
        ctx.moveTo(SIZE * 0.73, 0);
        ctx.lineTo(SIZE * 0.75, SIZE * 0.88);
        ctx.stroke();
        drawButtons(ctx, SIZE * 0.20, [34, 68, 102, 136], '#18181B', 5);
        drawButtons(ctx, SIZE * 0.80, [34, 68, 102, 136], '#18181B', 5);
        // Orange & crimson Doflamingo waist belt at bottom
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(0, SIZE * 0.88, SIZE, SIZE * 0.12);
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, SIZE * 0.88, SIZE - 4, SIZE * 0.11);
      } else if (back) {
        ctx.fillStyle = secondary;
        ctx.fillRect(0, 0, SIZE, SIZE);
      }
      break;

    case 'beastHoodie': {
      const CYAN = '#00C8FF';
      const PINK = '#FF1493';
      const poly = (pts: [number, number][], col: string) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(pts[0][0] * SIZE, pts[0][1] * SIZE);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * SIZE, pts[i][1] * SIZE);
        ctx.closePath();
        ctx.fill();
      };
      if (front) {
        // Dark inner shirt center panel (0.34 .. 0.66)
        ctx.fillStyle = '#141418';
        ctx.fillRect(SIZE * 0.34, 0, SIZE * 0.32, SIZE * 0.91);
        // Neckline skin cutout + crew collar rib
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, -SIZE * 0.02, SIZE * 0.16, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#24242C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, -SIZE * 0.02, SIZE * 0.17, 0.08 * Math.PI, 0.92 * Math.PI);
        ctx.stroke();

        // Center inner-tee cyan & pink lightning bolts
        poly(
          [
            [0.64, 0.24],
            [0.46, 0.42],
            [0.53, 0.42],
            [0.34, 0.62],
            [0.34, 0.50],
            [0.44, 0.40],
            [0.38, 0.40],
          ],
          CYAN
        );
        poly(
          [
            [0.64, 0.41],
            [0.48, 0.55],
            [0.55, 0.55],
            [0.36, 0.72],
            [0.45, 0.58],
            [0.40, 0.58],
          ],
          PINK
        );
        poly(
          [
            [0.65, 0.66],
            [0.47, 0.84],
            [0.55, 0.84],
            [0.35, 0.96],
            [0.35, 0.88],
            [0.46, 0.79],
            [0.41, 0.79],
          ],
          PINK
        );

        // Left jacket panel (0 .. 0.34): upper cyan bolt + lower pink bolt
        poly(
          [
            [0.24, 0.12],
            [0.10, 0.34],
            [0.18, 0.34],
            [0.03, 0.52],
            [0.14, 0.30],
            [0.08, 0.30],
          ],
          CYAN
        );
        poly(
          [
            [0.33, 0.45],
            [0.15, 0.66],
            [0.23, 0.66],
            [0.02, 0.86],
            [0.14, 0.62],
            [0.08, 0.62],
          ],
          PINK
        );

        // Right jacket panel (0.66 .. 1.0): upper pink bolt + lower cyan bolt
        poly(
          [
            [0.96, 0.20],
            [0.78, 0.35],
            [0.85, 0.35],
            [0.67, 0.47],
            [0.79, 0.31],
            [0.73, 0.31],
          ],
          PINK
        );
        poly(
          [
            [0.98, 0.38],
            [0.77, 0.61],
            [0.85, 0.61],
            [0.67, 0.79],
            [0.67, 0.70],
            [0.78, 0.56],
            [0.72, 0.56],
          ],
          CYAN
        );

        // Open zipper plackets & dark drawstring cords
        ctx.fillStyle = '#0B0B0E';
        ctx.fillRect(SIZE * 0.325, 0, SIZE * 0.03, SIZE * 0.91);
        ctx.fillRect(SIZE * 0.645, 0, SIZE * 0.03, SIZE * 0.91);
        ctx.strokeStyle = '#27272F';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.34, 0);
        ctx.lineTo(SIZE * 0.34, SIZE * 0.91);
        ctx.moveTo(SIZE * 0.66, 0);
        ctx.lineTo(SIZE * 0.66, SIZE * 0.91);
        // Angled pocket welt seams
        ctx.moveTo(SIZE * 0.10, SIZE * 0.58);
        ctx.lineTo(SIZE * 0.24, SIZE * 0.78);
        ctx.moveTo(SIZE * 0.90, SIZE * 0.58);
        ctx.lineTo(SIZE * 0.76, SIZE * 0.78);
        ctx.stroke();

        // Dark drawstrings
        ctx.strokeStyle = '#09090B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.27, SIZE * 0.08);
        ctx.lineTo(SIZE * 0.27, SIZE * 0.44);
        ctx.moveTo(SIZE * 0.73, SIZE * 0.08);
        ctx.lineTo(SIZE * 0.73, SIZE * 0.44);
        ctx.stroke();
      } else if (back) {
        // Upper-left cyan lightning bolt
        poly(
          [
            [0.38, 0.14],
            [0.16, 0.32],
            [0.24, 0.32],
            [0.02, 0.46],
            [0.15, 0.27],
            [0.09, 0.27],
          ],
          CYAN
        );
        // Large center-left cyan lightning bolt
        poly(
          [
            [0.58, 0.22],
            [0.28, 0.52],
            [0.43, 0.52],
            [0.08, 0.89],
            [0.29, 0.57],
            [0.17, 0.57],
          ],
          CYAN
        );
        // Upper-right pink lightning bolt
        poly(
          [
            [0.94, 0.08],
            [0.64, 0.32],
            [0.74, 0.32],
            [0.48, 0.49],
            [0.65, 0.27],
            [0.57, 0.27],
          ],
          PINK
        );
        // Lower-right to bottom-center pink lightning bolt
        poly(
          [
            [0.98, 0.46],
            [0.56, 0.76],
            [0.68, 0.76],
            [0.28, 0.96],
            [0.48, 0.79],
            [0.39, 0.79],
          ],
          PINK
        );
      } else {
        // Side torso lightning slashes
        poly(
          [
            [0.85, 0.18],
            [0.30, 0.54],
            [0.52, 0.54],
            [0.10, 0.84],
            [0.36, 0.48],
            [0.22, 0.48],
          ],
          CYAN
        );
        poly(
          [
            [0.92, 0.44],
            [0.46, 0.72],
            [0.62, 0.72],
            [0.24, 0.92],
            [0.48, 0.68],
            [0.36, 0.68],
          ],
          PINK
        );
      }
      // Ribbed black bottom waistband hem with subtle seam line
      ctx.fillStyle = '#0E0E12';
      ctx.fillRect(0, SIZE * 0.91, SIZE, SIZE * 0.09);
      ctx.strokeStyle = '#070709';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, SIZE * 0.91);
      ctx.lineTo(SIZE, SIZE * 0.91);
      ctx.stroke();
      break;
    }

    case 'tshirt':
      if (front || back) {
        ctx.strokeStyle = shade(primary, 0.7);
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, 0, SIZE * (front ? 0.17 : 0.14), 0, Math.PI);
        ctx.stroke();
      }
      if (front && secondary !== primary) {
        // simple chest logo circle
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, SIZE * 0.48, SIZE * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
      drawHem(ctx, primary, 0.05);
      break;

    case 'tank':
      if (front || back) {
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.ellipse(SIZE * 0.5, 0, SIZE * 0.24, SIZE * (front ? 0.28 : 0.18), 0, 0, Math.PI);
        ctx.fill();
        ctx.fillRect(0, 0, SIZE * 0.14, SIZE * 0.24);
        ctx.fillRect(SIZE * 0.86, 0, SIZE * 0.14, SIZE * 0.24);
      } else {
        ctx.fillStyle = skin;
        ctx.fillRect(0, 0, SIZE, SIZE * 0.24);
      }
      drawHem(ctx, primary, 0.05);
      break;

    case 'polo':
      if (front) {
        ctx.fillStyle = secondary;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(SIZE * 0.5, 0);
          ctx.lineTo(SIZE * (0.5 + s * 0.22), 0);
          ctx.lineTo(SIZE * (0.5 + s * 0.18), SIZE * 0.16);
          ctx.lineTo(SIZE * (0.5 + s * 0.02), SIZE * 0.1);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = shade(primary, 0.82);
        ctx.fillRect(SIZE * 0.46, SIZE * 0.08, SIZE * 0.08, SIZE * 0.3);
        drawButtons(ctx, SIZE * 0.5, [SIZE * 0.17, SIZE * 0.3], '#F8FAFC', 5);
      } else if (back) {
        ctx.fillStyle = secondary;
        ctx.fillRect(SIZE * 0.28, 0, SIZE * 0.44, SIZE * 0.06);
      }
      drawHem(ctx, primary, 0.05);
      break;

    case 'blouse':
      if (front) {
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, 0, SIZE * 0.22, 0, Math.PI);
        ctx.fill();
        drawButtons(ctx, SIZE * 0.5, [SIZE * 0.34, SIZE * 0.5, SIZE * 0.66], shade(secondary, 0.85), 5);
      }
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(0, SIZE * 0.86, SIZE, SIZE * 0.14);
      break;

    case 'sweater':
      drawKnit(ctx, primary);
      ctx.fillStyle = secondary;
      ctx.fillRect(0, SIZE * 0.34, SIZE, SIZE * 0.1);
      ctx.fillRect(0, SIZE * 0.5, SIZE, SIZE * 0.04);
      if (front || back) {
        ctx.strokeStyle = shade(primary, 0.72);
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, 0, SIZE * 0.16, 0, Math.PI);
        ctx.stroke();
      }
      drawHem(ctx, primary, 0.12);
      break;

    case 'vest':
      // base = shirt (secondary); vest (primary) drawn over it
      ctx.fillStyle = secondary;
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = primary;
      if (front) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(SIZE * 0.3, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.45);
        ctx.lineTo(SIZE * 0.7, 0);
        ctx.lineTo(SIZE, 0);
        ctx.lineTo(SIZE, SIZE);
        ctx.lineTo(0, SIZE);
        ctx.closePath();
        ctx.fill();
        drawKnit(ctx, primary);
        // re-draw the shirt V so knit marks don't cover it
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.3, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.45);
        ctx.lineTo(SIZE * 0.7, 0);
        ctx.closePath();
        ctx.fill();
        // shirt collar tips
        ctx.fillStyle = shade(secondary, 0.9);
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(SIZE * 0.5, SIZE * 0.02);
          ctx.lineTo(SIZE * (0.5 + s * 0.2), 0);
          ctx.lineTo(SIZE * (0.5 + s * 0.12), SIZE * 0.14);
          ctx.closePath();
          ctx.fill();
        }
        ctx.strokeStyle = shade(primary, 0.7);
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.3, 0);
        ctx.lineTo(SIZE * 0.5, SIZE * 0.45);
        ctx.lineTo(SIZE * 0.7, 0);
        ctx.stroke();
      } else if (back) {
        ctx.fillRect(0, SIZE * 0.06, SIZE, SIZE);
        drawKnit(ctx, primary);
      } else {
        // side: shirt under the armhole, vest below
        ctx.fillRect(0, SIZE * 0.3, SIZE, SIZE);
      }
      drawHem(ctx, primary, 0.1);
      break;

    case 'jacket':
      if (front) {
        ctx.fillStyle = secondary;
        ctx.fillRect(SIZE * 0.44, 0, SIZE * 0.12, SIZE);
        ctx.strokeStyle = '#D4D4D8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.5, 0);
        ctx.lineTo(SIZE * 0.5, SIZE);
        ctx.stroke();
        // collar
        ctx.fillStyle = shade(primary, 0.75);
        ctx.fillRect(SIZE * 0.26, 0, SIZE * 0.48, SIZE * 0.07);
        // chest stripes
        ctx.fillStyle = secondary;
        ctx.fillRect(SIZE * 0.08, SIZE * 0.24, SIZE * 0.26, 10);
        ctx.fillRect(SIZE * 0.66, SIZE * 0.24, SIZE * 0.26, 10);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 4;
        ctx.strokeRect(SIZE * 0.1, SIZE * 0.62, SIZE * 0.22, 4);
        ctx.strokeRect(SIZE * 0.68, SIZE * 0.62, SIZE * 0.22, 4);
      } else if (back) {
        ctx.fillStyle = secondary;
        ctx.fillRect(0, SIZE * 0.2, SIZE, 12);
      } else {
        ctx.fillStyle = secondary;
        ctx.fillRect(SIZE * 0.4, 0, SIZE * 0.2, SIZE);
      }
      ctx.fillStyle = secondary;
      ctx.fillRect(0, SIZE * 0.9, SIZE, SIZE * 0.1);
      break;

    case 'uniform':
    case 'suit':
      if (front) drawBlazer(ctx, primary, secondary, style === 'uniform');
      else if (back) {
        ctx.strokeStyle = shade(primary, 0.7);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(SIZE * 0.5, SIZE * 0.55);
        ctx.lineTo(SIZE * 0.5, SIZE);
        ctx.stroke();
        ctx.fillStyle = shade(primary, 0.78);
        ctx.fillRect(SIZE * 0.3, 0, SIZE * 0.4, SIZE * 0.06);
      }
      break;

    case 'dress':
      if (front) {
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(SIZE * 0.5, 0, SIZE * 0.2, 0, Math.PI);
        ctx.fill();
      }
      // waist sash
      ctx.fillStyle = secondary;
      ctx.fillRect(0, SIZE * 0.78, SIZE, SIZE * 0.1);
      if (front) {
        ctx.beginPath();
        ctx.ellipse(SIZE * 0.42, SIZE * 0.83, 18, 12, -0.4, 0, Math.PI * 2);
        ctx.ellipse(SIZE * 0.58, SIZE * 0.83, 18, 12, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
  }

  return toTexture(c);
}

/** Sleeve color per top style (vest sleeves are the shirt underneath). */
export function sleeveColorFor(style: TopStyle, primary: string, secondary: string): string {
  return style === 'vest' ? secondary : primary;
}

export function createSleeveTexture(style: TopStyle, primary: string, secondary: string): THREE.CanvasTexture {
  const { c, ctx } = canvas2d();
  const base = sleeveColorFor(style, primary, secondary);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, SIZE, SIZE);

  switch (style) {
    case 'plaid':
      drawPlaid(ctx, secondary);
      break;
    case 'hoodie':
      ctx.fillStyle = OUTLINE;
      ctx.fillRect(0, SIZE * 0.8, SIZE, 8);
      ctx.fillRect(0, SIZE * 0.92, SIZE, 8);
      break;
    case 'jacket':
      ctx.fillStyle = secondary;
      ctx.fillRect(SIZE * 0.38, 0, SIZE * 0.08, SIZE);
      ctx.fillRect(SIZE * 0.54, 0, SIZE * 0.08, SIZE);
      ctx.fillRect(0, SIZE * 0.88, SIZE, SIZE * 0.12);
      break;
    case 'sweater':
      drawKnit(ctx, base);
      ctx.fillStyle = secondary;
      ctx.fillRect(0, SIZE * 0.4, SIZE, SIZE * 0.1);
      drawHem(ctx, base, 0.14);
      break;
    case 'uniform':
    case 'suit':
      // white shirt cuff peeking out
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, SIZE * 0.9, SIZE, SIZE * 0.1);
      drawButtons(ctx, SIZE * 0.5, [SIZE * 0.82], shade(base, 0.45), 6);
      break;
    case 'pullover':
    case 'namiHoodie':
      drawHem(ctx, base, 0.14);
      break;
    case 'creatorCoat':
      ctx.fillStyle = secondary;
      ctx.fillRect(0, SIZE * 0.85, SIZE, SIZE * 0.05);
      ctx.fillStyle = '#060609';
      ctx.fillRect(0, SIZE * 0.90, SIZE, SIZE * 0.10);
      break;
    case 'doffyCoat':
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, SIZE * 0.86, SIZE, SIZE * 0.14);
      break;
    case 'beastHoodie': {
      const CYAN = '#00C8FF';
      const PINK = '#FF1493';
      const poly = (pts: [number, number][], col: string) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(pts[0][0] * SIZE, pts[0][1] * SIZE);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * SIZE, pts[i][1] * SIZE);
        ctx.closePath();
        ctx.fill();
      };
      // Bold cyan & hot-pink diagonal lightning bolts slashing across sleeve
      poly(
        [
          [0.92, 0.12],
          [0.34, 0.52],
          [0.58, 0.52],
          [0.06, 0.86],
          [0.38, 0.46],
          [0.18, 0.46],
        ],
        CYAN
      );
      poly(
        [
          [0.96, 0.36],
          [0.48, 0.68],
          [0.68, 0.68],
          [0.22, 0.89],
          [0.50, 0.62],
          [0.34, 0.62],
        ],
        PINK
      );
      poly(
        [
          [0.54, 0.16],
          [0.08, 0.44],
          [0.24, 0.44],
          [0.02, 0.60],
          [0.16, 0.38],
          [0.06, 0.38],
        ],
        PINK
      );
      // Dark ribbed wrist cuff at bottom
      ctx.fillStyle = '#0E0E12';
      ctx.fillRect(0, SIZE * 0.89, SIZE, SIZE * 0.11);
      ctx.strokeStyle = '#070709';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, SIZE * 0.89);
      ctx.lineTo(SIZE, SIZE * 0.89);
      ctx.stroke();
      break;
    }
    default:
      drawHem(ctx, base, 0.08);
  }
  return toTexture(c);
}

/** Denim texture for jeans (applied to leg overlay boxes). */
export function createJeansTexture(color: string): THREE.CanvasTexture {
  const { c, ctx } = canvas2d();
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, SIZE, SIZE);
  if (color.toUpperCase() === '#18181C') {
    // Mr Beast't matte black cargo pants with pocket flaps & tactical seam lines
    ctx.strokeStyle = '#0D0D10';
    ctx.lineWidth = 4;
    // Upper pocket slant + cargo pocket box
    ctx.strokeRect(SIZE * 0.10, SIZE * 0.20, SIZE * 0.80, SIZE * 0.32);
    ctx.fillStyle = '#141418';
    ctx.fillRect(SIZE * 0.10, SIZE * 0.20, SIZE * 0.80, SIZE * 0.09);
    ctx.strokeRect(SIZE * 0.10, SIZE * 0.20, SIZE * 0.80, SIZE * 0.09);
    // Lower knee seam panel
    ctx.strokeRect(SIZE * 0.12, SIZE * 0.58, SIZE * 0.76, SIZE * 0.24);
    // Subtle dark cuff hem
    ctx.fillStyle = '#101014';
    ctx.fillRect(0, SIZE * 0.90, SIZE, SIZE * 0.10);
    return toTexture(c);
  }
  if (color.toUpperCase() === '#BE185D') {
    // Doflamingo's light-pink wavy flame stripes on magenta pants
    ctx.fillStyle = '#F472B6';
    for (let y = 18; y < SIZE - 24; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(SIZE * 0.5, y - 14, SIZE * 0.85, y + 6);
      ctx.lineTo(SIZE * 0.85, y + 18);
      ctx.quadraticCurveTo(SIZE * 0.5, y, 0, y + 14);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#F9A8D4';
    ctx.fillRect(0, SIZE * 0.9, SIZE, SIZE * 0.1);
    return toTexture(c);
  }
  let seed = 4242;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  // diagonal twill
  ctx.strokeStyle = shade(color, 1.12);
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1.5;
  for (let i = -SIZE; i < SIZE * 2; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - SIZE * 0.4, SIZE);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 400; i++) ctx.fillRect(rand() * SIZE, rand() * SIZE, 2, 1);
  ctx.globalAlpha = 1;
  // stitched side seam + rolled cuff
  ctx.strokeStyle = '#D9A441';
  ctx.setLineDash([6, 5]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(SIZE * 0.88, 0);
  ctx.lineTo(SIZE * 0.88, SIZE);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = shade(color, 1.18);
  ctx.fillRect(0, SIZE * 0.9, SIZE, SIZE * 0.1);
  return toTexture(c);
}
