import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS — section headers
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "history",
    title: { en: "The History of Matter", zh: "物质观念史" },
    sub: { en: "How civilizations re-imagined what the world is made of", zh: "文明如何一次次重想「世界由什么构成」" },
    body: {
      en: "Every culture asked the same question — what is everything made of? — and answered with the tools it had. Greeks split the world into atoms and void; China wove it from five interconverting phases; alchemists chased one substance hiding inside another. Each model was wrong in detail and right in spirit: matter has a hidden structure, and that structure can be known. The modern answer is stranger than any of them, and it was assembled the same way — by people staring at fire, metal, and starlight, refusing to accept the surface.",
      zh: "每一种文明都问过同一个问题——万物由什么构成？——并用各自手中的工具作答。希腊人把世界切分为原子与虚空；中国把它编织成五种相互转化的「行」；炼金术士追逐着藏在一种物质背后的另一种物质。每个模型在细节上都错了，在精神上却都对：物质有一种隐藏的结构，而这结构可以被认识。现代的答案比它们中任何一个都更离奇，而它的拼装方式却如出一辙——一群人凝视着火、金属与星光，拒绝接受表象。",
    },
  },
  {
    num: "02", id: "atom",
    title: { en: "Atoms & Particles", zh: "原子与粒子" },
    sub: { en: "Zoom from a hand to a quark — matter across thirty orders of magnitude", zh: "从一只手缩放到一个夸克——跨越三十个数量级的物质" },
    body: {
      en: "Pick up any object and keep dividing. You pass through cells, then molecules, then atoms — and the atom, once thought indivisible, opens into a near-empty cathedral: a dense nucleus a hundred-thousand times smaller than the electron cloud around it. Go deeper and protons dissolve into quarks bound by gluons. At the bottom there are no tiny balls at all, only a short list of fundamental particles — twelve matter particles, a handful of force-carriers, one Higgs — from which every solid thing is assembled.",
      zh: "拿起任何物体，不断地分割。你会穿过细胞，再穿过分子，再穿过原子——而原子，这个曾被认为不可再分之物，会敞开为一座近乎空旷的教堂：一个致密的原子核，比环绕它的电子云小上十万倍。再往深处，质子溶解为由胶子束缚的夸克。在最底层，根本没有什么微小的实心球，只有一张简短的基本粒子清单——十二种物质粒子、寥寥几种传递力的粒子、一个希格斯——一切坚实之物，都由它们装配而成。",
    },
  },
  {
    num: "03", id: "quantum",
    title: { en: "The Quantum Field", zh: "量子场" },
    sub: { en: "Particles as ripples — and the vacuum that is never empty", zh: "粒子作为涟漪——以及那永不空旷的真空" },
    body: {
      en: "The deepest layer is not made of particles but of fields — continuous quantum entities filling all of space. An electron is a localized ripple in the electron field; a photon, a ripple in the electromagnetic field. “Particle” is the name we give to a quantized excitation, the smallest unit of energy a field can hold. Before measurement these ripples are spread out as probability, can be in many states at once, and can be linked across any distance. Even the vacuum churns with fields borrowing energy and paying it back — empty space is the most crowded thing there is.",
      zh: "最深的那一层并非由粒子构成，而是由场构成——充满整个空间的、连续的量子实体。一个电子，是电子场中一道局域的涟漪；一个光子，是电磁场中的一道涟漪。「粒子」，不过是我们给「量子化激发」起的名字，是一个场所能容纳的最小能量单元。在被测量之前，这些涟漪以概率的形式弥散开来，可以同时处于许多状态，也可以跨越任意距离彼此相连。甚至真空本身也在翻腾——场不断地借出能量、再偿还回去——空旷的空间，恰是世上最拥挤之物。",
    },
  },
  {
    num: "04", id: "states",
    title: { en: "States of Matter", zh: "物质的状态" },
    sub: { en: "From ice to plasma to condensates — order tuned by temperature", zh: "从冰到等离子体到凝聚态——由温度调谐的秩序" },
    body: {
      en: "Solid, liquid, gas are only the states we meet at human temperatures. Heat a gas until its atoms shed electrons and you get plasma, the most common state in the universe. Cool atoms to a billionth of a degree above absolute zero and they merge into a single quantum wave — a Bose–Einstein condensate. Crush matter under a collapsed star and electrons resist by quantum pressure alone. Each state is the same particles choosing a different compromise between energy, which scatters, and interaction, which orders. Phase transitions are where matter abruptly changes its mind.",
      zh: "固态、液态、气态，只是我们在人类的温度区间里遇见的几种状态。把气体加热到原子开始脱落电子，你便得到等离子体——宇宙中最常见的状态。把原子冷却到绝对零度之上的十亿分之一度，它们会融合为单独一道量子波——玻色–爱因斯坦凝聚。在一颗坍缩恒星的挤压之下，电子仅凭量子压强便奋力抵抗。每一种状态，都是同样的粒子在「能量」（它使物质离散）与「相互作用」（它使物质有序）之间，选择了不同的妥协。而相变，正是物质骤然改变主意的那一刻。",
    },
  },
  {
    num: "05", id: "energy",
    title: { en: "Energy ↔ Matter", zh: "能量与物质" },
    sub: { en: "E = mc² — mass is frozen energy, and it can melt", zh: "E = mc²——质量是冻结的能量，而它能够融化" },
    body: {
      en: "Einstein’s equation says mass and energy are the same currency in two denominations, exchangeable at the rate c² — an enormous number. A gram of matter holds the energy of a small nuclear bomb. The Sun converts four million tonnes of mass into sunlight every second by fusing hydrogen. Particle accelerators run the trade in reverse, turning kinetic energy into showers of new particles. Matter and antimatter meeting annihilate completely into radiation. Most of the visible universe is powered by this single fact: that being and motion are interconvertible.",
      zh: "爱因斯坦的方程说，质量与能量是同一种货币的两种面额，以 c² 这个巨大的汇率彼此兑换。一克物质，蕴藏着一枚小型核弹的能量。太阳通过聚变氢，每一秒把四百万吨质量转化为阳光。粒子加速器则把这桩交易反向运行，将动能变成喷涌而出的新粒子。物质与反物质相遇，会彻底湮灭为辐射。可见宇宙的绝大部分，都由这一个事实驱动着：存在与运动，可以相互转化。",
    },
  },
  {
    num: "06", id: "information",
    title: { en: "Information & Reality", zh: "信息与实在" },
    sub: { en: "Is the universe, at bottom, made of bits?", zh: "宇宙的最底层，是否由比特构成？" },
    body: {
      en: "A surprising thread runs through modern physics: matter and information may be the same thing seen from two sides. Erasing one bit must release a precise minimum of heat — information is physical. A black hole’s entropy is written on its surface area, not its volume, hinting that a region of space can hold only so many bits. Some physicists take the next step: perhaps reality is fundamentally computational, the world a process rather than a stuff. Whether or not the universe “is” a computer, it obeys the laws of computation — and that is no longer a metaphor.",
      zh: "一条出人意料的线索贯穿着现代物理：物质与信息，也许是同一事物的两个侧面。抹除一个比特，必须释放一份精确的最小热量——信息是物理的。一个黑洞的熵，写在它的表面积上，而非它的体积上，这暗示着一片空间至多只能容纳那么多比特。一些物理学家迈出了下一步：也许实在从根本上是计算性的，世界是一个过程，而非一种材料。无论宇宙是否「就是」一台计算机，它都遵守着计算的法则——而这，已不再只是一个隐喻。",
    },
  },
  {
    num: "07", id: "life",
    title: { en: "Life & Biological Matter", zh: "生命与生物物质" },
    sub: { en: "The same atoms — arranged so they fight entropy and copy themselves", zh: "同样的原子——只是被排列得能对抗熵、并复制自身" },
    body: {
      en: "A bacterium and a rock are built from the same elements; the difference is organization. Life is matter that has learned to maintain itself far from equilibrium, extracting order from its surroundings and exporting disorder as heat. It stores its own blueprint in a molecule, copies that blueprint with errors, and lets selection keep the errors that work. Climb the ladder — atoms, proteins, cells, tissues, brains — and at each rung new properties appear that the parts alone do not have. Mind may be the highest known rung: matter that models the world, including itself.",
      zh: "一个细菌与一块石头，由相同的元素构成；差别在于组织方式。生命，是学会了维持自身、远离平衡的物质——它从周遭汲取秩序，又把无序作为热量排放出去。它把自己的蓝图存储在一个分子里，带着错误复制这份蓝图，再让自然选择保留那些恰好奏效的错误。沿着这架阶梯向上攀爬——原子、蛋白质、细胞、组织、大脑——每一级都会出现部件本身所不具备的新性质。心智，也许是已知的最高一级：能够为世界建模、并把自身也纳入模型之中的物质。",
    },
  },
  {
    num: "08", id: "materials",
    title: { en: "Materials & Civilization", zh: "材料与文明" },
    sub: { en: "We name our ages after the stuff we learned to shape", zh: "我们以学会塑造的材料，命名自己的时代" },
    body: {
      en: "History’s chapters are named after materials — Stone, Bronze, Iron — because mastering a substance rewrites what a society can do. Steel built railways and skyscrapers; concrete poured the modern city; purified silicon, doped a few atoms in a million, became the substrate of all computation. A civilization’s power is, to a first approximation, its control over matter: which atoms it can arrange, how precisely, and at what scale. The newest materials — graphene, metamaterials, two-dimensional crystals — are designed atom by atom for properties nature never bothered to make.",
      zh: "历史的篇章以材料命名——石器、青铜、铁器——因为掌握一种物质，会重写一个社会能做什么。钢铁建起了铁路与摩天楼；混凝土浇筑出现代的城市；被提纯的硅，每百万个原子里掺入几个杂质，便成了一切计算的衬底。粗略地说，一个文明的力量，正是它对物质的掌控：它能排列哪些原子、精确到何种程度、又在多大的尺度上。而最新的材料——石墨烯、超材料、二维晶体——则是逐个原子地被设计出来，只为获得自然从未费心去造的性质。",
    },
  },
  {
    num: "09", id: "cosmos",
    title: { en: "Dark Matter & Cosmic Structure", zh: "暗物质与宇宙结构" },
    sub: { en: "Everything we can see is five percent of what is there", zh: "我们能看见的一切，只是存在之物的百分之五" },
    body: {
      en: "Weigh the universe and the books do not balance. Galaxies spin too fast to hold together on their visible mass alone; something unseen — dark matter — supplies the missing gravity, scaffolding a vast cosmic web of filaments and voids. Stranger still, the expansion of space is accelerating, driven by a dark energy that fills even empty vacuum. Add it up and the atoms of stars, planets, and people make up barely five percent of the cosmos. The matter we have spent millennia decoding is a luminous trace on the surface of something we cannot yet name.",
      zh: "为宇宙称重，账目却对不上。星系自转得太快，仅凭它们可见的质量根本无法维系——某种看不见之物，暗物质，提供了缺失的引力，为一张由纤维与空洞构成的、广袤的宇宙网络搭起了脚手架。更离奇的是，空间的膨胀正在加速，被一种连真空也填满的暗能量推动着。把账算齐：恒星、行星与人类的原子，仅占宇宙的勉强百分之五。我们花了千年去破译的物质，不过是某种我们尚无法命名之物，其表面一道发光的痕迹。",
    },
  },
  {
    num: "10", id: "future",
    title: { en: "Future Matter", zh: "未来的物质" },
    sub: { en: "When intelligence learns to program substance itself", zh: "当智能学会为物质本身编程" },
    body: {
      en: "For most of history we found materials; increasingly, we author them. Nanotechnology aims to place atoms the way a printer places ink. Metamaterials bend light around objects with structure rather than chemistry. Quantum computers turn the strangeness of superposition into raw computational power. Programmable matter promises objects that change shape and property on command. The arc is unmistakable: matter is becoming a medium for design, and intelligence — biological or artificial — is becoming the author. The final question is how far that authorship extends.",
      zh: "在历史的大部分时间里，我们「发现」材料；而越来越多地，我们「书写」材料。纳米技术意图像打印机摆放墨点那样摆放原子。超材料用结构而非化学，让光绕过物体。量子计算机，把叠加态的离奇，转化为纯粹的计算力。可编程物质，则许诺出一类能按指令改变形状与性质的物体。这条弧线清晰无误：物质，正在成为一种用于设计的媒介；而智能——无论生物的还是人工的——正在成为那位作者。最后的问题是：这份作者权，究竟能延伸到多远。",
    },
  },
];

