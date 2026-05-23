"use client";

import { MATTER_TIMELINE, WAVE_LABEL, CIV_MODELS } from "./content";
import { T, useLang } from "./lang";
import type { MatterEra } from "./content";

const WAVE_COLOR: Record<MatterEra["wave"], string> = {
  ancient: "#9fb1d2",
  atomic: "#5aa2ff",
  chemistry: "#22d3ee",
  field: "#ff8a3d",
  quantum: "#9b5cff",
  cosmos: "#5ce4f5",
};

const WAVE_ORDER: MatterEra["wave"][] = [
  "ancient",
  "atomic",
  "chemistry",
  "field",
  "quantum",
  "cosmos",
];

export default function MatterTimeline() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="relative">
      {/* (a) wave legend */}
      <div className="flex flex-wrap items-center gap-2.5">
        {WAVE_ORDER.map((w) => (
          <span
            key={w}
            className="flex items-center gap-2 rounded-full border border-ghost-700/40 bg-void-800/60 px-3 py-1 text-[0.7rem]"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                background: WAVE_COLOR[w],
                boxShadow: `0 0 10px ${WAVE_COLOR[w]}`,
              }}
            />
            <T v={WAVE_LABEL[w]} className="text-ghost-200" />
          </span>
        ))}
      </div>

      {/* (b) vertical timeline */}
      <ol className="relative mt-12">
        {/* central / left rail */}
        <span
          className="pointer-events-none absolute top-0 bottom-0 left-[11px] w-px md:left-1/2 md:-translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(90,162,255,0.5) 8%, rgba(155,92,255,0.5) 92%, transparent)",
          }}
        />
        {MATTER_TIMELINE.map((era, i) => {
          const c = WAVE_COLOR[era.wave];
          const right = i % 2 === 1; // alternate sides on desktop
          return (
            <li
              key={i}
              className="rise-in relative mb-9 pl-9 md:mb-12 md:w-1/2 md:pl-0"
              style={{
                animationDelay: `${i * 0.05}s`,
                ...(right
                  ? { marginLeft: "50%" }
                  : { marginRight: "50%" }),
              }}
            >
              {/* node */}
              <span
                className="absolute top-1 left-0 z-10 grid h-[23px] w-[23px] place-items-center rounded-full md:left-auto"
                style={{
                  background: "#070b14",
                  border: `2px solid ${c}`,
                  boxShadow: `0 0 16px ${c}`,
                  ...(right
                    ? { left: "-11.5px" }
                    : {}),
                }}
              >
                <span
                  className="h-2 w-2 rounded-full pulse"
                  style={{ background: c }}
                />
              </span>
              {/* node anchor for left-side desktop (mirrors to the rail) */}
              <span
                className="absolute top-1 z-10 hidden h-[23px] w-[23px] place-items-center rounded-full md:grid"
                style={{
                  right: right ? "auto" : "-11.5px",
                  left: right ? "-11.5px" : "auto",
                  background: "#070b14",
                  border: `2px solid ${c}`,
                  boxShadow: `0 0 16px ${c}`,
                }}
                aria-hidden
              >
                <span
                  className="h-2 w-2 rounded-full pulse"
                  style={{ background: c }}
                />
              </span>

              <div
                className={`holo rounded-xl p-4 md:p-5 ${right ? "md:ml-9" : "md:mr-9"}`}
                style={{ borderColor: `${c}33` }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="mono text-[0.78rem]" style={{ color: c }}>
                    {era.year[lang]}
                  </span>
                  <span
                    className="label-mono"
                    style={{ color: c, letterSpacing: "0.18em" }}
                  >
                    <T v={WAVE_LABEL[era.wave]} />
                  </span>
                </div>
                <h4 className={`display mt-1.5 text-lg text-ghost-50 ${zh}`}>
                  <T v={era.title} />
                </h4>
                <p className={`mt-1.5 text-sm leading-relaxed text-ghost-300 ${zh}`}>
                  <T v={era.note} />
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* (c) how civilizations modeled matter */}
      <div className="mt-16">
        <div className="rule-ion mb-6 h-px w-full" />
        <p className="label-mono mb-1">
          <T v={{ en: "Models of reality", zh: "实在的模型" }} />
        </p>
        <h3 className={`display text-xl text-ghost-50 md:text-2xl ${zh}`}>
          <T
            v={{
              en: "How civilizations modeled matter",
              zh: "文明如何为物质建模",
            }}
          />
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CIV_MODELS.map((m, i) => (
            <div
              key={i}
              className="holo rise-in flex flex-col rounded-xl p-5"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className={`display text-base text-ghost-100 ${zh}`}>
                <T v={m.culture} />
              </span>
              <span className={`mt-1 text-sm font-medium cyan-text ${zh}`}>
                <T v={m.model} />
              </span>
              <p className={`mt-3 text-sm leading-relaxed text-ghost-300 ${zh}`}>
                <T v={m.insight} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
