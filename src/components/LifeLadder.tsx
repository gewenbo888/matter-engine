"use client";

import { LIFE_LADDER } from "./content";
import { T, useLang } from "./lang";

export default function LifeLadder() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";
  const n = LIFE_LADDER.length;

  return (
    <div className="relative">
      <p className={`max-w-2xl text-sm leading-relaxed text-ghost-300 ${zh}`}>
        <T
          v={{
            en: "Matter self-organizing, level by level, into mind. Each rung has properties its parts alone do not.",
            zh: "物质逐级自我组织，最终成为心智。每一级都拥有其部件本身所不具备的性质。",
          }}
        />
      </p>

      {/* ascending ladder — each rung higher / more indented */}
      <ol className="relative mt-10 flex flex-col-reverse gap-3">
        {LIFE_LADDER.map((rung, i) => {
          // i=0 is the base (bottom of the column-reverse stack); indent grows with i
          const indent = (i / (n - 1)) * 100; // 0 -> 100 (% of indent budget)
          return (
            <li
              key={i}
              className="rise-in relative"
              style={{
                animationDelay: `${(n - i) * 0.06}s`,
                marginLeft: `clamp(0px, ${indent * 0.42}%, ${indent * 0.55}%)`,
              }}
            >
              {/* upward-flowing connector to the next (higher) rung */}
              {i < n - 1 && (
                <span
                  className="pointer-events-none absolute left-[18px] -top-[18px] flex h-[18px] w-px items-start justify-center"
                  style={{
                    background: `linear-gradient(180deg, ${LIFE_LADDER[i + 1].accent}, ${rung.accent})`,
                  }}
                  aria-hidden
                >
                  <span
                    className="absolute -top-[1px] -left-[3px] h-0 w-0"
                    style={{
                      borderLeft: "3.5px solid transparent",
                      borderRight: "3.5px solid transparent",
                      borderBottom: `5px solid ${LIFE_LADDER[i + 1].accent}`,
                    }}
                  />
                </span>
              )}

              <div
                className="holo flex items-start gap-4 rounded-xl p-4 md:p-5"
                style={{ borderColor: `${rung.accent}40` }}
              >
                {/* level badge */}
                <span
                  className="mono mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-bold"
                  style={{
                    color: rung.accent,
                    background: `${rung.accent}1a`,
                    border: `1px solid ${rung.accent}55`,
                    boxShadow: `0 0 14px ${rung.accent}33`,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <h4
                      className={`display text-lg leading-tight ${zh}`}
                      style={{ color: rung.accent }}
                    >
                      <T v={rung.level} />
                    </h4>
                    <span className={`text-sm text-ghost-200 ${zh}`}>
                      <T v={rung.name} />
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-[0.82rem] leading-relaxed text-ghost-300 ${zh}`}
                  >
                    <span className="label-mono mr-1.5 align-middle">
                      <T v={{ en: "emerges:", zh: "涌现：" }} />
                    </span>
                    <T v={rung.emergent} />
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