/* ============================================================
   SECTION 1 — HISTORY OF MATTER (timeline + civilization models)
   ============================================================ */
export type MatterEra = {
  year: Bi; title: Bi; note: Bi;
  wave: "ancient" | "atomic" | "chemistry" | "field" | "quantum" | "cosmos";
};
export const MATTER_TIMELINE: MatterEra[] = [
  { year: { en: "~600 BCE", zh: "约公元前600" }, title: { en: "Four elements", zh: "四元素说" }, note: { en: "Empedocles: earth, water, air, fire — matter as mixtures of qualities.", zh: "恩培多克勒：土、水、气、火——物质即性质的混合。" }, wave: "ancient" },
  { year: { en: "~450 BCE", zh: "约公元前450" }, title: { en: "Greek atomism", zh: "希腊原子论" }, note: { en: "Democritus: everything is indivisible atoms moving in empty void.", zh: "德谟克利特：万物皆为不可分的原子，在虚空中运动。" }, wave: "ancient" },
  { year: { en: "~350 BCE", zh: "约公元前350" }, title: { en: "Wu Xing · five phases", zh: "五行说" }, note: { en: "China: wood, fire, earth, metal, water in cycles of generation and conquest.", zh: "中国：木、火、土、金、水，在相生相克的循环中流转。" }, wave: "ancient" },
  { year: { en: "8th–17th c.", zh: "8–17世纪" }, title: { en: "Alchemy", zh: "炼金术" }, note: { en: "Transmutation, purification, the search for one substance within another.", zh: "嬗变、提纯，在一种物质中寻找另一种物质。" }, wave: "ancient" },
  { year: { en: "1789", zh: "1789" }, title: { en: "Lavoisier & elements", zh: "拉瓦锡与元素" }, note: { en: "Conservation of mass; chemistry becomes quantitative. Matter is counted.", zh: "质量守恒；化学成为定量科学。物质开始被称量。" }, wave: "chemistry" },
  { year: { en: "1808", zh: "1808" }, title: { en: "Dalton’s atomic theory", zh: "道尔顿原子论" }, note: { en: "Elements are atoms with fixed weights, combining in whole-number ratios.", zh: "元素是有固定质量的原子，以整数比结合。" }, wave: "atomic" },
  { year: { en: "1869", zh: "1869" }, title: { en: "Periodic table", zh: "元素周期表" }, note: { en: "Mendeleev orders the elements — and predicts ones not yet found.", zh: "门捷列夫为元素排序——并预言了尚未发现的元素。" }, wave: "chemistry" },
  { year: { en: "1897", zh: "1897" }, title: { en: "The electron", zh: "电子" }, note: { en: "Thomson finds a particle smaller than the atom. The atom splits open.", zh: "汤姆孙发现比原子更小的粒子。原子被劈开。" }, wave: "atomic" },
  { year: { en: "1911", zh: "1911" }, title: { en: "Nuclear atom", zh: "核式原子" }, note: { en: "Rutherford: atoms are mostly empty, with a tiny dense nucleus.", zh: "卢瑟福：原子几乎是空的，中心有一个微小而致密的核。" }, wave: "atomic" },
  { year: { en: "1905", zh: "1905" }, title: { en: "E = mc²", zh: "E = mc²" }, note: { en: "Einstein: mass is a form of energy. The two become one ledger.", zh: "爱因斯坦：质量是能量的一种形式。二者归于同一本账。" }, wave: "field" },
  { year: { en: "1925–27", zh: "1925–27" }, title: { en: "Quantum mechanics", zh: "量子力学" }, note: { en: "Heisenberg & Schrödinger: matter is probability, not certainty.", zh: "海森堡与薛定谔：物质是概率，而非确定。" }, wave: "quantum" },
  { year: { en: "1928", zh: "1928" }, title: { en: "Antimatter predicted", zh: "反物质的预言" }, note: { en: "Dirac’s equation demands a mirror twin for every particle.", zh: "狄拉克的方程，要求每个粒子都有一个镜像的孪生。" }, wave: "quantum" },
  { year: { en: "1948", zh: "1948" }, title: { en: "Quantum field theory", zh: "量子场论" }, note: { en: "Particles become excitations of fields. QED predicts to 12 digits.", zh: "粒子成为场的激发。量子电动力学，预言精确到十二位。" }, wave: "field" },
  { year: { en: "1964", zh: "1964" }, title: { en: "Quarks", zh: "夸克" }, note: { en: "Gell-Mann: protons and neutrons are not fundamental after all.", zh: "盖尔曼：质子与中子，原来并非基本粒子。" }, wave: "quantum" },
  { year: { en: "1970s", zh: "1970年代" }, title: { en: "The Standard Model", zh: "标准模型" }, note: { en: "Seventeen particles and three forces — the most tested theory in science.", zh: "十七种粒子、三种力——科学中检验得最彻底的理论。" }, wave: "quantum" },
  { year: { en: "1998", zh: "1998" }, title: { en: "Dark energy", zh: "暗能量" }, note: { en: "The expansion of the universe is accelerating. 95% is unknown.", zh: "宇宙的膨胀正在加速。其中95%是未知的。" }, wave: "cosmos" },
  { year: { en: "2012", zh: "2012" }, title: { en: "Higgs boson", zh: "希格斯玻色子" }, note: { en: "The field that gives particles mass is finally seen at the LHC.", zh: "那个赋予粒子质量的场，终于在大型强子对撞机中被看见。" }, wave: "field" },
];

