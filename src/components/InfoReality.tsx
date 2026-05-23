"use client";

import { INFO_THEORIES } from "./content";
import { T, useLang } from "./lang";

const DOTS = [0, 1, 2, 3, 4, 5];
const BITS = ["1", "0", "1", "1", "0", "1"];

export default function InfoReality() {
  const { lang } = useLang();
  const zh = lang === "zh" ? "zh" : "";

  return (
    <div className="relative">
      {/* (a) matter <-> information motif */}
      <style jsx>{`
        @keyframes morphParticle {
          0%,
          38% {
            opacity: 1;
            transform: scale(1);
          }
          62%,
          100% {
            opacity: 0;
            transform: scale(0.35);
          }
        }
        @keyframes morphBit {
          0%,
          38% {
            opacity: 0;
            transform: translateY(4px) scale(0.7);
          }
          62%,
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes streamPulse {
          0%,
          100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.9;
          }
        }
        .mp {
          animation: morphParticle 4.6s ease-in-out infinite;
        }
        .mb {
          animation: morphBit 4.6s ease-in-out infinite;
        }
        .stream {
          animation: streamPulse 4.6s ease-in-out infinite;
        }
      `}</style>

      <div className="holo flex items-center justify-center gap-4 rounded-xl px-4 py-7 md:gap-8 md:px-8">
        {/* glowing particles */}
        <div className="flex items-center gap-2 md:gap-3">
          {DOTS.map((d) => (
            <span
              key={d}
              className="mp inline-block h-3 w-3 rounded-full md:h-3.5 md:w-3.5"
              style={{
                background: "#5aa2ff",
                boxShadow: "0 0 14px #5aa2ff, 0 0 4px #9bf0fb",
                animationDelay: `${d * 0.12}s`,
              }}
            />
          ))}
        </div>

        {/* transformation stream */}
        <div className="flex flex-col items-center">
          <span className="label-mono mb-1 whitespace-nowrap">
            <T v={{ en: "matter ⇌ information", zh: "物质 ⇌ 信息" }} />
          </span>
          <span
            className="stream block h-[2px] w-16 rounded-full md:w-28"
            style={{
              background:
                "linear-gradient(90deg, #5aa2ff, #22d3ee, #9b5cff)",
            }}
          />
        </div>

        {/* binary digits */}
        <div className="mono flex items-center gap-1.5 text-lg md:gap-2 md:text-xl">
          {BITS.map((b, d) => (
            <span
              key={d}
              className="mb inline-block"
              style={{
                color: "#5ce4f5",
                textShadow: "0 0 12px rgba(34,211,238,0.7)",
                animationDelay: `${d * 0.12}s`,
              }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <p
        className={`mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-ghost-300 ${zh}`}
      >
        <T
          v={{
            en: "Matter and information may be two views of the same thing — and reality may, at bottom, compute.",
            zh: "物质与信息，也许是同一事物的两个侧面——而实在，在最底层，或许就是计算。",
          }}
        />
      </p>

      {/* (b) theory cards, established -> speculative */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INFO_THEORIES.map((theory, i) => (
          <div
            key={i}
            className="holo rise-in flex flex-col rounded-xl p-5"
            style={{
              animationDelay: `${i * 0.06}s`,
              borderColor: `${theory.accent}33`,
            }}
          >
            <h4
              className={`display text-base leading-tight ${zh}`}
              style={{ color: theory.accent }}
            >
              <T v={theory.name} />
            </h4>
            <p
              className={`mt-2.5 flex-1 text-sm leading-relaxed text-ghost-300 ${zh}`}
            >
              <T v={theory.claim} />
            </p>
            <span
              className="mono mt-4 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[0.62rem] tracking-wide"
              style={{
                color: theory.accent,
                background: `${theory.accent}14`,
                border: `1px solid ${theory.accent}44`,
              }}
            >
              <T v={theory.status} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
