import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Matter Engine · The Nature of Matter, Energy, Information, Reality & the Structure of the Universe";
const TITLE_ZH = "物质引擎 · 物质、能量、信息、实在与宇宙结构的本质";
const DESC =
  "A civilization-scale, bilingual exploration of matter — from Greek atomism and Chinese five phases to quarks, quantum fields, states of matter, E=mc², information physics, dark matter, and programmable future materials. The deeper we look, the more matter resembles dynamic structure rather than static substance.";

export const metadata: Metadata = {
  metadataBase: new URL("https://matter-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "matter", "energy", "atoms", "particles", "quarks", "electrons", "quantum field theory",
    "antimatter", "plasma", "Bose-Einstein condensate", "superconductors", "states of matter",
    "E=mc2", "mass energy equivalence", "nuclear fusion", "entropy", "information theory",
    "holographic principle", "digital physics", "simulation hypothesis", "dark matter",
    "dark energy", "cosmic web", "black holes", "neutron stars", "Standard Model", "Higgs boson",
    "graphene", "metamaterials", "programmable matter", "nanotechnology", "quantum computing",
    "philosophy of physics", "structure of reality", "emergence",
    "物质", "能量", "原子", "粒子", "夸克", "量子场", "反物质", "等离子体", "物质的状态",
    "质能方程", "核聚变", "熵", "信息物理", "全息原理", "数字物理", "模拟假说",
    "暗物质", "暗能量", "宇宙网", "黑洞", "中子星", "标准模型", "希格斯", "石墨烯",
    "超材料", "可编程物质", "纳米技术", "量子计算", "涌现", "实在的结构",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Matter Engine · 物质引擎 — The Nature of Matter, Energy, Information & Reality" }],
    title: TITLE_EN,
    description:
      "From atoms to fields to information. A bilingual atlas of matter — particles, the quantum field, states of matter, mass-energy, dark matter, and the future of programmable substance.",
    url: "https://matter-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Matter may not be a static substance. A bilingual exploration of how it became energy, probability, and information — and what comes next.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04060c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://matter-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