export const WAVE_LABEL: Record<MatterEra["wave"], Bi> = {
  ancient: { en: "Ancient models", zh: "古代模型" },
  atomic: { en: "Atomic theory", zh: "原子论" },
  chemistry: { en: "Chemistry", zh: "化学" },
  field: { en: "Fields & relativity", zh: "场与相对论" },
  quantum: { en: "Quantum era", zh: "量子时代" },
  cosmos: { en: "Cosmology", zh: "宇宙学" },
};

export type CivModel = { culture: Bi; model: Bi; insight: Bi };
export const CIV_MODELS: CivModel[] = [
  { culture: { en: "Greece", zh: "希腊" }, model: { en: "Atoms & void", zh: "原子与虚空" }, insight: { en: "Matter is discrete; emptiness is real and necessary.", zh: "物质是离散的；虚空真实存在，且不可或缺。" } },
  { culture: { en: "China", zh: "中国" }, model: { en: "Five phases (Wu Xing)", zh: "五行" }, insight: { en: "Matter is process and relation, not static substance.", zh: "物质是过程与关系，而非静止的实体。" } },
  { culture: { en: "India", zh: "印度" }, model: { en: "Pancha Bhuta", zh: "五大种" }, insight: { en: "Five gross elements plus a subtle space-ether (akasha).", zh: "五种粗大元素，外加一种精微的空—以太（akasha）。" } },
  { culture: { en: "Greece (Aristotle)", zh: "希腊（亚里士多德）" }, model: { en: "Four elements + aether", zh: "四元素 + 以太" }, insight: { en: "Earthly matter differs in kind from the heavens.", zh: "地上的物质，与天上的物质在种类上不同。" } },
  { culture: { en: "Islamic & European", zh: "伊斯兰与欧洲" }, model: { en: "Alchemy", zh: "炼金术" }, insight: { en: "Substances hide within substances and can be transmuted.", zh: "物质藏于物质之中，且可被嬗变。" } },
  { culture: { en: "Modern", zh: "现代" }, model: { en: "Quantum fields", zh: "量子场" }, insight: { en: "Matter is quantized excitation of fields filling all space.", zh: "物质是充满全空间之场的量子化激发。" } },
];

