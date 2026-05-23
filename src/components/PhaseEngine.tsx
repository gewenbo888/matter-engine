"use client";

import { useEffect, useRef, useState } from "react";
import { STATES } from "./content";
import { T, useLang } from "./lang";

/* STATES order: bec, solid, liquid, gas, plasma, qgp  (cold -> hot) */

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function setupCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w: rect.width, h: rect.height };
}

const N = 124;

type P = {
  x: number; y: number; vx: number; vy: number;
  hx: number; hy: number; // home lattice slot (for solid)
  species: 0 | 1; // for plasma: 0 ion / 1 electron
};

export default function PhaseEngine() {
  const { lang } = useLang();
  const [slider, setSlider] = useState(0.18); // 0..1 across 6 states
  const sliderRef = useRef(slider);
  sliderRef.current = slider;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // map slider 0..1 -> active index 0..5
  const idx = Math.min(STATES.length - 1, Math.floor(slider * STATES.length + 1e-6));
  const state = STATES[idx];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dims = setupCanvas(canvas, ctx);
    let raf = 0;

    // particle pool
    const ps: P[] = [];
    for (let i = 0; i < N; i++) {
      ps.push({
        x: Math.random() * dims.w,
        y: Math.random() * dims.h,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        hx: 0, hy: 0,
        species: (i % 2) as 0 | 1,
      });
    }

    // smoothed regime parameters (lerp toward target each frame)
    const reg = { freedom: 0, cohesion: 0.5, speed: 0.4, lattice: 0, center: 0, split: 0, scale: 1 };

    const cols = 14;
    const rows = Math.ceil(N / cols);

    const loop = () => {
      const { w, h } = dims;
      const pad = 16;
      const cx = w / 2, cy = h / 2;
      const s = sliderRef.current;
      const fIdx = s * STATES.length; // continuous 0..6
      const ai = Math.min(STATES.length - 1, Math.floor(fIdx + 1e-6));
      const key = STATES[ai].key;

      // target regime by state
      const target = {
        bec:    { freedom: 0.02, cohesion: 1.0, speed: 0.05, lattice: 0, center: 1.0, split: 0, scale: 0.4 },
        solid:  { freedom: 0.04, cohesion: 0.3, speed: 0.5,  lattice: 1, center: 0,   split: 0, scale: 1.0 },
        liquid: { freedom: 0.45, cohesion: 0.7, speed: 0.9,  lattice: 0, center: 0,   split: 0, scale: 1.0 },
        gas:    { freedom: 1.0,  cohesion: 0.0, speed: 1.7,  lattice: 0, center: 0,   split: 0, scale: 1.4 },
        plasma: { freedom: 1.0,  cohesion: 0.0, speed: 2.8,  lattice: 0, center: 0,   split: 1, scale: 1.4 },
        qgp:    { freedom: 1.0,  cohesion: 0.05, speed: 4.0, lattice: 0, center: 0,   split: 0, scale: 1.6 },
      }[key]!;

      // ease smoothed regime toward target
      const k = 0.06;
      reg.freedom  += (target.freedom  - reg.freedom)  * k;
      reg.cohesion += (target.cohesion - reg.cohesion) * k;
      reg.speed    += (target.speed    - reg.speed)    * k;
      reg.lattice  += (target.lattice  - reg.lattice)  * k;
      reg.center   += (target.center   - reg.center)   * k;
      reg.split    += (target.split    - reg.split)    * k;
      reg.scale    += (target.scale    - reg.scale)    * k;

      // current accent color, blended with the next state for smooth color morph
      const frac = fIdx - ai;
      const a0 = hexToRgb(STATES[ai].accent);
      const a1 = hexToRgb(STATES[Math.min(STATES.length - 1, ai + 1)].accent);
      const acc = {
        r: Math.round(a0.r + (a1.r - a0.r) * frac),
        g: Math.round(a0.g + (a1.g - a0.g) * frac),
        b: Math.round(a0.b + (a1.b - a0.b) * frac),
      };
      const accStr = (al: number) => `rgba(${acc.r},${acc.g},${acc.b},${al})`;

      // trail / clear
      ctx.fillStyle = "rgba(4,6,12,0.30)";
      ctx.fillRect(0, 0, w, h);

      const boxW = w - pad * 2;
      const boxH = h - pad * 2;
      const t = performance.now() / 1000;

      // bec coherent blob soft glow
      if (reg.center > 0.25) {
        const rad = 30 + (1 - reg.center) * 120;
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        g.addColorStop(0, accStr(0.32 * reg.center));
        g.addColorStop(1, "rgba(4,6,12,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      const sparkPts: { x: number; y: number }[] = [];

      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];

        // ---- compute target position influence ----
        // lattice home
        const col = i % cols;
        const row = Math.floor(i / cols);
        p.hx = pad + (col + 0.5) * (boxW / cols);
        p.hy = pad + (row + 0.5) * (boxH / rows);

        // free motion
        const sp = reg.speed;
        // randomize a touch for liquid/gas/plasma/qgp
        if (reg.freedom > 0.1) {
          p.vx += (Math.random() - 0.5) * 0.5 * reg.freedom;
          p.vy += (Math.random() - 0.5) * 0.5 * reg.freedom;
        }

        // pull toward lattice slot (solid)
        if (reg.lattice > 0.05) {
          const jx = Math.sin(t * 9 + i) * 1.6 * reg.lattice;
          const jy = Math.cos(t * 8 + i * 1.3) * 1.6 * reg.lattice;
          p.x += ((p.hx + jx) - p.x) * 0.16 * reg.lattice;
          p.y += ((p.hy + jy) - p.y) * 0.16 * reg.lattice;
          p.vx *= 1 - 0.5 * reg.lattice;
          p.vy *= 1 - 0.5 * reg.lattice;
        }

        // pull toward center (bec)
        if (reg.center > 0.05) {
          const tx = cx + Math.cos(i * 2.4) * (1 - reg.center) * 30;
          const ty = cy + Math.sin(i * 2.4) * (1 - reg.center) * 30;
          p.x += (tx - p.x) * 0.12 * reg.center;
          p.y += (ty - p.y) * 0.12 * reg.center;
          p.vx *= 1 - 0.7 * reg.center;
          p.vy *= 1 - 0.7 * reg.center;
        }

        // cohesion: gentle pull to local mean (liquid stays dense)
        if (reg.cohesion > 0.2 && reg.center < 0.3 && reg.lattice < 0.3) {
          p.vx += (cx - p.x) * 0.0006 * reg.cohesion;
          p.vy += (cy - p.y) * 0.0006 * reg.cohesion;
        }

        // velocity normalization toward regime speed
        const v = Math.hypot(p.vx, p.vy) || 0.0001;
        const want = sp * (0.6 + Math.random() * 0.4);
        const damp = 0.94 + 0.04 * (1 - reg.freedom);
        p.vx = (p.vx / v) * (v * damp + (want - v) * 0.1);
        p.vy = (p.vy / v) * (v * damp + (want - v) * 0.1);

        // integrate
        const move = reg.freedom * (1 - reg.center) * (1 - reg.lattice);
        p.x += p.vx * move;
        p.y += p.vy * move;

        // walls (bounce)
        if (p.x < pad) { p.x = pad; p.vx = Math.abs(p.vx); }
        if (p.x > w - pad) { p.x = w - pad; p.vx = -Math.abs(p.vx); }
        if (p.y < pad) { p.y = pad; p.vy = Math.abs(p.vy); }
        if (p.y > h - pad) { p.y = h - pad; p.vy = -Math.abs(p.vy); }

        // ---- render ----
        let r = 2.6 * reg.scale;
        let color = accStr(0.9);

        // bec: merged soft fuzzy — particles barely visible individually
        if (reg.center > 0.4) {
          r = 1.6 + (1 - reg.center) * 2;
          color = accStr(0.35 + reg.center * 0.2);
        }

        // plasma: split into ion (warm) / electron (cool)
        if (reg.split > 0.3) {
          if (p.species === 0) color = `rgba(255,138,61,${0.85})`;       // warm ion
          else { color = `rgba(91,228,245,${0.9})`; r *= 0.7; }          // cool electron
          if (p.species === 1 && Math.random() < 0.02) sparkPts.push({ x: p.x, y: p.y });
        }

        // qgp: tiny chaotic quarks
        if (key === "qgp") { r = 1.7 * reg.scale; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.6, r), 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = reg.center > 0.4 ? 14 : 6;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // plasma sparks: occasional lines between electrons
      if (reg.split > 0.4 && sparkPts.length > 1) {
        ctx.strokeStyle = "rgba(91,228,245,0.4)";
        ctx.lineWidth = 0.8;
        for (let i = 0; i < sparkPts.length - 1; i += 2) {
          const a = sparkPts[i], b = sparkPts[i + 1];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => { dims = setupCanvas(canvas, ctx); };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // gradient track for the temperature slider
  const trackBg =
    "linear-gradient(90deg,#b98cff 0%,#5aa2ff 22%,#22d3ee 44%,#5ce4f5 60%,#ff8a3d 80%,#ff5470 100%)";

  return (
    <div className="holo rounded-2xl p-5 sm:p-7">
      {/* readout */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="label-mono text-ghost-500">
            <T v={{ en: "Temperature regime", zh: "温度区间" }} />
          </div>
          <div className="display mt-1 text-2xl sm:text-3xl" style={{ color: state.accent }}>
            <T v={state.name} />
          </div>
        </div>
        <div className="mono text-right text-sm" style={{ color: state.accent }}>
          <T v={state.temp} />
        </div>
      </div>

      {/* temperature slider */}
      <div className="mt-5">
        <div className="mb-1 flex justify-between">
          <span className="label-mono text-ion-300">
            <T v={{ en: "Cold", zh: "冷" }} />
          </span>
          <span className="label-mono" style={{ color: "#ff5470" }}>
            <T v={{ en: "Hot", zh: "热" }} />
          </span>
        </div>
        <div className="relative">
          <div
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full opacity-80"
            style={{ background: trackBg }}
          />
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={slider}
            onChange={(e) => setSlider(parseFloat(e.target.value))}
            className="relative z-10 h-6 w-full cursor-pointer appearance-none bg-transparent accent-ghost-50"
            aria-label="temperature"
          />
        </div>
        {/* state ticks */}
        <div className="mt-2 flex justify-between">
          {STATES.map((st, i) => {
            const on = i === idx;
            return (
              <button
                key={st.key}
                onClick={() => setSlider((i + 0.5) / STATES.length)}
                className={`label-mono px-0.5 transition ${on ? "" : "text-ghost-700 hover:text-ghost-500"}`}
                style={on ? { color: st.accent } : undefined}
              >
                {st.key}
              </button>
            );
          })}
        </div>
      </div>

      {/* simulation */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-ghost-700/30 bg-void-950/70 grid-bg">
        <canvas ref={canvasRef} className="block h-[320px] w-full sm:h-[360px]" />
      </div>

      {/* description */}
      <p className={`mt-4 max-w-2xl text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
        <T v={state.desc} />
      </p>
    </div>
  );
}
