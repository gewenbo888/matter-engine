"use client";

import { MATERIAL_AGES } from "./content";
import { T, useLang } from "./lang";

export default function MaterialsTimeline() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="relative">
      <p className={`max-w-2xl text-sm leading-relaxed text-ghost-300 ${zh}`}>
        <T
          v={{
            en: "A civilization's power is, to a first approximation, its control over matter. We name our ages after the materials we learned to shape.",
            zh: "粗略地说，一个文明的力量正是它对物质的掌控。我们以学会塑造的材料，命名自己的时代。",
          }}
        />
      </p>

      {/* horizontal progression: scroll-snap on mobile, full row on desktop */}
      <div className="relative mt-10 -mx-1 overflow-x-auto pb-4 [scrollbar-width:thin]">
        <div className="relative flex min-w-max snap-x snap-mandatory gap-0 px-1 md:min-w-0 md:grid md:grid-cols-8 md:gap-0">
          {/* connecting track tinted along the accents */}
          <div
            className="pointer-events-none absolute top-[26px] right-6 left-6 h-[3px] rounded-full"
            style={{
              background: `linear-gradient(90deg, ${MATERIAL_AGES.map(
                (a) => a.accent
              ).join(", ")})`,
              boxShadow: "0 0 18px rgba(59,135,255,0.35)",
            }}
          />

          {MATERIAL_AGES.map((a, i) => (
            <div
              key={i}
              className="rise-in relative flex w-[16rem] shrink-0 snap-start flex-col px-3 md:w-auto"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* node on the track */}
              <div className="relative mb-4 flex h-[52px] items-center justify-center">
                <span
                  className="relative z-10 grid h-[22px] w-[22px] place-items-center rounded-full"
                  style={{
                    background: "#070b14",
                    border: `2px solid ${a.accent}`,
                    boxShadow: `0 0 16px ${a.accent}`,
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full pulse"
                    style={{ background: a.accent }}
                  />
                </span>
              </div>

              <div
                className="holo h-full rounded-xl p-4"
                style={{ borderColor: `${a.accent}33` }}
              >
                <span className="mono text-[0.7rem] text-ghost-500">
                  {a.era[lang]}
                </span>
                <h4
                  className={`display mt-1 text-xl leading-tight ${zh}`}
                  style={{ color: a.accent }}
                >
                  <T v={a.name} />
                </h4>
                <p
                  className={`mt-2.5 text-[0.82rem] leading-relaxed text-ghost-300 ${zh}`}
                >
                  <T v={a.impact} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