/* ============================================================
   SECTION 2 — SCALE LADDER (infinite zoom) + particles
   ============================================================ */
export type ScaleLevel = { size: string; name: Bi; note: Bi; accent: string };
// ordered large -> small
export const SCALE_LEVELS: ScaleLevel[] = [
  { size: "10⁰ m", name: { en: "Human hand", zh: "人手" }, note: { en: "Ordinary matter — the world at our scale.", zh: "寻常物质——我们尺度上的世界。" }, accent: "#5aa2ff" },
  { size: "10⁻⁵ m", name: { en: "Living cell", zh: "活细胞" }, note: { en: "Molecular machinery, membranes, DNA at work.", zh: "分子机器、膜、运转中的DNA。" }, accent: "#22d3ee" },
  { size: "10⁻⁹ m", name: { en: "Molecule", zh: "分子" }, note: { en: "Atoms bonded into structure — water, protein, salt.", zh: "原子键合成结构——水、蛋白质、盐。" }, accent: "#22d3ee" },
  { size: "10⁻¹⁰ m", name: { en: "Atom", zh: "原子" }, note: { en: "A nucleus wrapped in a cloud of electron probability.", zh: "一个原子核，裹在电子概率的云中。" }, accent: "#5ce4f5" },
  { size: "10⁻¹⁴ m", name: { en: "Nucleus", zh: "原子核" }, note: { en: "Protons and neutrons, 99.9% of the atom’s mass.", zh: "质子与中子，占原子质量的99.9%。" }, accent: "#9b5cff" },
  { size: "10⁻¹⁵ m", name: { en: "Proton", zh: "质子" }, note: { en: "Three quarks in a storm of gluons and virtual pairs.", zh: "三个夸克，处在胶子与虚粒子对的风暴中。" }, accent: "#9b5cff" },
  { size: "<10⁻¹⁸ m", name: { en: "Quark", zh: "夸克" }, note: { en: "No measurable size — a point excitation of a field.", zh: "没有可测量的大小——一个场的点状激发。" }, accent: "#b98cff" },
  { size: "field", name: { en: "Quantum field", zh: "量子场" }, note: { en: "The continuous substrate. Particles are its ripples.", zh: "那连续的衬底。粒子，是它的涟漪。" }, accent: "#d4bcff" },
];

