"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { CPLX_AXES, CPLX_SYSTEMS } from "./content";

/* radar geometry */
const R = 130; // radius
const CX = 170;
const CY = 160;
const N = CPLX_AXES.length; // 7 axes

function pt(axisIndex: number, value: number) {
  // value 0..100 -> 0..R, start at top, clockwise
  const ang = -Math.PI / 2 + (axisIndex * 2 * Math.PI) / N;
  const r = (value / 100) * R;
  return [CX + r * Math.cos(ang), CY + r * Math.sin(ang)];
}

function polygon(scores: number[]) {
  return scores.map((v, i) => pt(i, v).join(",")).join(" ");
}

export default function MatterComplexity() {
  const { lang } = useLang();
  // which systems are visible
  const [active, setActive] = useState<boolean[]>(CPLX_SYSTEMS.map((_, i) => i === 3 || i === 4)); // cell + brain on by default
  const toggle = (i: number) =>
    setActive((a) => a.map((v, k) => (k === i ? !v : v)));

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-lg text-ghost-50 md:text-xl">
          {lang === "zh" ? "物质复杂度" : "Matter Complexity"}
        </span>
        <span className="display text-lg text-ion-400 md:text-xl">=</span>
        {CPLX_AXES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span
              className="grid h-9 w-9 place-items-center rounded-md border border-ion-500/30 bg-void-900 mono text-ion-300"
              title={c.name[lang]}
            >
              {c.sym}
            </span>
            {i < CPLX_AXES.length - 1 && <span className="ion-text display text-base">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-500">
        <T
          v={{
            en: "A working definition: how complex a piece of matter is depends not on what it is made of — every system here shares the same particles — but on how its energy, information, and structure are organized. Toggle systems to compare their profiles.",
            zh: "一个可操作的定义：一团物质有多复杂，不取决于它由什么构成——这里的每个系统都共享相同的粒子——而取决于它的能量、信息与结构如何被组织。点选系统，比较它们的剖面。",
          }}
        />
      </p>

      <div className="mt-7 h-px rule-ion opacity-50" />

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-center">
        {/* radar */}
        <div className="mx-auto w-full max-w-[360px]">
          <svg viewBox="0 0 340 320" className="w-full">
            {/* rings */}
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <polygon
                key={f}
                points={CPLX_AXES.map((_, i) => pt(i, f * 100).join(",")).join(" ")}
                fill="none"
                stroke="rgba(140,192,255,0.10)"
                strokeWidth={1}
              />
            ))}
            {/* spokes + axis labels */}
            {CPLX_AXES.map((ax, i) => {
              const [x, y] = pt(i, 100);
              const [lx, ly] = pt(i, 118);
              return (
                <g key={ax.sym}>
                  <line x1={CX} y1={CY} x2={x} y2={y} stroke="rgba(140,192,255,0.12)" strokeWidth={1} />
                  <text
                    x={lx}
                    y={ly}
                    fill="#6b7c9c"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    textAnchor={lx > CX + 6 ? "start" : lx < CX - 6 ? "end" : "middle"}
                    dominantBaseline="middle"
                  >
                    {ax.sym}
                  </text>
                </g>
              );
            })}
            {/* system polygons */}
            {CPLX_SYSTEMS.map((s, i) =>
              active[i] ? (
                <g key={i} className="lang-fade">
                  <polygon
                    points={polygon(s.scores)}
                    fill={s.color + "22"}
                    stroke={s.color}
                    strokeWidth={1.8}
                    style={{ filter: `drop-shadow(0 0 6px ${s.color}66)` }}
                  />
                  {s.scores.map((v, k) => {
                    const [px, py] = pt(k, v);
                    return <circle key={k} cx={px} cy={py} r={2.2} fill={s.color} />;
                  })}
                </g>
              ) : null
            )}
          </svg>
        </div>

        {/* controls + axis legend */}
        <div>
          {/* system toggles */}
          <div className="flex flex-wrap gap-2">
            {CPLX_SYSTEMS.map((s, i) => (
              <button
                key={i}
                onClick={() => toggle(i)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                  active[i]
                    ? "border-transparent text-ghost-50"
                    : "border-ion-500/20 text-ghost-500 hover:text-ghost-200"
                } ${lang === "zh" ? "zh" : ""}`}
                style={active[i] ? { background: s.color + "22", borderColor: s.color + "88" } : {}}
              >
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
                <T v={s.name} />
              </button>
            ))}
          </div>

          {/* axis glossary */}
          <div className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {CPLX_AXES.map((ax) => (
              <div key={ax.sym} className="flex items-start gap-2.5">
                <span className="mono mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-ion-500/30 text-[0.6rem] text-ion-300">
                  {ax.sym}
                </span>
                <div>
                  <div className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}>
                    <T v={ax.name} />
                  </div>
                  <div className="text-[0.68rem] leading-snug text-ghost-500">
                    <T v={ax.gloss} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
