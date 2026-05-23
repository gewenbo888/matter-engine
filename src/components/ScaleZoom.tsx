"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SCALE_LEVELS, PARTICLES, PARTICLE_CLASS } from "./content";
import { T, useLang } from "./lang";

/* ==================================================================
   ScaleZoom — Section 2 "Atoms & Particles" flagship interactive.
   A holo panel with:
   1. a scale selector (range slider + clickable vertical step strip)
   2. an animated canvas rendering a stylized depiction of the level,
      cross-fading on change, tinted by the level's accent.
   3. a readout (size / name / note / position)
   4. a particle catalog grouped by class.
================================================================== */

const CLS_ORDER: Array<"quark" | "lepton" | "boson"> = ["quark", "lepton", "boson"];

// hex -> [r,g,b]
function hexRGB(hex: string): [number, number, number] {
  const v = hex.replace("#", "");
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16),
  ];
}

export default function ScaleZoom() {
  const { lang } = useLang();
  const [idx, setIdx] = useState(3); // start on "Atom"
  const idxRef = useRef(idx);
  idxRef.current = idx;

  // cross-fade progress between levels: prev -> current
  const prevRef = useRef(idx);
  const fadeRef = useRef(1); // 1 = fully on current

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const level = SCALE_LEVELS[idx];
  const accent = level.accent;

  // when idx changes, kick a fresh cross-fade
  useEffect(() => {
    if (prevRef.current !== idx) {
      // keep previous index until fade completes
      fadeRef.current = 0;
    }
  }, [idx]);

  useEffect(() => {
    const canvas = canvasRef.current;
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

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const cur = idxRef.current;

      // advance the cross-fade
      if (fadeRef.current < 1) {
        fadeRef.current = Math.min(1, fadeRef.current + 0.045);
        if (fadeRef.current >= 1) prevRef.current = cur;
      }
      const f = fadeRef.current;
      const prev = prevRef.current;

      ctx.clearRect(0, 0, w, h);

      // faint background vignette tinted by current accent
      const [cr, cg, cb] = hexRGB(SCALE_LEVELS[cur].accent);
      const bg = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.6
      );
      bg.addColorStop(0, `rgba(${cr},${cg},${cb},0.06)`);
      bg.addColorStop(1, "rgba(4,6,12,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.5; // working radius

      // outgoing level (zooms out + fades), only while transitioning
      if (f < 1 && prev !== cur) {
        ctx.save();
        ctx.globalAlpha = 1 - f;
        const s = 1 + f * 0.45; // grows as it leaves (zoom-in feel)
        ctx.translate(cx, cy);
        ctx.scale(s, s);
        ctx.translate(-cx, -cy);
        drawLevel(ctx, prev, cx, cy, R, t, hexRGB(SCALE_LEVELS[prev].accent));
        ctx.restore();
      }

      // incoming / current level (zooms in from small + fades up)
      ctx.save();
      ctx.globalAlpha = f;
      const s2 = 0.7 + f * 0.3;
      ctx.translate(cx, cy);
      ctx.scale(s2, s2);
      ctx.translate(-cx, -cy);
      drawLevel(ctx, cur, cx, cy, R, t, [cr, cg, cb]);
      ctx.restore();

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // group particles by class
  const grouped = useMemo(() => {
    return CLS_ORDER.map((cls) => ({
      cls,
      items: PARTICLES.filter((p) => p.cls === cls),
    }));
  }, []);

  const pos = `${String(idx + 1).padStart(2, "0")} / ${String(
    SCALE_LEVELS.length
  ).padStart(2, "0")}`;

  return (
    <div className="holo rounded-2xl p-5 sm:p-7">
      {/* ===== top: selector + canvas + readout ===== */}
      <div className="grid gap-6 lg:grid-cols-[180px_1fr]">
        {/* --- scale step strip --- */}
        <div className="flex flex-col gap-1">
          <div className="label-mono mb-2">{lang === "zh" ? "尺度" : "Scale"}</div>
          {SCALE_LEVELS.map((lv, i) => {
            const active = i === idx;
            return (
              <button
                key={lv.size}
                onClick={() => setIdx(i)}
                className={`group flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-left transition ${
                  active
                    ? "border-transparent bg-void-700/70"
                    : "border-transparent hover:bg-void-800/60"
                }`}
                style={
                  active
                    ? { boxShadow: `inset 2px 0 0 ${lv.accent}` }
                    : undefined
                }
                aria-pressed={active}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full transition"
                  style={{
                    background: active ? lv.accent : "rgba(107,124,156,0.5)",
                    boxShadow: active ? `0 0 8px ${lv.accent}` : "none",
                  }}
                />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span
                    className={`mono text-[0.7rem] tracking-tight ${
                      active ? "text-ghost-100" : "text-ghost-500"
                    }`}
                  >
                    {lv.size}
                  </span>
                  <span
                    className={`truncate text-[0.62rem] ${
                      active ? "text-ghost-300" : "text-ghost-700"
                    } ${lang === "zh" ? "zh" : ""}`}
                  >
                    {lv.name[lang]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* --- canvas + readout --- */}
        <div className="flex flex-col">
          <div
            className="relative w-full overflow-hidden rounded-xl border border-ion-500/15 bg-void-950/60 grid-bg"
            style={{ aspectRatio: "16 / 11" }}
          >
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

            {/* position chip */}
            <div className="absolute right-3 top-3 mono text-[0.66rem] text-ghost-500">
              {pos}
            </div>

            {/* readout overlay (bottom-left) */}
            <div className="pointer-events-none absolute bottom-3 left-4 right-4">
              <div
                key={`size-${idx}`}
                className="mono text-2xl sm:text-3xl lang-fade"
                style={{ color: accent, textShadow: `0 0 22px ${accent}88` }}
              >
                {level.size}
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <T
                  v={level.name}
                  className="display text-base text-ghost-100 sm:text-lg"
                />
                <T
                  v={level.note}
                  className="max-w-[34rem] text-[0.78rem] leading-snug text-ghost-300"
                />
              </div>
            </div>
          </div>

          {/* --- range slider --- */}
          <div className="mt-4 flex items-center gap-3">
            <span className="label-mono shrink-0">
              {lang === "zh" ? "大" : "Large"}
            </span>
            <input
              type="range"
              min={0}
              max={SCALE_LEVELS.length - 1}
              step={1}
              value={idx}
              onChange={(e) => setIdx(Number(e.target.value))}
              aria-label="scale level"
              className="zoom-range h-1.5 w-full cursor-pointer appearance-none rounded-full"
              style={{
                background: `linear-gradient(90deg, ${accent} 0%, ${accent} ${
                  (idx / (SCALE_LEVELS.length - 1)) * 100
                }%, rgba(31,49,80,0.8) ${
                  (idx / (SCALE_LEVELS.length - 1)) * 100
                }%, rgba(31,49,80,0.8) 100%)`,
              }}
            />
            <span className="label-mono shrink-0">
              {lang === "zh" ? "小" : "Small"}
            </span>
          </div>
        </div>
      </div>

      {/* ===== divider ===== */}
      <div className="rule-ion my-7 h-px w-full opacity-60" />

      {/* ===== particle catalog ===== */}
      <div>
        <div className="label-mono mb-4">
          {lang === "zh" ? "基本粒子目录" : "Fundamental particle catalog"}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {grouped.map(({ cls, items }) => (
            <div key={cls} className="flex flex-col">
              <h4
                className={`mb-3 text-[0.82rem] font-medium text-ghost-200 ${
                  lang === "zh" ? "zh" : ""
                }`}
              >
                <T v={PARTICLE_CLASS[cls]} />
              </h4>
              <div className="flex flex-col gap-2.5">
                {items.map((p) => {
                  const c =
                    cls === "quark"
                      ? "#5aa2ff"
                      : cls === "lepton"
                      ? "#5ce4f5"
                      : "#b98cff";
                  return (
                    <div
                      key={p.sym}
                      className="group flex items-start gap-3 rounded-lg border border-ghost-700/30 bg-void-900/50 p-2.5 transition hover:border-ion-500/30"
                    >
                      <span
                        className="mono flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-sm"
                        style={{
                          borderColor: `${c}66`,
                          color: c,
                          background: `${c}12`,
                          boxShadow: `inset 0 0 12px ${c}22`,
                        }}
                      >
                        {p.sym}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <T
                            v={p.name}
                            className="text-[0.8rem] font-medium text-ghost-100"
                          />
                          <span className="mono shrink-0 text-[0.68rem] text-cyan-400">
                            {p.charge[lang]}
                          </span>
                        </div>
                        <T
                          v={p.note}
                          className="mt-0.5 block text-[0.7rem] leading-snug text-ghost-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* slider thumb styling */}
      <style jsx>{`
        .zoom-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 9999px;
          background: ${accent};
          border: 2px solid rgba(4, 6, 12, 0.9);
          box-shadow: 0 0 12px ${accent};
          cursor: pointer;
        }
        .zoom-range::-moz-range-thumb {
          height: 14px;
          width: 14px;
          border-radius: 9999px;
          background: ${accent};
          border: 2px solid rgba(4, 6, 12, 0.9);
          box-shadow: 0 0 12px ${accent};
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

/* ==================================================================
   Per-level drawing. Each is a stylized, recognizable depiction.
   ctx is already translated/scaled for the cross-fade by the caller.
================================================================== */
type RGB = [number, number, number];
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const lift = (c: RGB, n: number): RGB => [
  Math.min(255, c[0] + n),
  Math.min(255, c[1] + n),
  Math.min(255, c[2] + n),
];

function drawLevel(
  ctx: CanvasRenderingContext2D,
  level: number,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  switch (level) {
    case 0:
      drawHand(ctx, cx, cy, R, c);
      break;
    case 1:
      drawCell(ctx, cx, cy, R, t, c);
      break;
    case 2:
      drawMolecule(ctx, cx, cy, R, t, c);
      break;
    case 3:
      drawAtom(ctx, cx, cy, R, t, c);
      break;
    case 4:
      drawNucleus(ctx, cx, cy, R, t, c);
      break;
    case 5:
      drawProton(ctx, cx, cy, R, t, c);
      break;
    case 6:
      drawQuark(ctx, cx, cy, R, t, c);
      break;
    case 7:
      drawField(ctx, cx, cy, R, t, c);
      break;
    default:
      break;
  }
}

/* ---------- 0: Human hand ---------- */
function drawHand(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  c: RGB
) {
  const s = R / 100;
  ctx.save();
  ctx.translate(cx, cy + R * 0.18);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = rgba(lift(c, 40), 0.9);
  ctx.lineWidth = 2;
  ctx.fillStyle = rgba(c, 0.1);

  // palm
  ctx.beginPath();
  ctx.moveTo(-34 * s, 0);
  ctx.quadraticCurveTo(-40 * s, 28 * s, -22 * s, 40 * s);
  ctx.quadraticCurveTo(0, 50 * s, 22 * s, 40 * s);
  ctx.quadraticCurveTo(40 * s, 28 * s, 34 * s, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // fingers
  const fingers: Array<[number, number]> = [
    [-24, -52],
    [-8, -60],
    [8, -60],
    [24, -52],
  ];
  for (const [fx, fy] of fingers) {
    ctx.beginPath();
    ctx.moveTo(fx * s * 0.85, -2 * s);
    ctx.lineTo(fx * s, fy * s);
    ctx.lineWidth = 9 * s;
    ctx.strokeStyle = rgba(c, 0.16);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx * s * 0.85, -2 * s);
    ctx.lineTo(fx * s, fy * s);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = rgba(lift(c, 40), 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx * s, fy * s, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = rgba(lift(c, 60), 1);
    ctx.fill();
  }
  // thumb
  ctx.beginPath();
  ctx.moveTo(-30 * s, 8 * s);
  ctx.lineTo(-48 * s, -10 * s);
  ctx.lineWidth = 9 * s;
  ctx.strokeStyle = rgba(c, 0.16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-30 * s, 8 * s);
  ctx.lineTo(-48 * s, -10 * s);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = rgba(lift(c, 40), 0.9);
  ctx.stroke();

  ctx.restore();
}

/* ---------- 1: Living cell ---------- */
function drawCell(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);
  const rr = R * 0.74;

  // membrane (wobbly blob)
  ctx.beginPath();
  const pts = 48;
  for (let i = 0; i <= pts; i++) {
    const a = (i / pts) * Math.PI * 2;
    const wob =
      1 +
      0.06 * Math.sin(a * 3 + t * 0.8) +
      0.04 * Math.sin(a * 5 - t * 0.5);
    const x = Math.cos(a) * rr * wob;
    const y = Math.sin(a) * rr * 0.86 * wob;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  const cyto = ctx.createRadialGradient(0, 0, 0, 0, 0, rr);
  cyto.addColorStop(0, rgba(c, 0.16));
  cyto.addColorStop(1, rgba(c, 0.04));
  ctx.fillStyle = cyto;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba(lift(c, 50), 0.8);
  ctx.stroke();

  // nucleus (coiled)
  ctx.save();
  ctx.translate(rr * 0.12, -rr * 0.06);
  ctx.beginPath();
  ctx.arc(0, 0, rr * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = rgba(lift(c, 20), 0.22);
  ctx.fill();
  ctx.strokeStyle = rgba(lift(c, 50), 0.7);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // coiled chromatin
  ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 6;
    const rad = rr * 0.06 + (i / 90) * rr * 0.24;
    const x = Math.cos(a + t * 0.4) * rad;
    const y = Math.sin(a + t * 0.4) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = rgba(lift(c, 80), 0.5);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // organelle dots
  const orgs = 16;
  for (let i = 0; i < orgs; i++) {
    const a = i * 2.39996 + t * 0.15;
    const rad = rr * (0.45 + 0.4 * ((i % 5) / 5));
    const x = Math.cos(a) * rad - rr * 0.18;
    const y = Math.sin(a) * rad * 0.86;
    const sz = 2 + (i % 3);
    ctx.beginPath();
    ctx.arc(x, y, sz, 0, Math.PI * 2);
    ctx.fillStyle = rgba(lift(c, 70), 0.55);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------- 2: Molecule (water-like H2O) ---------- */
function drawMolecule(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);
  const breathe = 1 + 0.02 * Math.sin(t * 1.4);
  const bond = R * 0.5 * breathe;
  const ang = (104.5 / 2) * (Math.PI / 180); // half H-O-H angle

  const O: [number, number] = [0, -R * 0.05];
  const H1: [number, number] = [
    O[0] - Math.sin(ang) * bond,
    O[1] + Math.cos(ang) * bond,
  ];
  const H2: [number, number] = [
    O[0] + Math.sin(ang) * bond,
    O[1] + Math.cos(ang) * bond,
  ];

  // bonds
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.strokeStyle = rgba(lift(c, 30), 0.4);
  for (const Hn of [H1, H2]) {
    ctx.beginPath();
    ctx.moveTo(O[0], O[1]);
    ctx.lineTo(Hn[0], Hn[1]);
    ctx.stroke();
  }

  // hydrogen atoms (smaller)
  for (const Hn of [H1, H2]) {
    drawBall(ctx, Hn[0], Hn[1], R * 0.13, [200, 220, 255]);
  }
  // oxygen (large, accent)
  drawBall(ctx, O[0], O[1], R * 0.22, lift(c, 30));

  ctx.restore();
}

function drawBall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  c: RGB
) {
  const g = ctx.createRadialGradient(
    x - r * 0.35,
    y - r * 0.35,
    r * 0.1,
    x,
    y,
    r
  );
  g.addColorStop(0, rgba(lift(c, 60), 1));
  g.addColorStop(0.6, rgba(c, 0.95));
  g.addColorStop(1, rgba([c[0] * 0.45, c[1] * 0.45, c[2] * 0.45], 0.95));
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  // halo
  ctx.beginPath();
  ctx.arc(x, y, r * 1.3, 0, Math.PI * 2);
  ctx.fillStyle = rgba(c, 0.08);
  ctx.fill();
}

/* ---------- 3: Atom (nucleus + electron cloud + orbitals) ---------- */
function drawAtom(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);

  // probability cloud
  ctx.globalCompositeOperation = "lighter";
  const cloudR = R * 0.78;
  for (let i = 0; i < 220; i++) {
    // sample weighted toward an orbital shell
    const a = Math.random() * Math.PI * 2;
    const shell = 0.35 + Math.abs(gauss()) * 0.32;
    const rad = cloudR * Math.min(1, shell);
    const x = Math.cos(a) * rad;
    const y = Math.sin(a) * rad * 0.92;
    const o = 0.05 + 0.05 * Math.random();
    ctx.beginPath();
    ctx.arc(x, y, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = rgba(lift(c, 40), o);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";

  // two orbital ellipses
  ctx.strokeStyle = rgba(lift(c, 50), 0.45);
  ctx.lineWidth = 1.2;
  for (let k = 0; k < 2; k++) {
    ctx.save();
    ctx.rotate(k === 0 ? t * 0.4 : -t * 0.4 + 1.0);
    ctx.beginPath();
    ctx.ellipse(0, 0, cloudR * 0.85, cloudR * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    // electron on the ellipse
    const ea = t * (k === 0 ? 1.6 : -1.3);
    const ex = Math.cos(ea) * cloudR * 0.85;
    const ey = Math.sin(ea) * cloudR * 0.34;
    drawGlowDot(ctx, ex, ey, 3.2, [156, 200, 255]);
    ctx.restore();
  }

  // dense nucleus
  drawGlowDot(ctx, 0, 0, R * 0.1, lift(c, 60));
  ctx.restore();
}

// crude gaussian-ish sample
function gauss() {
  return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
}

function drawGlowDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  c: RGB
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
  g.addColorStop(0, rgba(c, 0.9));
  g.addColorStop(0.3, rgba(c, 0.45));
  g.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = rgba(lift(c, 40), 1);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------- 4: Nucleus (cluster of protons + neutrons) ---------- */
function drawNucleus(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);
  const nucleon = R * 0.16;
  // packed cluster positions (hex-ish)
  const cluster: Array<[number, number, boolean]> = [];
  let isP = true;
  const rings = [
    [0, 0],
    ...ringPositions(1, nucleon * 1.7),
    ...ringPositions(2, nucleon * 1.7),
  ] as Array<[number, number]>;
  for (const [px, py] of rings) {
    cluster.push([px, py, isP]);
    isP = !isP;
  }
  // jitter + draw, sorted so closer ones overlay
  for (let i = 0; i < cluster.length; i++) {
    const [bx, by, proton] = cluster[i];
    const jx = Math.sin(t * 1.2 + i) * nucleon * 0.12;
    const jy = Math.cos(t * 1.0 + i * 1.3) * nucleon * 0.12;
    const col: RGB = proton ? lift(c, 40) : [120, 150, 200];
    drawBall(ctx, bx + jx, by + jy, nucleon, col);
  }
  ctx.restore();
}

function ringPositions(ring: number, step: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const n = ring * 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + ring * 0.5;
    out.push([Math.cos(a) * step * ring, Math.sin(a) * step * ring]);
  }
  return out;
}

/* ---------- 5: Proton (3 quarks + gluon flux tubes + virtual pairs) ---------- */
function drawProton(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);

  // containment glow
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.8);
  g.addColorStop(0, rgba(c, 0.12));
  g.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.8, 0, Math.PI * 2);
  ctx.fill();

  // three quark positions, jittering
  const qcols: RGB[] = [
    [255, 90, 112],
    [90, 220, 140],
    [90, 162, 255],
  ];
  const qr = R * 0.42;
  const q: Array<[number, number]> = [0, 1, 2].map((i) => {
    const a = (i / 3) * Math.PI * 2 + t * 0.5;
    const wob = 1 + 0.18 * Math.sin(t * 2 + i * 2);
    return [Math.cos(a) * qr * wob, Math.sin(a) * qr * wob];
  });

  // gluon flux tubes (springy) between each pair
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = q[i];
    const b = q[(i + 1) % 3];
    drawFlux(ctx, a, b, t + i, c);
  }

  // virtual pairs flickering
  for (let i = 0; i < 7; i++) {
    const ph = Math.sin(t * 3 + i * 1.7);
    if (ph > 0.4) {
      const a = i * 1.3 + t;
      const rad = R * (0.18 + 0.4 * ((i % 4) / 4));
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      const o = (ph - 0.4) * 0.7;
      ctx.fillStyle = rgba([210, 188, 255], o);
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 5, y + 3, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // the three quarks
  q.forEach((p, i) => drawGlowDot(ctx, p[0], p[1], R * 0.07, qcols[i]));
  ctx.restore();
}

function drawFlux(
  ctx: CanvasRenderingContext2D,
  a: [number, number],
  b: [number, number],
  t: number,
  c: RGB
) {
  const seg = 18;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.beginPath();
  for (let s = 0; s <= seg; s++) {
    const f = s / seg;
    const amp = Math.sin(f * Math.PI) * 8; // bulge mid
    const wobble = Math.sin(f * Math.PI * 3 + t * 6) * amp;
    const x = a[0] + dx * f + nx * wobble;
    const y = a[1] + dy * f + ny * wobble;
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba(lift(c, 50), 0.6);
  ctx.stroke();
}

/* ---------- 6: Quark (point + field halo + radiating field lines) ---------- */
function drawQuark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);

  // radiating field lines
  ctx.globalCompositeOperation = "lighter";
  const rays = 28;
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + t * 0.1;
    const reach = R * (0.5 + 0.3 * Math.abs(Math.sin(t + i)));
    const grad = ctx.createLinearGradient(
      0,
      0,
      Math.cos(a) * reach,
      Math.sin(a) * reach
    );
    grad.addColorStop(0, rgba(lift(c, 50), 0.5));
    grad.addColorStop(1, rgba(c, 0));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * reach, Math.sin(a) * reach);
    ctx.stroke();
  }

  // pulsing halo rings
  for (let k = 0; k < 3; k++) {
    const ph = (t * 0.6 + k / 3) % 1;
    const rad = ph * R * 0.7;
    ctx.strokeStyle = rgba(lift(c, 40), (1 - ph) * 0.4);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // soft field halo
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.4);
  halo.addColorStop(0, rgba(lift(c, 60), 0.4));
  halo.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  // the point
  ctx.fillStyle = rgba(lift(c, 90), 1);
  ctx.beginPath();
  ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* ---------- 7: Quantum field (rippling mesh + localized excitation) ---------- */
function drawField(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  t: number,
  c: RGB
) {
  ctx.save();
  ctx.translate(cx, cy);

  const cols = 26;
  const rows = 16;
  const spanX = R * 1.7;
  const spanY = R * 1.1;
  const tilt = 0.5; // vertical foreshortening

  // excitation centre roams slowly
  const exX = Math.cos(t * 0.4) * spanX * 0.18;
  const exY = Math.sin(t * 0.5) * spanY * 0.18;

  const height = (gx: number, gy: number) => {
    const wave =
      Math.sin(gx * 0.5 + t * 1.4) * 6 + Math.cos(gy * 0.6 - t * 1.1) * 6;
    // localized bump = "the particle is a ripple"
    const dx = gx * (spanX / cols) - exX;
    const dy = gy * (spanY / rows) - exY;
    const d = Math.hypot(dx, dy);
    const bump = Math.exp(-(d * d) / (R * R * 0.04)) * 34 * (0.7 + 0.3 * Math.sin(t * 3));
    return wave - bump;
  };

  const project = (gx: number, gy: number): [number, number] => {
    const px = (gx / cols) * spanX;
    const py = (gy / rows) * spanY * tilt + height(gx, gy);
    return [px, py];
  };

  ctx.lineWidth = 1;
  // grid lines along rows
  for (let r = -rows / 2; r <= rows / 2; r++) {
    ctx.beginPath();
    for (let cc = -cols / 2; cc <= cols / 2; cc++) {
      const [x, y] = project(cc, r);
      if (cc === -cols / 2) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const o = 0.12 + 0.12 * (1 - Math.abs(r) / (rows / 2));
    ctx.strokeStyle = rgba(lift(c, 30), o);
    ctx.stroke();
  }
  // grid lines along cols
  for (let cc = -cols / 2; cc <= cols / 2; cc += 1) {
    ctx.beginPath();
    for (let r = -rows / 2; r <= rows / 2; r++) {
      const [x, y] = project(cc, r);
      if (r === -rows / 2) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rgba(lift(c, 20), 0.07);
    ctx.stroke();
  }

  // glowing excitation marker
  const [ex, ey] = [exX, exY * tilt + height(exX / (spanX / cols), exY / (spanY / rows))];
  ctx.globalCompositeOperation = "lighter";
  drawGlowDot(ctx, ex, ey, R * 0.05, lift(c, 80));
  ctx.globalCompositeOperation = "source-over";

  ctx.restore();
}