export type Particle = { sym: string; name: Bi; cls: "quark" | "lepton" | "boson"; charge: Bi; note: Bi };
export const PARTICLES: Particle[] = [
  { sym: "u", name: { en: "Up quark", zh: "上夸克" }, cls: "quark", charge: { en: "+2/3", zh: "+2/3" }, note: { en: "Pairs with down to build protons & neutrons.", zh: "与下夸克搭配，构成质子与中子。" } },
  { sym: "d", name: { en: "Down quark", zh: "下夸克" }, cls: "quark", charge: { en: "−1/3", zh: "−1/3" }, note: { en: "Heavier cousin of up; sets neutron stability.", zh: "上夸克较重的表亲；决定中子的稳定性。" } },
  { sym: "c", name: { en: "Charm / strange", zh: "粲 / 奇" }, cls: "quark", charge: { en: "±", zh: "±" }, note: { en: "Heavier quark generations, fleeting and unstable.", zh: "更重的夸克世代，转瞬即逝、并不稳定。" } },
  { sym: "t", name: { en: "Top / bottom", zh: "顶 / 底" }, cls: "quark", charge: { en: "±", zh: "±" }, note: { en: "The heaviest quarks; the top is heavier than a gold atom.", zh: "最重的夸克；顶夸克比一个金原子还重。" } },
  { sym: "e", name: { en: "Electron", zh: "电子" }, cls: "lepton", charge: { en: "−1", zh: "−1" }, note: { en: "Carries electricity; its cloud forms chemistry.", zh: "承载电流；它的云构成了化学。" } },
  { sym: "ν", name: { en: "Neutrino", zh: "中微子" }, cls: "lepton", charge: { en: "0", zh: "0" }, note: { en: "Nearly massless ghost; trillions pass through you per second.", zh: "近乎无质量的幽灵；每秒有万亿个穿过你。" } },
  { sym: "γ", name: { en: "Photon", zh: "光子" }, cls: "boson", charge: { en: "0", zh: "0" }, note: { en: "Carrier of electromagnetism — light itself.", zh: "电磁力的传递者——光本身。" } },
  { sym: "g", name: { en: "Gluon", zh: "胶子" }, cls: "boson", charge: { en: "0", zh: "0" }, note: { en: "Binds quarks; the strongest force in nature.", zh: "束缚夸克；自然界最强的力。" } },
  { sym: "W/Z", name: { en: "W & Z bosons", zh: "W 与 Z 玻色子" }, cls: "boson", charge: { en: "±/0", zh: "±/0" }, note: { en: "Carry the weak force; drive radioactive decay.", zh: "传递弱力；驱动放射性衰变。" } },
  { sym: "H", name: { en: "Higgs boson", zh: "希格斯玻色子" }, cls: "boson", charge: { en: "0", zh: "0" }, note: { en: "Excitation of the field that gives particles mass.", zh: "那个赋予粒子质量之场的激发。" } },
];

export const PARTICLE_CLASS: Record<Particle["cls"], Bi> = {
  quark: { en: "Quarks · build nuclei", zh: "夸克 · 构成原子核" },
  lepton: { en: "Leptons · light matter", zh: "轻子 · 轻物质" },
  boson: { en: "Bosons · carry forces", zh: "玻色子 · 传递力" },
};

/* ============================================================
   SECTION 3 — QUANTUM PHENOMENA (canvas tabs)
   ============================================================ */
export type QPhenom = { key: "superpos" | "uncertainty" | "entangle" | "vacuum"; name: Bi; desc: Bi };
export const QUANTUM_PHENOMENA: QPhenom[] = [
  { key: "superpos", name: { en: "Superposition", zh: "叠加" }, desc: { en: "Before measurement a particle is a wave of possibilities — many states at once. Observation forces one outcome.", zh: "在被测量之前，粒子是一道由可能性组成的波——同时处于许多状态。观测，迫使其中之一成为现实。" } },
  { key: "uncertainty", name: { en: "Uncertainty", zh: "不确定性" }, desc: { en: "Position and momentum cannot both be sharp. The more you pin one, the more the other blurs — not from clumsiness but by law.", zh: "位置与动量，无法同时精确。你越是钉住其一，另一个就越模糊——这并非笨拙，而是法则。" } },
  { key: "entangle", name: { en: "Entanglement", zh: "纠缠" }, desc: { en: "Two particles can share a single state. Measure one and the other answers instantly, however far apart — Einstein’s “spooky action”.", zh: "两个粒子可以共享单独一个状态。测量其一，无论相隔多远，另一个会即刻应答——爱因斯坦口中的「鬼魅般的超距作用」。" } },
  { key: "vacuum", name: { en: "Vacuum energy", zh: "真空能" }, desc: { en: "Empty space is never truly empty: fields fluctuate, virtual particle pairs flicker into being and vanish, paying back their borrowed energy.", zh: "空旷的空间从不真正空旷：场在涨落，虚粒子对忽明忽暗地诞生又湮灭，偿还它们借来的能量。" } },
];

/* ============================================================
   SECTION 4 — STATES OF MATTER (phase engine)
   ============================================================ */
export type MState = { key: string; name: Bi; temp: Bi; desc: Bi; accent: string };
// ordered cold -> hot (then exotic)
export const STATES: MState[] = [
  { key: "bec", name: { en: "Bose–Einstein condensate", zh: "玻色–爱因斯坦凝聚" }, temp: { en: "~0 K", zh: "~0 K" }, desc: { en: "Atoms merge into one quantum wave, losing their individual identity.", zh: "原子融合为单独一道量子波，失去各自的身份。" }, accent: "#b98cff" },
  { key: "solid", name: { en: "Solid", zh: "固态" }, temp: { en: "low", zh: "低温" }, desc: { en: "Particles locked in a lattice, vibrating in place. Rigid, ordered.", zh: "粒子被锁在晶格中，原地振动。刚硬、有序。" }, accent: "#5aa2ff" },
  { key: "liquid", name: { en: "Liquid", zh: "液态" }, temp: { en: "mid", zh: "中温" }, desc: { en: "Bonds loosen; particles flow past each other but stay close.", zh: "键松动了；粒子彼此流过，却仍靠得很近。" }, accent: "#22d3ee" },
  { key: "gas", name: { en: "Gas", zh: "气态" }, temp: { en: "warm", zh: "暖" }, desc: { en: "Particles fly free, filling any container, rarely touching.", zh: "粒子自由飞行，填满任何容器，鲜少相碰。" }, accent: "#5ce4f5" },
  { key: "plasma", name: { en: "Plasma", zh: "等离子体" }, temp: { en: "hot", zh: "高温" }, desc: { en: "Electrons torn from atoms; charged soup. The universe’s most common state.", zh: "电子被从原子上扯下；带电的汤。宇宙中最常见的状态。" }, accent: "#ff8a3d" },
  { key: "qgp", name: { en: "Quark–gluon plasma", zh: "夸克–胶子等离子体" }, temp: { en: "extreme", zh: "极端高温" }, desc: { en: "Even protons melt; quarks roam free. The matter of the first microsecond.", zh: "连质子都融化了；夸克自由游荡。这是宇宙诞生第一微秒的物质。" }, accent: "#ff5470" },
];

