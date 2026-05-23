"use client";

import { useEffect, useRef } from "react";
import { E_PROCESSES } from "./content";
import { T, useLang } from "./lang";

/* ------------------------------------------------------------------
   Section 5 — Energy ↔ Matter.
   (1) A large E = mc² display with a one-line gloss.
   (2) A LOG-scale bar chart of mass→energy conversion efficiency.
       The data spans ~9 orders of magnitude (chemical 1e-7 → annihilation 100),
       so bar width maps log10(converted) into 0..1; the tiny chemical value
       is clamped to a visible minimum.
   (3) A small canvas looping matter–antimatter ANNIHILATION:
       a cyan (matter) dot and a magenta (antimatter) dot drift together,
       collide in a bright flash, and emit γ photon rays radiating outward,
       then reset and repeat.
------------------------------------------------------------------ */

/* ---- log mapping for bar widths ------------------------------------ */
// Map converted% onto a log scale. We work in log10 space across the full
// data range and clamp the tiny chemical value so it stays visible.
const LOG_MIN = -7; // log10(0.0000001) — chemical
const LOG_MAX = 2; //  log10(100)        — annihilation
const FLOOR = 0.05; // minimum visible fraction for the smallest bar

function barFraction(converted: number) {
  const l = Math.log10(converted);
  const f = (l - LOG_MIN) / (LOG_MAX - LOG_MIN); // 0..1
  return FLOOR + (1 - FLOOR) * Math.max(0, Math.min(1, f));
}

// Show "0.0000001%" and "100%" readably without trailing scientific noise.
function fmtPct(v: number) {
  if (v >= 1) return `${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}%`;
  if (v >= 0.001) return `${v}%`;
  // very small — render the full decimal, trimming trailing zeros
  const s = v.toFixed(7).replace(/0+$/, "").replace(/\.$/, "");
  return `${s}%`;
}

/* ============================ ANNIHILATION CANVAS ==================== */
type Photon = { ang: number; r: number; speed: number; len: number };

function AnnihilationCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    function build() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    build();

    const onResize = () => build();
    window.addEventListener("resize", onResize);

    // Loop phases: approach -> flash -> photons -> rest -> reset
    const APPROACH = 2.2;
    const FLASH = 0.45;
    const PHOTONS = 1.9;
    const REST = 0.5;
    const CYCLE = APPROACH + FLASH + PHOTONS + REST;

    let photons: Photon[] = [];
    let lastCycle = -1;

    const seedPhotons = () => {
      const n = 9;
      photons = new Array(n).fill(0).map((_, i) => ({
        ang: (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.2,
        r: 0,
        speed: 90 + Math.random() * 60,
        len: 14 + Math.random() * 16,
      }));
    };

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const tc = elapsed % CYCLE;
      const cycleIndex = Math.floor(elapsed / CYCLE);
      if (cycleIndex !== lastCycle) {
        // new cycle began; photons seeded when we cross into FLASH below
        lastCycle = cycleIndex;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const gap = Math.min(w, h) * 0.32; // start separation

      // ---- faint backdrop rule line through the collision axis ----
      ctx.strokeStyle = "rgba(90,162,255,0.10)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      ctx.globalCompositeOperation = "lighter";

      if (tc < APPROACH) {
        // ---- approach: two dots drift toward centre ----
        const p = tc / APPROACH;
        const ease = p * p; // accelerate as they near
        const off = gap * (1 - ease);
        drawDot(ctx, cx - off, cy, 7, [34, 211, 238], "matter", 0.9);
        drawDot(ctx, cx + off, cy, 7, [184, 110, 255], "antimatter", 0.9);
        if (p > 0.5) {
          // pre-collision glow swelling between them
          const swell = (p - 0.5) / 0.5;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30 * swell + 4);
          g.addColorStop(0, `rgba(255,255,255,${0.5 * swell})`);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, 30 * swell + 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tc < APPROACH + FLASH) {
        // ---- flash: bright burst ----
        const p = (tc - APPROACH) / FLASH;
        if (photons.length === 0) seedPhotons();
        const radius = Math.min(w, h) * (0.18 + 0.5 * p);
        const a = 1 - p;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        g.addColorStop(0, `rgba(255,255,255,${0.95 * a})`);
        g.addColorStop(0.4, `rgba(180,210,255,${0.55 * a})`);
        g.addColorStop(1, "rgba(120,90,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        // sharp core
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 6 * (1 - p) + 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (tc < APPROACH + FLASH + PHOTONS) {
        // ---- photons: γ rays radiate outward ----
        const p = (tc - APPROACH - FLASH) / PHOTONS;
        if (photons.length === 0) seedPhotons();
        const fade = 1 - p;
        for (const ph of photons) {
          const r = ph.r + ph.speed * (p * PHOTONS) * 0.55 + 10;
          const ex = cx + Math.cos(ph.ang) * r;
          const ey = cy + Math.sin(ph.ang) * r;
          const sx = cx + Math.cos(ph.ang) * (r - ph.len);
          const sy = cy + Math.sin(ph.ang) * (r - ph.len);
          const grad = ctx.createLinearGradient(sx, sy, ex, ey);
          grad.addColorStop(0, "rgba(120,160,255,0)");
          grad.addColorStop(1, `rgba(150,230,255,${0.85 * fade})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          // photon head
          ctx.fillStyle = `rgba(200,240,255,${0.9 * fade})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        // residual central glow
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24);
        g.addColorStop(0, `rgba(180,140,255,${0.4 * fade})`);
        g.addColorStop(1, "rgba(180,140,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // ---- rest: clear, ready to reset ----
        photons = [];
      }

      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {/* γ label */}
      <span className="pointer-events-none absolute right-3 top-3 mono text-[0.62rem] text-cyan-300/80">
        γ
      </span>
    </div>
  );
}

function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  c: [number, number, number],
  _label: string,
  a: number
) {
  const glowR = r * 5;
  const g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
  g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.4 * a})`);
  g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, glowR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(${Math.min(255, c[0] + 70)},${Math.min(255, c[1] + 70)},${Math.min(
    255,
    c[2] + 70
  )},${a})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* ================================ COMPONENT ========================= */
export default function EnergyMatter() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="holo rounded-2xl p-6 sm:p-8">
      {/* ---------- (1) E = mc² display ---------- */}
      <div className="flex flex-col items-start gap-4 border-b border-ion-500/15 pb-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="label-mono mb-3">Mass · Energy · Equivalence</div>
          <div className="display ion-text text-5xl leading-none sm:text-7xl">
            E = mc<sup className="text-3xl sm:text-4xl">2</sup>
          </div>
        </div>
        <p className={`max-w-sm text-sm leading-relaxed text-ghost-300 ${zh}`}>
          <T
            v={{
              en: "Mass and energy are the same currency, exchanged at the rate c² — about 9 × 10¹⁶ joules per kilogram.",
              zh: "质量与能量是同一种货币，以 c² 这个汇率兑换——每千克约合 9 × 10¹⁶ 焦耳。",
            }}
          />
        </p>
      </div>

      {/* ---------- (2) + (3) chart + annihilation canvas ---------- */}
      <div className="mt-7 grid gap-7 lg:grid-cols-[1.55fr_1fr]">
        {/* --- bar chart --- */}
        <div>
          <div className="label-mono mb-4">
            <T v={{ en: "Mass → energy converted · log scale", zh: "质量 → 能量转化率 · 对数刻度" }} />
          </div>
          <ul className="flex flex-col gap-5">
            {E_PROCESSES.map((p) => {
              const frac = barFraction(p.converted);
              return (
                <li key={p.name.en}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <span className={`text-sm font-medium text-ghost-100 ${zh}`}>
                      <T v={p.name} />
                    </span>
                    <span
                      className="mono shrink-0 text-xs"
                      style={{ color: p.accent }}
                    >
                      {fmtPct(p.converted)}
                    </span>
                  </div>
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-void-700/70">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{
                        width: `${frac * 100}%`,
                        background: `linear-gradient(90deg, ${p.accent}33, ${p.accent})`,
                        boxShadow: `0 0 18px -2px ${p.accent}`,
                      }}
                    />
                  </div>
                  <p className={`mt-1.5 text-xs leading-relaxed text-ghost-500 ${zh}`}>
                    <T v={p.example} />
                  </p>
                </li>
              );
            })}
          </ul>
          <p className={`mt-5 text-xs leading-relaxed text-ghost-300 ${zh}`}>
            <T
              v={{
                en: "Annihilation releases 100% of mass — the maximum. Burning fuel releases almost nothing: chemistry only shuffles electrons. The bars are logarithmic; each step up is a different physical regime.",
                zh: "湮灭释放质量的100%——这是极限。燃烧燃料几乎什么都不释放：化学只是在挪动电子。这些条形是对数的；每向上一级，都是一个全然不同的物理区间。",
              }}
            />
          </p>
        </div>

        {/* --- annihilation canvas --- */}
        <div className="flex flex-col">
          <div className="label-mono mb-4">
            <T v={{ en: "Matter + antimatter → γ", zh: "物质 + 反物质 → γ" }} />
          </div>
          <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-xl border border-plasma-500/15 bg-void-900/60">
            <AnnihilationCanvas />
            {/* legend */}
            <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col gap-1.5">
              <span className="flex items-center gap-2 mono text-[0.62rem] text-ghost-300">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: "#22d3ee", boxShadow: "0 0 8px #22d3ee" }}
                />
                <T v={{ en: "matter", zh: "物质" }} />
              </span>
              <span className="flex items-center gap-2 mono text-[0.62rem] text-ghost-300">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: "#b86eff", boxShadow: "0 0 8px #b86eff" }}
                />
                <T v={{ en: "antimatter", zh: "反物质" }} />
              </span>
            </div>
          </div>
          <p className={`mt-3 text-xs leading-relaxed text-ghost-500 ${zh}`}>
            <T
              v={{
                en: "Matter is frozen energy. When it meets its mirror, the freeze melts completely into light.",
                zh: "物质是冻结的能量。当它遇见自己的镜像，这份冻结会彻底融化为光。",
              }}
            />
          </p>
        </div>
      </div>
    </div>
  );
}
