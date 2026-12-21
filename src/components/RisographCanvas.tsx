"use client";

import React, { useEffect, useRef } from "react";

export interface RisoBlob {
  x: number; // 0..1
  y: number; // 0..1
  radius: number; // relative to min(w,h)
  color: [number, number, number];
}

interface RisographCanvasProps {
  baseColor: [number, number, number];
  blobs: RisoBlob[];
  seed?: number;
  className?: string;
}

// Fast deterministic PRNG (Mulberry32) so textures stay identical across reloads
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, lo = 0, hi = 255) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Procedural HTML5 Canvas stippled risograph / sprayed-ink cotton-paper texture.
 * Zero external image files. Renders once on mount with organic warped color fields,
 * stochastic ink-bleed stippling, and tactile matte paper pores.
 */
const RISO_CACHE = new Map<string, ImageData>();

export function RisographCanvas({
  baseColor,
  blobs,
  seed = 42,
  className = "",
}: RisographCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 320x460 internal grid gives authentic, slightly chunky risograph ink pores
    const W = 320;
    const H = 460;
    canvas.width = W;
    canvas.height = H;

    const cacheKey = `${seed}-${baseColor.join(",")}-${blobs.map((b) => b.color.join(",")).join("|")}`;
    const cached = RISO_CACHE.get(cacheKey);
    if (cached) {
      ctx.putImageData(cached, 0, 0);
      return;
    }

    const img = ctx.createImageData(W, H);
    const data = img.data;
    const rand = mulberry32(seed);
    const minDim = Math.min(W, H);

    // Precompute blob coordinates in pixel space
    const pxBlobs = blobs.map((b) => ({
      bx: b.x * W,
      by: b.y * H,
      r: b.radius * minDim,
      c: b.color,
    }));

    // Subtle organic wave phase offsets for natural curved boundaries
    const p1 = rand() * Math.PI * 2;
    const p2 = rand() * Math.PI * 2;
    const p3 = rand() * Math.PI * 2;

    for (let y = 0; y < H; y++) {
      const ny = y / H;
      for (let x = 0; x < W; x++) {
        const nx = x / W;

        // Low-frequency organic warp so color transitions feel hand-sprayed
        const warpX =
          (Math.sin(ny * 4.4 + p1) * 0.055 + Math.cos((nx + ny) * 6.2 + p2) * 0.025) * W;
        const warpY =
          (Math.cos(nx * 4.1 + p2) * 0.05 + Math.sin((nx - ny) * 5.8 + p3) * 0.025) * H;

        // Stochastic dither jitter creates authentic stippled color-bleed edges
        const ditherX = (rand() - 0.5) * 46;
        const ditherY = (rand() - 0.5) * 46;

        const sx = x + warpX + ditherX;
        const sy = y + warpY + ditherY;

        let wr = baseColor[0];
        let wg = baseColor[1];
        let wb = baseColor[2];
        let totalW = 0.22;

        for (let i = 0; i < pxBlobs.length; i++) {
          const b = pxBlobs[i];
          const dx = sx - b.bx;
          const dy = sy - b.by;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const t = Math.max(0, 1 - dist / b.r);
          // Smooth falloff squared for rich overlapping pigment pools
          const w = t * t * (3 - 2 * t) * 1.35;
          if (w > 0) {
            wr += b.c[0] * w;
            wg += b.c[1] * w;
            wb += b.c[2] * w;
            totalW += w;
          }
        }

        let r = wr / totalW;
        let g = wg / totalW;
        let b = wb / totalW;

        // Tactile matte cotton-paper pore noise (light highlight flecks + dark ink pits)
        const n = rand();
        let grain = 0;
        if (n < 0.16) {
          grain = -((0.16 - n) / 0.16) * 42; // deep ink speckle
        } else if (n > 0.82) {
          grain = ((n - 0.82) / 0.18) * 38; // bright cotton paper fiber fleck
        } else {
          grain = (rand() - 0.5) * 20;
        }

        // Extra subtle horizontal paper tooth
        const tooth = (Math.sin(y * 1.9 + x * 0.18) * 0.5 + 0.5 - 0.5) * 6;

        // Gentle contrast S-curve for deeper shadows & richer ink pop
        const boost = (v: number) => clamp((v - 128) * 1.18 + 124);

        const idx = (y * W + x) * 4;
        data[idx] = boost(r + grain + tooth);
        data[idx + 1] = boost(g + grain + tooth);
        data[idx + 2] = boost(b + grain + tooth);
        data[idx + 3] = 255;
      }
    }

    RISO_CACHE.set(cacheKey, img);
    ctx.putImageData(img, 0, 0);
  }, [baseColor, blobs, seed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