/* ============================================================
   SECTION 5 — ENERGY <-> MATTER (conversion processes)
   ============================================================ */
export type EProcess = { name: Bi; converted: number; example: Bi; accent: string };
// converted = % of rest mass turned into energy
export const E_PROCESSES: EProcess[] = [
  { name: { en: "Chemical (fire, TNT)", zh: "化学（火、TNT）" }, converted: 0.0000001, example: { en: "Burning rearranges electrons — almost no mass is lost.", zh: "燃烧只是重排电子——几乎没有质量损失。" }, accent: "#5aa2ff" },
  { name: { en: "Nuclear fission", zh: "核裂变" }, converted: 0.09, example: { en: "Splitting uranium releases ~0.09% of its mass as energy.", zh: "分裂铀，把约0.09%的质量释放为能量。" }, accent: "#22d3ee" },
  { name: { en: "Nuclear fusion", zh: "核聚变" }, converted: 0.7, example: { en: "Fusing hydrogen to helium — what powers the Sun.", zh: "把氢聚变为氦——这正是太阳的动力。" }, accent: "#ff8a3d" },
  { name: { en: "Accretion (black hole)", zh: "吸积（黑洞）" }, converted: 10, example: { en: "Matter falling toward a black hole radiates up to ~10%.", zh: "落向黑洞的物质，可辐射出高达约10%。" }, accent: "#ff5470" },
  { name: { en: "Matter–antimatter", zh: "物质–反物质" }, converted: 100, example: { en: "Annihilation converts 100% of mass into pure radiation.", zh: "湮灭，把100%的质量转化为纯粹的辐射。" }, accent: "#b98cff" },
];

/* ============================================================
   SECTION 6 — INFORMATION & REALITY (theories)
   ============================================================ */
export type InfoTheory = { name: Bi; claim: Bi; status: Bi; accent: string };
export const INFO_THEORIES: InfoTheory[] = [
  { name: { en: "Landauer’s principle", zh: "兰道尔原理" }, claim: { en: "Erasing one bit must dissipate a minimum amount of heat.", zh: "抹除一个比特，必须耗散一份最小的热量。" }, status: { en: "experimentally confirmed", zh: "已被实验证实" }, accent: "#22d3ee" },
  { name: { en: "Shannon entropy", zh: "香农熵" }, claim: { en: "Information and thermodynamic disorder share the same mathematics.", zh: "信息与热力学的无序，共享同一套数学。" }, status: { en: "foundational", zh: "基础理论" }, accent: "#5aa2ff" },
  { name: { en: "Holographic principle", zh: "全息原理" }, claim: { en: "A volume’s information is bounded by its surface area, not its volume.", zh: "一片体积的信息量，由它的表面积、而非体积界定。" }, status: { en: "well-supported theory", zh: "证据有力的理论" }, accent: "#9b5cff" },
  { name: { en: "It from bit", zh: "万物源于比特" }, claim: { en: "Wheeler: every physical thing derives from yes/no answers — information first.", zh: "惠勒：每一个物理之物，都源自「是/否」的回答——信息为先。" }, status: { en: "conjecture", zh: "猜想" }, accent: "#5ce4f5" },
  { name: { en: "Digital physics", zh: "数字物理" }, claim: { en: "The universe is, at root, a computation running on discrete states.", zh: "宇宙从根本上，是一场运行于离散状态上的计算。" }, status: { en: "speculative", zh: "高度推测" }, accent: "#b98cff" },
  { name: { en: "Simulation hypothesis", zh: "模拟假说" }, claim: { en: "Reality could be a computation inside a larger reality.", zh: "实在，也许是更大实在之中的一场计算。" }, status: { en: "philosophy", zh: "哲学" }, accent: "#d4bcff" },
];

/* ============================================================
   SECTION 7 — LIFE: SELF-ORGANIZING LADDER
   ============================================================ */
export type LifeRung = { level: Bi; name: Bi; emergent: Bi; accent: string };
export const LIFE_LADDER: LifeRung[] = [
  { level: { en: "Atoms", zh: "原子" }, name: { en: "C · H · O · N · P", zh: "碳 · 氢 · 氧 · 氮 · 磷" }, emergent: { en: "Carbon’s four bonds make endless molecular variety possible.", zh: "碳的四条键，让无尽的分子多样性成为可能。" }, accent: "#5aa2ff" },
  { level: { en: "Molecules", zh: "分子" }, name: { en: "Amino acids, sugars, lipids", zh: "氨基酸、糖、脂质" }, emergent: { en: "Building blocks that self-assemble in water.", zh: "在水中自我组装的构件。" }, accent: "#5aa2ff" },
  { level: { en: "Macromolecules", zh: "大分子" }, name: { en: "DNA, RNA, proteins", zh: "DNA、RNA、蛋白质" }, emergent: { en: "Information storage and molecular machines appear.", zh: "信息的存储与分子机器，由此出现。" }, accent: "#22d3ee" },
  { level: { en: "Cell", zh: "细胞" }, name: { en: "Membrane + metabolism", zh: "膜 + 代谢" }, emergent: { en: "A boundary that keeps itself alive far from equilibrium.", zh: "一道边界，让自身远离平衡而存活。" }, accent: "#22d3ee" },
  { level: { en: "Organism", zh: "有机体" }, name: { en: "Tissues, organs, bodies", zh: "组织、器官、身体" }, emergent: { en: "Division of labour among trillions of cells.", zh: "数以万亿计的细胞之间的分工。" }, accent: "#5ce4f5" },
  { level: { en: "Nervous system", zh: "神经系统" }, name: { en: "Neurons & signals", zh: "神经元与信号" }, emergent: { en: "Matter that senses, remembers, and predicts.", zh: "能感知、记忆与预测的物质。" }, accent: "#9b5cff" },
  { level: { en: "Mind", zh: "心智" }, name: { en: "Models & awareness", zh: "模型与觉知" }, emergent: { en: "Matter that builds a model of the world — and of itself.", zh: "能为世界、乃至为自身建立模型的物质。" }, accent: "#b98cff" },
];

