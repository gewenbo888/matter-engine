"use client";

import { useEffect, useRef } from "react";
import { COSMIC_BUDGET, COSMIC_OBJECTS } from "./content";
import { T, useLang } from "./lang";

/* ------------------------------------------------------------------
   Section 9 — Dark Matter & Cosmic Structure.
   (1) A procedural COSMIC WEB canvas: clustered nodes (galaxy clusters)
       linked by faint filaments to nearby nodes, forming dense knots and
       empty voids; nodes twinkle and the whole field drifts with a slow
       parallax. The visual centerpiece — large-scale structure.
   (2) A composition donut of COSMIC_BUDGET (68 / 27 / 5) with a
       "95% unknown" center label and a colour-swatch legend.
   (3) COSMIC_OBJECTS as compact cards.
   Emphasis: everything we can see is only ~5% of what is there.
------------------------------------------------------------------ */

/* ============================ COSMIC WEB CANVAS ===================== */
type Node = { x: number; y: number; r: number; phase: number; pulse: number; depth: number };

function CosmicWebCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let links: [number, number, number][] = []; // [i, j, closeness 0..1]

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

      // ---- clustered placement: seed a few knots, scatter nodes around them ----
      const target = Math.max(60, Math.min(120, Math.round((w * h) / 9000)));
      const knotCount = Math.max(5, Math.round(target / 12));
      const knots = new Array(knotCount).fill(0).map(() => ({
        x: rand(w * 0.08, w * 0.92),
        y: rand(h * 0.08, h * 0.92),
        spread: rand(Math.min(w, h) * 0.06, Math.min(w, h) * 0.18),
      }));

      nodes = new Array(target).fill(0).map(() => {
        // 78% of nodes belong to a knot (dense), the rest scatter (voids stay empty)
        if (Math.random() < 0.78) {
          const k = knots[Math.floor(Math.random() * knots.length)];
          // gaussian-ish offset via summed uniforms
          const gx = (Math.random() + Math.random() + Math.random() - 1.5) * k.spread;
          const gy = (Math.random() + Math.random() + Math.random() - 1.5) * k.spread;
          return {
            x: Math.max(0, Math.min(w, k.x + gx)),
            y: Math.max(0, Math.min(h, k.y + gy)),
            r: rand(0.8, 2.6),
            phase: rand(0, Math.PI * 2),
            pulse: rand(0.4, 1.2),
            depth: rand(0.4, 1),
          };
        }
        return {
          x: rand(0, w),
          y: rand(0, h),
          r: rand(0.6, 1.6),
          phase: rand(0, Math.PI * 2),
          pulse: rand(0.4, 1.2),
          depth: rand(0.3, 0.8),
        };
      });

      // ---- filaments: connect each node to its nearest few neighbours ----
      const linkDist = Math.min(140, Math.max(90, Math.min(w, h) * 0.16));
      const linkSq = linkDist * linkDist;
      links = [];
      for (let i = 0; i < nodes.length; i++) {
        // gather candidate neighbours with distances
        const cands: { j: number; d2: number }[] = [];
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkSq) cands.push({ j, d2 });
        }
        // keep the closest ~3 to form filaments, not a solid mesh
        cands.sort((a, b) => a.d2 - b.d2);
        for (let k = 0; k < Math.min(3, cands.length); k++) {
          const closeness = 1 - cands[k].d2 / linkSq;
          links.push([i, cands[k].j, closeness]);
        }
      }
    }

    build();

    const onResize = () => build();
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    window.addEventListener("resize", onResize);
    canvas.addEventListener("mousemove", onMove);

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;

      // smooth parallax + slow autonomous drift
      mouse.x += (mouse.tx - mouse.x) * 0.03;
      mouse.y += (mouse.ty - mouse.y) * 0.03;
      const driftX = Math.sin(t * 0.08) * 10;
      const driftY = Math.cos(t * 0.06) * 8;
      const px = mouse.x * 14 + driftX;
      const py = mouse.y * 10 + driftY;

      ctx.clearRect(0, 0, w, h);

      /* ---------- filaments ---------- */
      ctx.lineWidth = 1;
      for (const [i, j, closeness] of links) {
        const a = nodes[i];
        const b = nodes[j];
        const ax = a.x + px * a.depth;
        const ay = a.y + py * a.depth;
        const bx = b.x + px * b.depth;
        const by = b.y + py * b.depth;
        const o = 0.04 + closeness * 0.18;
        // shift colour subtly along ion -> plasma for depth
        ctx.strokeStyle = `rgba(120,150,255,${o})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }

      /* ---------- nodes (additive glow) ---------- */
      ctx.globalCompositeOperation = "lighter";
      for (const n of nodes) {
        const x = n.x + px * n.depth;
        const y = n.y + py * n.depth;
        const tw = 0.5 + 0.5 * Math.sin(t * n.pulse + n.phase);
        // colour by depth: nearer = cyan/ion, farther = plasma
        const c =
          n.depth > 0.7 ? [120, 200, 255] : n.depth > 0.5 ? [90, 162, 255] : [155, 110, 255];
        const glowR = n.r * 6 * (0.7 + n.depth * 0.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.3 * tw * n.depth})`);
        g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fill();
        // bright core
        ctx.fillStyle = `rgba(${Math.min(255, c[0] + 60)},${Math.min(255, c[1] + 60)},${Math.min(
          255,
          c[2] + 60
        )},${(0.7 + 0.3 * tw) * n.depth})`;
        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

