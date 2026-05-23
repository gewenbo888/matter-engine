"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------
   CosmicField — hero background canvas.
   (a) ~80-140 slowly drifting glowing particles (ion / cyan / plasma)
   (b) a faint perspective "spacetime grid" that breathes/warps over time
   (c) faint connecting field-lines between nearby particles
   (d) very subtle parallax response to the mouse
   Soft additive glow, dark void, elegant not busy.
------------------------------------------------------------------ */

type RGB = [number, number, number];
const PALETTE: RGB[] = [
  [59, 135, 255], // ion
  [34, 211, 238], // cyan
  [155, 92, 255], // plasma
];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: RGB;
  // phase for gentle brightness pulsing
  phase: number;
  pulse: number;
};

export default function CosmicField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];

    // mouse parallax target + smoothed value
    const mouse = { tx: 0, ty: 0, x: 0, y: 0 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // density scales with area, clamped to 80..140
      const count = Math.max(80, Math.min(140, Math.round((w * h) / 12000)));
      particles = new Array(count).fill(0).map(() => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.07, 0.07),
        vy: rand(-0.07, 0.07),
        r: rand(0.6, 2.2),
        c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        phase: rand(0, Math.PI * 2),
        pulse: rand(0.4, 1.1),
      }));
    }

    build();

    const onResize = () => build();
    const onMove = (e: MouseEvent) => {
      // normalized -0.5..0.5 around centre
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;

      // smooth parallax
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const px = mouse.x * 16; // px offset of grid/particles
      const py = mouse.y * 12;

      ctx.clearRect(0, 0, w, h);

      /* ---------- (b) breathing spacetime grid ---------- */
      drawGrid(ctx, w, h, t, px, py);

      /* ---------- update particles ---------- */
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        // wrap with margin
        const m = 40;
        if (p.x < -m) p.x = w + m;
        if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m;
        if (p.y > h + m) p.y = -m;
      }

      /* ---------- (c) field-lines between near particles ---------- */
      const linkDist = Math.min(150, Math.max(110, w * 0.11));
      const linkSq = linkDist * linkDist;
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + px * 0.4;
        const ay = a.y + py * 0.4;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + px * 0.4;
          const by = b.y + py * 0.4;
          const dx = ax - bx;
          const dy = ay - by;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkSq) {
            const closeness = 1 - d2 / linkSq;
            const o = closeness * 0.16;
            const c = a.c;
            ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${o})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      /* ---------- (a) glowing particles (additive) ---------- */
      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        const x = p.x + px * 0.4;
        const y = p.y + py * 0.4;
        const tw = 0.55 + 0.45 * Math.sin(t * p.pulse + p.phase); // twinkle
        const c = p.c;

        // soft halo
        const glowR = p.r * 7;
        const g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.28 * tw})`);
        g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fill();

        // bright core
        ctx.fillStyle = `rgba(${Math.min(255, c[0] + 60)},${Math.min(
          255,
          c[1] + 60
        )},${Math.min(255, c[2] + 60)},${0.85 * tw})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

/* ------------------------------------------------------------------
   Perspective "spacetime grid": horizontal lines that curve toward a
   vanishing region near the upper portion, plus faint vertical rays.
   Subtly warps/breathes over time.
------------------------------------------------------------------ */
function drawGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  px: number,
  py: number
) {
  const horizon = h * 0.34 + py * 0.6; // vanishing band
  const vx = w * 0.5 + px * 1.2; // vanishing x
  const rows = 14;

  ctx.lineWidth = 1;

  // ---- horizontal "ground" lines receding to the horizon ----
  for (let i = 0; i <= rows; i++) {
    // ease the spacing so lines bunch toward the horizon
    const f = i / rows;
    const ease = f * f; // quadratic -> denser near horizon
    const baseY = horizon + ease * (h - horizon);
    // breathing warp
    const breathe = Math.sin(t * 0.4 + i * 0.5) * 3 * (1 - f);
    const y = baseY + breathe;
    const o = 0.05 + 0.05 * (1 - f); // fade with distance
    ctx.strokeStyle = `rgba(90,162,255,${o})`;
    ctx.beginPath();
    // gentle curve: sample across width, bowing toward the horizon centre
    const seg = 24;
    for (let s = 0; s <= seg; s++) {
      const sx = (s / seg) * w;
      // pull samples toward vx as they approach the horizon (perspective bow)
      const bow = (1 - f) * (vx - sx) * 0.06;
      const wob = Math.sin(t * 0.3 + sx * 0.004 + i) * (1 - f) * 2;
      const yy = y + bow * 0.0 + wob; // keep bow subtle; mostly via vertical rays
      if (s === 0) ctx.moveTo(sx, yy);
      else ctx.lineTo(sx, yy);
    }
    ctx.stroke();
  }

  // ---- vertical rays converging on the vanishing point ----
  const cols = 16;
  for (let i = 0; i <= cols; i++) {
    const f = i / cols;
    const bottomX = f * w * 1.4 - w * 0.2; // spread wider than canvas at bottom
    const o = 0.05;
    ctx.strokeStyle = `rgba(90,162,255,${o})`;
    ctx.beginPath();
    ctx.moveTo(bottomX, h);
    // converge toward a point just above the horizon
    const topX = vx + (bottomX - vx) * 0.04;
    ctx.lineTo(topX, horizon + Math.sin(t * 0.5 + i) * 2);
    ctx.stroke();
  }

  // faint glow along the horizon line itself
  const grad = ctx.createLinearGradient(0, horizon - 30, 0, horizon + 30);
  grad.addColorStop(0, "rgba(34,211,238,0)");
  grad.addColorStop(0.5, "rgba(34,211,238,0.06)");
  grad.addColorStop(1, "rgba(34,211,238,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, horizon - 30, w, 60);
}