/* ============================================================
   SECTION 8 — MATERIALS & CIVILIZATION (ages)
   ============================================================ */
export type MaterialAge = { era: Bi; name: Bi; impact: Bi; accent: string };
export const MATERIAL_AGES: MaterialAge[] = [
  { era: { en: "2.5 Myr ago", zh: "约250万年前" }, name: { en: "Stone", zh: "石器" }, impact: { en: "The first tools — matter shaped to extend the hand.", zh: "最初的工具——被塑造以延伸手的物质。" }, accent: "#9fb1d2" },
  { era: { en: "3300 BCE", zh: "公元前3300" }, name: { en: "Bronze", zh: "青铜" }, impact: { en: "Alloying copper and tin — the first designed material.", zh: "把铜与锡合金——第一种被设计出来的材料。" }, accent: "#ff8a3d" },
  { era: { en: "1200 BCE", zh: "公元前1200" }, name: { en: "Iron", zh: "铁" }, impact: { en: "Cheap, hard, abundant — tools and weapons for the many.", zh: "廉价、坚硬、丰富——属于大众的工具与兵器。" }, accent: "#9fb1d2" },
  { era: { en: "1850s", zh: "1850年代" }, name: { en: "Steel", zh: "钢" }, impact: { en: "Mass-produced strength: railways, ships, skyscrapers.", zh: "可量产的强度：铁路、轮船、摩天楼。" }, accent: "#5aa2ff" },
  { era: { en: "1860s", zh: "1860年代" }, name: { en: "Concrete & glass", zh: "混凝土与玻璃" }, impact: { en: "The modern city is poured and glazed into being.", zh: "现代城市，被浇筑、被镶嵌而成。" }, accent: "#5ce4f5" },
  { era: { en: "1950s", zh: "1950年代" }, name: { en: "Silicon", zh: "硅" }, impact: { en: "Purified and doped — the substrate of all computation.", zh: "被提纯、被掺杂——一切计算的衬底。" }, accent: "#22d3ee" },
  { era: { en: "2004", zh: "2004" }, name: { en: "Graphene", zh: "石墨烯" }, impact: { en: "One atom thick, stronger than steel — 2D matter arrives.", zh: "单原子厚，强于钢铁——二维物质登场。" }, accent: "#9b5cff" },
  { era: { en: "Now →", zh: "当下 →" }, name: { en: "Metamaterials", zh: "超材料" }, impact: { en: "Properties from structure, not chemistry: cloaking, perfect lenses.", zh: "性质源于结构，而非化学：隐身、完美透镜。" }, accent: "#b98cff" },
];

/* ============================================================
   SECTION 9 — COSMIC BUDGET + objects
   ============================================================ */
export type CosmicSlice = { name: Bi; pct: number; note: Bi; color: string };
export const COSMIC_BUDGET: CosmicSlice[] = [
  { name: { en: "Dark energy", zh: "暗能量" }, pct: 68, note: { en: "Drives the accelerating expansion of space. Nature unknown.", zh: "驱动空间加速膨胀。本质未知。" }, color: "#9b5cff" },
  { name: { en: "Dark matter", zh: "暗物质" }, pct: 27, note: { en: "Invisible mass that holds galaxies together. Never directly seen.", zh: "维系星系的不可见质量。从未被直接看见。" }, color: "#3b87ff" },
  { name: { en: "Ordinary matter", zh: "普通物质" }, pct: 5, note: { en: "Stars, planets, gas, you — everything we can detect.", zh: "恒星、行星、气体、你——我们能探测到的一切。" }, color: "#5ce4f5" },
];

export type CosmicObject = { name: Bi; density: Bi; note: Bi };
export const COSMIC_OBJECTS: CosmicObject[] = [
  { name: { en: "Cosmic web", zh: "宇宙网" }, density: { en: "vast & faint", zh: "广袤而稀薄" }, note: { en: "Filaments of dark matter and gas linking galaxy clusters.", zh: "由暗物质与气体构成的纤维，连接着星系团。" } },
  { name: { en: "Neutron star", zh: "中子星" }, density: { en: "10¹⁷ kg/m³", zh: "10¹⁷ kg/m³" }, note: { en: "A teaspoon weighs a billion tonnes — matter crushed to nuclei.", zh: "一茶匙重达十亿吨——被挤压成原子核的物质。" } },
  { name: { en: "Black hole", zh: "黑洞" }, density: { en: "singular", zh: "奇异" }, note: { en: "Gravity so strong even light cannot escape. Information at the edge.", zh: "引力强到连光也无法逃逸。信息，留在边界之上。" } },
  { name: { en: "White dwarf", zh: "白矮星" }, density: { en: "10⁹ kg/m³", zh: "10⁹ kg/m³" }, note: { en: "A dead star held up by electron quantum pressure.", zh: "一颗死去的恒星，仅靠电子的量子压强支撑。" } },
];