/* ============================ DONUT CHART =========================== */
function CompositionDonut() {
  // build SVG arc paths for the budget slices
  const R = 52;
  const CR = 60; // center
  const STROKE = 14;
  let acc = 0;
  const total = COSMIC_BUDGET.reduce((s, x) => s + x.pct, 0);

  const polar = (frac: number) => {
    const ang = frac * Math.PI * 2 - Math.PI / 2; // start at top
    return [CR + R * Math.cos(ang), CR + R * Math.sin(ang)];
  };

  const arcs = COSMIC_BUDGET.map((slice) => {
    const startFrac = acc / total;
    acc += slice.pct;
    const endFrac = acc / total;
    const [x1, y1] = polar(startFrac);
    const [x2, y2] = polar(endFrac);
    const large = endFrac - startFrac > 0.5 ? 1 : 0;
    const d = `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`;
    return { d, color: slice.color };
  });

  return (
    <svg viewBox="0 0 120 120" className="h-44 w-44 shrink-0 drift">
      {/* track */}
      <circle
        cx={CR}
        cy={CR}
        r={R}
        fill="none"
        stroke="rgba(120,150,255,0.08)"
        strokeWidth={STROKE}
      />
      {arcs.map((a, i) => (
        <path
          key={i}
          d={a.d}
          fill="none"
          stroke={a.color}
          strokeWidth={STROKE}
          strokeLinecap="butt"
          style={{ filter: `drop-shadow(0 0 6px ${a.color}aa)` }}
        />
      ))}
      <text
        x={CR}
        y={CR - 4}
        textAnchor="middle"
        className="display"
        fill="#9bf0fb"
        fontSize="20"
      >
        95%
      </text>
      <text x={CR} y={CR + 12} textAnchor="middle" fill="#6b7c9c" fontSize="7.5" className="mono">
        UNKNOWN
      </text>
    </svg>
  );
}

/* ================================ COMPONENT ========================= */
export default function CosmicWeb() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="holo rounded-2xl p-6 sm:p-8">
      {/* ---------- (1) cosmic web centerpiece ---------- */}
      <div className="relative h-[300px] overflow-hidden rounded-xl border border-ion-500/15 bg-void-950/70 sm:h-[380px]">
        <CosmicWebCanvas />
        <div className="pointer-events-none absolute left-5 top-5">
          <div className="label-mono mb-1.5">Large-scale structure</div>
          <p className={`max-w-xs text-sm leading-relaxed text-ghost-300 ${zh}`}>
            <T
              v={{
                en: "Galaxy clusters strung along filaments of dark matter — dense knots and empty voids, the largest pattern in the universe.",
                zh: "星系团沿着暗物质的纤维串成一线——致密的结点与空旷的空洞，构成宇宙中最大尺度的图案。",
              }}
            />
          </p>
        </div>
      </div>

      {/* ---------- (2) composition donut + legend ---------- */}
      <div className="mt-8 grid items-center gap-8 sm:grid-cols-[auto_1fr]">
        <div className="flex justify-center">
          <CompositionDonut />
        </div>
        <div>
          <div className="label-mono mb-4">
            <T v={{ en: "Energy budget of the universe", zh: "宇宙的能量收支" }} />
          </div>
          <ul className="flex flex-col gap-3">
            {COSMIC_BUDGET.map((slice) => (
              <li key={slice.name.en} className="flex items-start gap-3">
                <span
                  className="mt-1 inline-block h-3 w-3 shrink-0 rounded-sm"
                  style={{ background: slice.color, boxShadow: `0 0 10px ${slice.color}aa` }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className={`text-sm font-medium text-ghost-100 ${zh}`}>
                      <T v={slice.name} />
                    </span>
                    <span className="mono shrink-0 text-sm" style={{ color: slice.color }}>
                      {slice.pct}%
                    </span>
                  </div>
                  <p className={`mt-0.5 text-xs leading-relaxed text-ghost-500 ${zh}`}>
                    <T v={slice.note} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className={`mt-5 text-xs leading-relaxed text-ghost-300 ${zh}`}>
            <T
              v={{
                en: "Stars, planets, gas and people — everything we can see — are barely 5% of the cosmos. The other 95% is matter and energy we cannot yet name.",
                zh: "恒星、行星、气体与人类——我们能看见的一切——仅占宇宙的勉强5%。其余的95%，是我们尚无法命名的物质与能量。",
              }}
            />
          </p>
        </div>
      </div>

      {/* ---------- (3) cosmic objects cards ---------- */}
      <div className="mt-8">
        <div className="label-mono mb-4">
          <T v={{ en: "Matter at its densest", zh: "物质最致密之处" }} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COSMIC_OBJECTS.map((obj) => (
            <div
              key={obj.name.en}
              className="rounded-xl border border-ion-500/12 bg-void-800/50 p-4 transition hover:border-ion-500/35 hover:shadow-glow"
            >
              <div className={`display text-base text-ghost-50 ${zh}`}>
                <T v={obj.name} />
              </div>
              <div className="mono mt-1 text-xs text-cyan-300">
                <T v={obj.density} />
              </div>
              <p className={`mt-2 text-xs leading-relaxed text-ghost-500 ${zh}`}>
                <T v={obj.note} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
