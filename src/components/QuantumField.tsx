"use client";

import { useEffect, useRef, useState } from "react";
import { QUANTUM_PHENOMENA } from "./content";
import { T, useLang } from "./lang";

type Key = "superpos" | "uncertainty" | "entangle" | "vacuum";

/* ------- shared palette (matches tailwind tokens) ------- */
const ION = "#5aa2ff";
const ION_HI = "#8cc0ff";
const CYAN = "#22d3ee";
const CYAN_HI = "#5ce4f5";
const PLASMA = "#9b5cff";
const PLASMA_HI = "#b98cff";
const WARM = "#ff8a3d";

function setupCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w: rect.width, h: rect.height };
}

export default function QuantumField() {
  const { lang } = useLang();
  const [active, setActive] = useState<Key>("superpos");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // shared interaction state, re-created per phenomenon
  const triggerRef = useRef<() => void>(() => {});
  const resetRef = useRef<() => void>(() => {});
  const [localize, setLocalize] = useState(0.4); // uncertainty slider 0..1
  const localizeRef = useRef(localize);
  localizeRef.current = localize;

  const [entStatus, setEntStatus] = useState<"linked" | "left-up" | "left-down">("linked");
  const entStatusRef = useRef(entStatus);
  entStatusRef.current = entStatus;

  const phenom = QUANTUM_PHENOMENA.find((p) => p.key === active)!;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dims = setupCanvas(canvas, ctx);
    let raf = 0;
    let t0 = performance.now();

    /* =========================================================
       SUPERPOSITION — superposed sine waves -> probability cloud,
       Measure collapses to a sharp localized spike, then re-spreads.
       ========================================================= */
    const buildSuperpos = () => {
      const modes = [
        { k: 2, a: 1.0, ph: 0.0, sp: 0.9 },
        { k: 3, a: 0.7, ph: 1.7, sp: -1.2 },
        { k: 5, a: 0.5, ph: 3.1, sp: 1.6 },
        { k: 7, a: 0.32, ph: 0.4, sp: -2.0 },
      ];
      let collapse = 0; // 0 spread .. 1 fully localized
      let target = 0;
      let center = 0.5;

      triggerRef.current = () => {
        // weighted random position from current |psi|^2
        const N = 80;
        const probs: number[] = [];
        let sum = 0;
        for (let i = 0; i < N; i++) {
          const x = i / (N - 1);
          let re = 0;
          for (const m of modes) re += m.a * Math.sin(m.k * Math.PI * x + m.ph);
          const p = re * re + 0.02;
          probs.push(p);
          sum += p;
        }
        let r = Math.random() * sum;
        let pick = 0.5;
        for (let i = 0; i < N; i++) {
          r -= probs[i];
          if (r <= 0) { pick = i / (N - 1); break; }
        }
        center = pick;
        target = 1;
      };
      resetRef.current = () => { collapse = 0; target = 0; };

      return (now: number) => {
        const time = (now - t0) / 1000;
        const { w, h } = dims;
        ctx.clearRect(0, 0, w, h);
        collapse += (target - collapse) * 0.06;
        if (target === 1 && collapse > 0.92) target = 0; // auto re-spread

        const pad = 26;
        const x0 = pad, x1 = w - pad;
        const mid = h * 0.56;
        const amp = h * 0.30;

        // sample psi
        const N = 220;
        const xs: number[] = [];
        const psi: number[] = [];
        let maxP = 0.0001;
        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          let re = 0;
          for (const m of modes) re += m.a * Math.sin(m.k * Math.PI * u + m.ph + m.sp * time);
          // localized gaussian when collapsed
          const g = Math.exp(-Math.pow((u - center) / (0.045 + 0.0001), 2) * 0.5);
          const wf = re * (1 - collapse) + (g * 2.4) * collapse;
          const p = wf * wf;
          xs.push(x0 + u * (x1 - x0));
          psi.push(wf);
          if (p > maxP) maxP = p;
        }

        // |psi|^2 shaded probability cloud
        ctx.beginPath();
        ctx.moveTo(xs[0], mid);
        for (let i = 0; i < N; i++) {
          const p = (psi[i] * psi[i]) / maxP;
          ctx.lineTo(xs[i], mid - p * amp);
        }
        for (let i = N - 1; i >= 0; i--) {
          const p = (psi[i] * psi[i]) / maxP;
          ctx.lineTo(xs[i], mid + p * amp * 0.18);
        }
        ctx.closePath();
        const cloud = ctx.createLinearGradient(0, mid - amp, 0, mid + amp);
        cloud.addColorStop(0, "rgba(155,92,255,0.42)");
        cloud.addColorStop(0.5, "rgba(59,135,255,0.22)");
        cloud.addColorStop(1, "rgba(34,211,238,0.05)");
        ctx.fillStyle = cloud;
        ctx.fill();

        // wavefunction line
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          const y = mid - (psi[i] / Math.sqrt(maxP)) * amp * 0.62;
          if (i === 0) ctx.moveTo(xs[i], y); else ctx.lineTo(xs[i], y);
        }
        ctx.strokeStyle = collapse > 0.4 ? CYAN_HI : ION_HI;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = collapse > 0.4 ? CYAN : ION;
        ctx.shadowBlur = 14;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // baseline
        ctx.beginPath();
        ctx.moveTo(x0, mid); ctx.lineTo(x1, mid);
        ctx.strokeStyle = "rgba(140,192,255,0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();

        if (collapse > 0.5) {
          const cx = x0 + center * (x1 - x0);
          ctx.beginPath();
          ctx.arc(cx, mid - amp * 0.62, 4 + collapse * 2, 0, Math.PI * 2);
          ctx.fillStyle = CYAN_HI;
          ctx.shadowColor = CYAN; ctx.shadowBlur = 18;
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(159,177,210,0.6)";
        ctx.fillText(collapse > 0.5 ? "|ψ|² collapsed" : "|ψ|² probability cloud", x0, h - 10);
      };
    };

    /* =========================================================
       UNCERTAINTY — gaussian position packet; slider narrows it,
       momentum packet widens inversely. Both curves labelled.
       ========================================================= */
    const buildUncertainty = () => {
      triggerRef.current = () => {};
      resetRef.current = () => {};
      return () => {
        const { w, h } = dims;
        ctx.clearRect(0, 0, w, h);
        const pad = 30;
        const x0 = pad, x1 = w - pad;
        const span = x1 - x0;
        const topMid = h * 0.30;
        const botMid = h * 0.78;
        const amp = h * 0.20;

        const loc = localizeRef.current; // 0..1
        // sigma_x small when localized; sigma_p inverse
        const sigX = 0.20 - loc * 0.165 + 0.012; // 0.032 .. 0.20
        const sigP = 0.018 / sigX;                 // inverse relation

        const drawGauss = (mid: number, sigma: number, color: string, glow: string) => {
          ctx.beginPath();
          const N = 200;
          let max = 0;
          const ys: number[] = [];
          for (let i = 0; i < N; i++) {
            const u = i / (N - 1);
            const g = Math.exp(-Math.pow((u - 0.5) / sigma, 2) * 0.5);
            ys.push(g);
            if (g > max) max = g;
          }
          ctx.moveTo(x0, mid);
          for (let i = 0; i < N; i++) {
            const u = i / (N - 1);
            ctx.lineTo(x0 + u * span, mid - (ys[i] / max) * amp);
          }
          ctx.lineTo(x1, mid);
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, mid - amp, 0, mid);
          grad.addColorStop(0, glow);
          grad.addColorStop(1, "rgba(7,11,20,0.0)");
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.beginPath();
          for (let i = 0; i < N; i++) {
            const u = i / (N - 1);
            const y = mid - (ys[i] / max) * amp;
            if (i === 0) ctx.moveTo(x0 + u * span, y); else ctx.lineTo(x0 + u * span, y);
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.6;
          ctx.shadowColor = color; ctx.shadowBlur = 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
          // baseline + sigma bracket
          ctx.beginPath();
          ctx.moveTo(x0, mid); ctx.lineTo(x1, mid);
          ctx.strokeStyle = "rgba(140,192,255,0.12)";
          ctx.lineWidth = 1; ctx.stroke();
          const half = sigma * span;
          ctx.beginPath();
          ctx.moveTo(x0 + span / 2 - half, mid + 6);
          ctx.lineTo(x0 + span / 2 + half, mid + 6);
          ctx.strokeStyle = color;
          ctx.globalAlpha = 0.5;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        };

        drawGauss(topMid, sigX, ION_HI, "rgba(90,162,255,0.34)");
        drawGauss(botMid, sigP, PLASMA_HI, "rgba(155,92,255,0.34)");

        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = ION_HI;
        ctx.fillText("Δx  position", x0, topMid - amp - 8);
        ctx.fillStyle = PLASMA_HI;
        ctx.fillText("Δp  momentum", x0, botMid - amp - 8);
        ctx.fillStyle = "rgba(159,177,210,0.55)";
        ctx.fillText("Δx · Δp  ≥  ℏ/2", x1 - 96, h - 8);
      };
    };

    /* =========================================================
       ENTANGLEMENT — two particles, undetermined spin.
       Measure left -> resolves random, right resolves opposite,
       pulse travels the link. Reset re-entangles.
       ========================================================= */
    const buildEntangle = () => {
      let pulse = -1; // -1 idle, 0..1 traveling
      triggerRef.current = () => {
        if (entStatusRef.current !== "linked") return;
        const up = Math.random() < 0.5;
        setEntStatus(up ? "left-up" : "left-down");
        pulse = 0;
      };
      resetRef.current = () => { setEntStatus("linked"); pulse = -1; };

      return (now: number) => {
        const time = (now - t0) / 1000;
        const { w, h } = dims;
        ctx.clearRect(0, 0, w, h);
        const cy = h * 0.5;
        const lx = w * 0.26;
        const rx = w * 0.74;
        const status = entStatusRef.current;
        const leftUp = status === "left-up";
        const resolved = status !== "linked";

        // link line
        ctx.beginPath();
        ctx.moveTo(lx, cy); ctx.lineTo(rx, cy);
        ctx.strokeStyle = resolved ? "rgba(34,211,238,0.4)" : "rgba(155,92,255,0.35)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 7]);
        ctx.lineDashOffset = -time * 22;
        ctx.stroke();
        ctx.setLineDash([]);

        // traveling pulse
        if (pulse >= 0) {
          pulse += 0.035;
          if (pulse > 1) pulse = -1;
          else {
            const px = lx + (rx - lx) * pulse;
            ctx.beginPath();
            ctx.arc(px, cy, 5, 0, Math.PI * 2);
            ctx.fillStyle = CYAN_HI;
            ctx.shadowColor = CYAN; ctx.shadowBlur = 18;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        const drawParticle = (x: number, up: boolean | null, accent: string) => {
          // halo
          ctx.beginPath();
          ctx.arc(x, cy, 30, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(x, cy, 4, x, cy, 30);
          g.addColorStop(0, accent + "55");
          g.addColorStop(1, "rgba(7,11,20,0)");
          ctx.fillStyle = g;
          ctx.fill();
          // ring
          ctx.beginPath();
          ctx.arc(x, cy, 22, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          // spin arrow
          let ang: number;
          if (up === null) ang = time * 3.4 + (x < w / 2 ? 0 : Math.PI); // undetermined: spinning
          else ang = up ? -Math.PI / 2 : Math.PI / 2;
          const ax = x + Math.cos(ang) * 16;
          const ay = cy + Math.sin(ang) * 16;
          ctx.beginPath();
          ctx.moveTo(x, cy);
          ctx.lineTo(ax, ay);
          ctx.strokeStyle = up === null ? ION_HI : CYAN_HI;
          ctx.lineWidth = 2;
          ctx.shadowColor = up === null ? ION : CYAN; ctx.shadowBlur = 10;
          ctx.stroke();
          // arrowhead
          ctx.beginPath();
          ctx.arc(ax, ay, 3, 0, Math.PI * 2);
          ctx.fillStyle = up === null ? ION_HI : CYAN_HI;
          ctx.fill();
          ctx.shadowBlur = 0;
        };

        drawParticle(lx, resolved ? leftUp : null, resolved ? CYAN : PLASMA);
        // right resolves opposite, only after pulse arrives
        const rightResolved = resolved && pulse < 0;
        drawParticle(rx, rightResolved ? !leftUp : null, rightResolved ? CYAN : PLASMA);

        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(159,177,210,0.6)";
        ctx.textAlign = "center";
        ctx.fillText(resolved ? (leftUp ? "↑ up" : "↓ down") : "spin ?", lx, cy + 44);
        ctx.fillText(rightResolved ? (!leftUp ? "↑ up" : "↓ down") : "spin ?", rx, cy + 44);
        ctx.textAlign = "left";
      };
    };

    /* =========================================================
       VACUUM — virtual particle/antiparticle pairs flicker into
       existence, separate, then annihilate. Constant churn.
       ========================================================= */
    const buildVacuum = () => {
      type Pair = { x: number; y: number; age: number; life: number; sep: number; ang: number };
      const pairs: Pair[] = [];
      triggerRef.current = () => {};
      resetRef.current = () => { pairs.length = 0; };

      return () => {
        const { w, h } = dims;
        ctx.clearRect(0, 0, w, h);
        // faint field grid
        ctx.fillStyle = "rgba(8,12,22,0.55)";
        ctx.fillRect(0, 0, w, h);

        // spawn
        if (pairs.length < 26 && Math.random() < 0.5) {
          pairs.push({
            x: 14 + Math.random() * (w - 28),
            y: 14 + Math.random() * (h - 28),
            age: 0,
            life: 40 + Math.random() * 50,
            sep: 6 + Math.random() * 16,
            ang: Math.random() * Math.PI * 2,
          });
        }

        for (let i = pairs.length - 1; i >= 0; i--) {
          const p = pairs[i];
          p.age++;
          const frac = p.age / p.life;
          // separate then come back together (sin envelope)
          const d = Math.sin(frac * Math.PI) * p.sep;
          const fade = Math.sin(frac * Math.PI);
          const dx = Math.cos(p.ang) * d;
          const dy = Math.sin(p.ang) * d;

          // borrow/repay energy link
          ctx.beginPath();
          ctx.moveTo(p.x - dx, p.y - dy);
          ctx.lineTo(p.x + dx, p.y + dy);
          ctx.strokeStyle = `rgba(140,192,255,${0.12 * fade})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // particle (warm) + antiparticle (cool)
          const r = 2.4 + fade * 1.2;
          ctx.beginPath();
          ctx.arc(p.x + dx, p.y + dy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(91,228,245,${0.85 * fade})`;
          ctx.shadowColor = CYAN; ctx.shadowBlur = 8 * fade;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x - dx, p.y - dy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(185,140,255,${0.85 * fade})`;
          ctx.shadowColor = PLASMA; ctx.shadowBlur = 8 * fade;
          ctx.fill();
          ctx.shadowBlur = 0;

          if (p.age >= p.life) pairs.splice(i, 1);
        }

        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(159,177,210,0.5)";
        ctx.fillText("virtual pairs · borrow → repay", 12, h - 10);
      };
    };

    const builders: Record<Key, () => (now: number) => void> = {
      superpos: buildSuperpos,
      uncertainty: buildUncertainty,
      entangle: buildEntangle,
      vacuum: buildVacuum,
    };

    const draw = builders[active]();

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => { dims = setupCanvas(canvas, ctx); };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      triggerRef.current = () => {};
      resetRef.current = () => {};
    };
  }, [active]);

  // reset entanglement status when switching tabs
  useEffect(() => {
    if (active !== "entangle") setEntStatus("linked");
  }, [active]);

  return (
    <div className="holo rounded-2xl p-5 sm:p-7">
      {/* tabs */}
      <div className="flex flex-wrap gap-2">
        {QUANTUM_PHENOMENA.map((p) => {
          const on = p.key === active;
          return (
            <button
              key={p.key}
              onClick={() => setActive(p.key)}
              className={`label-mono rounded-full border px-3 py-1.5 transition ${
                on
                  ? "border-ion-400/60 bg-ion-500/15 text-ion-300"
                  : "border-ghost-700/40 text-ghost-500 hover:border-cyan-400/40 hover:text-cyan-400"
              }`}
              aria-pressed={on}
            >
              <T v={p.name} />
            </button>
          );
        })}
      </div>

      {/* canvas */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-ghost-700/30 bg-void-950/60 grid-bg">
        <canvas ref={canvasRef} className="block h-[300px] w-full sm:h-[340px]" />
      </div>

      {/* per-phenomenon controls */}
      <div className="mt-4 flex min-h-[40px] flex-wrap items-center gap-3">
        {active === "superpos" && (
          <button
            onClick={() => triggerRef.current()}
            className="label-mono rounded-full border border-cyan-400/50 bg-cyan-500/10 px-4 py-1.5 text-cyan-300 transition hover:bg-cyan-500/20"
          >
            <T v={{ en: "Measure", zh: "测量" }} />
          </button>
        )}

        {active === "uncertainty" && (
          <label className="flex w-full max-w-md items-center gap-3">
            <span className="label-mono whitespace-nowrap text-ghost-500">
              <T v={{ en: "Localize", zh: "定域" }} />
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={localize}
              onChange={(e) => setLocalize(parseFloat(e.target.value))}
              className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-void-600 accent-ion-500"
            />
          </label>
        )}

        {active === "entangle" && (
          <>
            <button
              onClick={() => triggerRef.current()}
              disabled={entStatus !== "linked"}
              className="label-mono rounded-full border border-cyan-400/50 bg-cyan-500/10 px-4 py-1.5 text-cyan-300 transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <T v={{ en: "Measure left", zh: "测量左侧" }} />
            </button>
            <button
              onClick={() => resetRef.current()}
              className="label-mono rounded-full border border-plasma-400/40 px-4 py-1.5 text-plasma-300 transition hover:bg-plasma-500/15"
            >
              <T v={{ en: "Re-entangle", zh: "重新纠缠" }} />
            </button>
          </>
        )}

        {active === "vacuum" && (
          <span className="label-mono text-ghost-500">
            <T v={{ en: "Continuous fluctuation", zh: "持续涨落" }} />
          </span>
        )}
      </div>

      {/* description */}
      <p className={`mt-4 max-w-2xl text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
        <T v={phenom.desc} />
      </p>
    </div>
  );
}