/* ============================================================
   SECTION 10 — FUTURE MATTER
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Programmable matter", zh: "可编程物质" }, horizon: { en: "shape-shifting", zh: "形变" }, desc: { en: "Materials that change shape, stiffness, and color on command.", zh: "能按指令改变形状、刚度与颜色的材料。" }, accent: "#3b87ff" },
  { name: { en: "Molecular manufacturing", zh: "分子制造" }, horizon: { en: "atom-by-atom", zh: "逐原子" }, desc: { en: "Placing individual atoms to build with no waste and no error.", zh: "逐个摆放原子，实现无废料、无差错的制造。" }, accent: "#22d3ee" },
  { name: { en: "Metamaterials", zh: "超材料" }, horizon: { en: "designed optics", zh: "设计光学" }, desc: { en: "Engineered structure bends light and sound in impossible ways.", zh: "被设计的结构，以不可能的方式弯折光与声。" }, accent: "#5aa2ff" },
  { name: { en: "Quantum computers", zh: "量子计算机" }, horizon: { en: "superposed logic", zh: "叠加逻辑" }, desc: { en: "Computation that harnesses superposition and entanglement directly.", zh: "直接驾驭叠加与纠缠的计算。" }, accent: "#9b5cff" },
  { name: { en: "Nanomedicine", zh: "纳米医学" }, horizon: { en: "molecular repair", zh: "分子修复" }, desc: { en: "Machines the size of molecules repairing the body from within.", zh: "分子大小的机器，从体内修复身体。" }, accent: "#5ce4f5" },
  { name: { en: "AI-designed materials", zh: "AI 设计的材料" }, horizon: { en: "search the space", zh: "搜索空间" }, desc: { en: "Models proposing crystals and compounds no human imagined.", zh: "模型提出人类从未想象过的晶体与化合物。" }, accent: "#b98cff" },
];

/* ============================================================
   BIG QUESTIONS (closing grid)
   ============================================================ */
export type BigQ = { q: Bi; lens: Bi };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Are particles things, or just stable patterns in fields?", zh: "粒子是「物」，还是只是场中稳定的图案？" }, lens: { en: "Quantum field theory vs. our particle intuition.", zh: "量子场论，对阵我们的粒子直觉。" } },
  { q: { en: "Is empty space truly empty?", zh: "空旷的空间，真的空旷吗？" }, lens: { en: "Vacuum energy and the cosmological constant problem.", zh: "真空能，与宇宙学常数问题。" } },
  { q: { en: "Why is there matter and almost no antimatter?", zh: "为何宇宙中满是物质，反物质却几近于无？" }, lens: { en: "Baryon asymmetry — one of physics’ great open puzzles.", zh: "重子不对称——物理学最大的未解之谜之一。" } },
  { q: { en: "Does information have a physical weight?", zh: "信息，是否有物理的重量？" }, lens: { en: "Landauer’s principle and the thermodynamics of computation.", zh: "兰道尔原理，与计算的热力学。" } },
  { q: { en: "Is the universe a computation?", zh: "宇宙是一场计算吗？" }, lens: { en: "Digital physics, the holographic principle, simulation theory.", zh: "数字物理、全息原理、模拟假说。" } },
  { q: { en: "What is 95% of the universe made of?", zh: "宇宙的95%，究竟由什么构成？" }, lens: { en: "Dark matter and dark energy remain unidentified.", zh: "暗物质与暗能量，至今身份不明。" } },
];

/* ============================================================
   META-MODEL — MATTER COMPLEXITY
   Matter Complexity = Energy Organization + Information Density +
   Stability + Interaction Networks + Emergence + Entropy Management +
   Structural Hierarchy  — compared across matter systems
   ============================================================ */
export type CplxAxis = { sym: string; name: Bi; gloss: Bi };
export const CPLX_AXES: CplxAxis[] = [
  { sym: "E", name: { en: "Energy organization", zh: "能量组织" }, gloss: { en: "How structured its energy flows are.", zh: "其能量流动的结构化程度。" } },
  { sym: "I", name: { en: "Information density", zh: "信息密度" }, gloss: { en: "Bits of structure packed per unit.", zh: "每单位所包含的结构比特数。" } },
  { sym: "S", name: { en: "Stability", zh: "稳定性" }, gloss: { en: "How long its order persists.", zh: "其秩序能维持多久。" } },
  { sym: "N", name: { en: "Interaction networks", zh: "相互作用网络" }, gloss: { en: "Richness of internal connections.", zh: "内部连接的丰富程度。" } },
  { sym: "M", name: { en: "Emergence", zh: "涌现" }, gloss: { en: "New properties the parts lack.", zh: "部件本身所不具备的新性质。" } },
  { sym: "H", name: { en: "Entropy management", zh: "熵管理" }, gloss: { en: "Ability to hold off disorder.", zh: "抵御无序的能力。" } },
  { sym: "L", name: { en: "Structural hierarchy", zh: "结构层级" }, gloss: { en: "Number of nested levels of order.", zh: "嵌套有序层级的数量。" } },
];

// each system scored 0-100 on the seven axes, in CPLX_AXES order [E,I,S,N,M,H,L]
export type CplxSystem = { name: Bi; color: string; scores: number[] };
export const CPLX_SYSTEMS: CplxSystem[] = [
  { name: { en: "Hydrogen gas", zh: "氢气" }, color: "#5ce4f5", scores: [20, 8, 70, 12, 8, 10, 15] },
  { name: { en: "Crystal", zh: "晶体" }, color: "#5aa2ff", scores: [30, 35, 92, 40, 25, 30, 45] },
  { name: { en: "Star", zh: "恒星" }, color: "#ff8a3d", scores: [95, 30, 60, 55, 50, 70, 50] },
  { name: { en: "Living cell", zh: "活细胞" }, color: "#22d3ee", scores: [70, 80, 45, 85, 88, 90, 78] },
  { name: { en: "Brain", zh: "大脑" }, color: "#9b5cff", scores: [78, 96, 50, 98, 98, 88, 95] },
  { name: { en: "Silicon chip", zh: "硅芯片" }, color: "#b98cff", scores: [60, 92, 80, 75, 70, 60, 88] },
];
