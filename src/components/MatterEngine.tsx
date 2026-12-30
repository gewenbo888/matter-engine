"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";

import CosmicField from "./CosmicField";
import MatterTimeline from "./MatterTimeline";
import ScaleZoom from "./ScaleZoom";
import QuantumField from "./QuantumField";
import PhaseEngine from "./PhaseEngine";
import EnergyMatter from "./EnergyMatter";
import InfoReality from "./InfoReality";
import LifeLadder from "./LifeLadder";
import MaterialsTimeline from "./MaterialsTimeline";
import CosmicWeb from "./CosmicWeb";
import MatterComplexity from "./MatterComplexity";

const VIS: Record<string, ReactNode> = {
  history: <MatterTimeline />,
  atom: <ScaleZoom />,
  quantum: <QuantumField />,
  states: <PhaseEngine />,
  energy: <EnergyMatter />,
  information: <InfoReality />,
  life: <LifeLadder />,
  materials: <MaterialsTimeline />,
  cosmos: <CosmicWeb />,
  future: <FuturesGrid />,
};

function Logo() {
  // an atom glyph: nucleus + three crossing orbital ellipses
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8">
      <g fill="none" stroke="#5aa2ff" strokeWidth="1.2" opacity="0.85">
        <ellipse cx="16" cy="16" rx="13" ry="5.2" />
        <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="13" ry="5.2" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="3" fill="#9bf0fb" />
      <circle cx="29" cy="16" r="1.6" fill="#22d3ee" />
      <circle cx="9" cy="6.5" r="1.6" fill="#9b5cff" />
      <circle cx="9" cy="25.5" r="1.6" fill="#9b5cff" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ion-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <Logo />
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Matter Engine</div>
          <div className="zh text-[0.6rem] text-ghost-500">物质引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-500 xl:flex">
        <a href="#history" className="hover:text-ion-400">History</a>
        <a href="#atom" className="hover:text-ion-400">Particles</a>
        <a href="#quantum" className="hover:text-ion-400">Quantum</a>
        <a href="#states" className="hover:text-ion-400">States</a>
        <a href="#energy" className="hover:text-ion-400">Energy</a>
        <a href="#information" className="hover:text-ion-400">Information</a>
        <a href="#cosmos" className="hover:text-ion-400">Cosmos</a>
        <a href="#future" className="hover:text-ion-400">Future</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-cyan-400 hover:text-ion-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><CosmicField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of matter</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500">
          EN · 中文 · atoms → fields → states → energy → information → cosmos
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          Matter <span className="ion-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">物质引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "What is everything made of? For three thousand years the answer kept dissolving — from solid stuff, to atoms, to fields, to probability, to information. The deeper we look, the less matter resembles a substance and the more it resembles structure: organized energy, held together by laws.",
            zh: "万物由什么构成？三千年来，这个答案不断地消融——从坚实的「东西」，到原子，到场，到概率，到信息。我们看得越深，物质就越不像一种实体，而越像一种结构：被法则维系着的、有组织的能量。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Matter may not be a static substance. It may be organized structure — energy, probability, and information — emerging from deeper laws that govern reality itself.",
              zh: "物质，也许并非一种静止的实体。它也许是有组织的结构——能量、概率与信息——从支配实在本身的更深法则中涌现而出。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-500">
          <span>10 systems · 十大系统</span>
          <span>scale zoom · phase engine · quantum field</span>
          <span>particles · cosmos · information</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-ion-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-cyan-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-ion opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 10 : future matter ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Open questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-plasma-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-cyan-400/80"><T v={q.lens} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-ion-500/12 bg-void-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-cyan-400/70 ticker inline-block">
          {(lang === "zh"
            ? "原子 · 夸克 · 量子场 · 叠加 · 纠缠 · 真空能 · 等离子体 · 玻色–爱因斯坦凝聚 · E=mc² · 聚变 · 反物质 · 熵 · 全息原理 · 暗物质 · 暗能量 · 石墨烯 · 超材料 · "
            : "ATOMS · QUARKS · QUANTUM FIELDS · SUPERPOSITION · ENTANGLEMENT · VACUUM ENERGY · PLASMA · BOSE–EINSTEIN CONDENSATE · E=mc² · FUSION · ANTIMATTER · ENTROPY · HOLOGRAPHIC PRINCIPLE · DARK MATTER · DARK ENERGY · GRAPHENE · METAMATERIALS · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* Meta-model */}
      <section id="model" className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The anatomy of complex matter", zh: "复杂物质的解剖" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "A crystal, a star, and a brain are built from the same particles. What separates them is not their ingredients but their organization. Score any piece of matter on seven terms — energy, information, stability, networks, emergence, entropy, hierarchy — and its character appears as a shape.",
              zh: "一块晶体、一颗恒星、一个大脑，由相同的粒子构成。把它们区分开的，不是配料，而是组织方式。在七个项上为任何一团物质打分——能量、信息、稳定、网络、涌现、熵、层级——它的性格，便显形为一个形状。",
            }} />
          </p>
          <div className="mt-12"><MatterComplexity /></div>
        </div>
      </section>

      {/* Open questions */}
      <section id="questions" className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Open questions · 悬而未决</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "What we still cannot answer", zh: "我们仍无法回答的" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The most-tested theory in science still leaves the largest questions open. These are not gaps in popular understanding — they are live frontiers where physics itself does not yet know the answer.",
              zh: "科学中检验得最彻底的理论，仍把最大的问题留作敞开。这些并非大众理解上的空白——它们是活生生的前沿，连物理学自身，也尚不知道答案。",
            }} />
          </p>
          <div className="mt-12"><QuestionsGrid /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ion-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "Matter is a verb pretending to be a noun.", zh: "物质，是一个假扮成名词的动词。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "We began by asking what the world is made of and expected to find smaller and smaller pieces of stuff. Instead we found process: fields that ripple into particles, energy that freezes into mass, information written on the edges of space. The deeper we look, the more reality resembles dynamic structure rather than static substance — and intelligence is now learning to author that structure, atom by atom.",
              zh: "我们以「世界由什么构成」开篇，本以为会找到越来越小的「东西」的碎片。我们找到的，却是过程：涟漪成粒子的场，冻结为质量的能量，写在空间边缘的信息。我们看得越深，实在就越像一种动态的结构，而非静止的实体——而智能，如今正学着去书写那结构，逐个原子地。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-plasma-500/25 bg-void-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-500">
              <T v={{
                en: "An educational synthesis of physics, chemistry, cosmology, and the philosophy of science. Simulations are illustrative simplifications, not exact replicas of nature. Open questions are stated as open.",
                zh: "一份融合物理、化学、宇宙学与科学哲学的教育性综述。文中的模拟为示意性的简化，并非自然的精确复刻。悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-ion" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-cyan-400/70">
            Matter Engine · 物质引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section className="border-t border-ion-500/12 bg-void-900/60 px-6 py-12 md:px-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-plasma-500/25 bg-void-950/90 p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300">
            <T v={{ en: "SOVEREIGN AI ARSENAL · PSYVERSE MONETIZATION", zh: "现实主权 · 硅基造币与开源工具栈" }} />
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-ghost-50">
            <T v={{ en: "Build Self-Hosted Infrastructure Beyond Static Matter", zh: "从物理基座到自托管 AI 营收基础设施" }} />
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <a href="https://psyverse.fun/pay?src=matter-engine&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-plasma-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=matter-engine&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-cyan-400/40 p-4 transition hover:border-cyan-300">
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300"><T v={{ en: "LOW-FRICTION ENTRY · $9 STARTER", zh: "低门槛体验 · $9 入门版" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "$9 Top-5 Starter Pack →", zh: "$9 核心 5 件套体验版 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=matter-engine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-plasma-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "ALL-108-KIT · $59 VS $2,252", zh: "108 件套合辑 · $59 对比 $2,252" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Sovereign AI Hub (110 Tools · 108 Kits) →", zh: "Sovereign AI Hub（110 工具 · 108 源码包）→" }} /></div>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs text-ghost-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=matter-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Browse 110 Live x402 APIs ↗", zh: "浏览 110 款在线工具 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=matter-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://psyverse.fun/payment?src=matter-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-ion-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Matter Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">物质引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-500">
              <T v={{ en: "The nature of matter, energy, information, reality, and the structure of the universe.", zh: "物质、能量、信息、实在，以及宇宙之结构的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-ion-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://beyond-tech.psyverse.fun" className="hover:text-ion-300">Beyond Technology · 技术之上</a></li>
              <li><a href="https://reality-stack.psyverse.fun" className="hover:text-ion-300">Reality Stack · 实在之层</a></li>
              <li><a href="https://ai-genesis.psyverse.fun" className="hover:text-ion-300">AI Genesis · AI 创世</a></li>
              <li><a href="https://electric-civilization.psyverse.fun" className="hover:text-ion-300">Electric Civilization · 电力文明</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-cyan-400 hover:text-ion-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-ion" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function MatterEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
