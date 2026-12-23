"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Cpu,
  Minus,
  Play,
  Plus,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { RisographCanvas, type RisoBlob } from "@/components/RisographCanvas";
import {
  KoraRollText,
  KoraHeroStatement,
  StickyShowcaseCard,
  type ShowcaseItem,
} from "@/components/KoraMotion";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { useLiveData } from "@/components/LiveDataProvider";
import {
  ARTICLES,
  BRAND,
  CONTENT_ITEMS,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;
const HERO_BG = "/images/hero-stage.jpg";

function DarkVisualStage({
  label,
  badge,
  children,
}: {
  label: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-full bg-[#161917] border border-white/[0.06] matte-surface-dark p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 75% 25%, rgba(93,195,155,0.14) 0%, transparent 72%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FCFCFA]/55">
          {label}
        </span>
        <span className="px-3 py-1 rounded-full bg-white/[0.07] border border-white/10 text-[10.5px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
          {badge}
        </span>
      </div>
      <div className="relative z-10 my-auto py-6">{children}</div>
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#FCFCFA]/45 border-t border-white/[0.08] pt-4">
        <span>@sagarsolves</span>
        <span>Open deep-dive ↗</span>
      </div>
    </div>
  );
}

const HERO_ROTATING_LINES = [
  "web products.",
  "UI motion reels.",
  "3D simulations.",
  "AI & engineering.",
];

const HERO_TECH_STACK: { name: string; mark: React.ReactNode }[] = [
  {
    name: "React",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <path d="M9 16V8l7.2 9.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="15" y1="8" x2="15" y2="12.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
        <text x="12" y="16" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#181C1A" fontFamily="system-ui, sans-serif">TS</text>
      </svg>
    ),
  },
  {
    name: "Tailwind",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 17.35 9.5 18.5 12 18.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.09-2.15-4.59-2.15z" />
      </svg>
    ),
  },
  {
    name: "Motion",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M3 17L8 7h3l-5 10H3zm6 0l5-10h3l-5 10H9zm6 0l3-6h3l-3 6h-3z" />
      </svg>
    ),
  },
  {
    name: "Python",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <circle cx="8" cy="12" r="4" />
        <circle cx="15" cy="12" r="4" opacity="0.65" />
      </svg>
    ),
  },
  {
    name: "Blender 3D",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.9]" aria-hidden="true">
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Three.js",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.9]" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12,3.5 20.5,19 3.5,19" />
        <polygon points="12,9.5 16.5,17 7.5,17" />
      </svg>
    ),
  },
  {
    name: "Remotion",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    mark: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[1.9]" aria-hidden="true">
        <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" />
        <path d="M12 8v8M8.5 10l3.5-2 3.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Home() {
  const [connectTab, setConnectTab] = useState<"build" | "content" | "follow">("build");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroLineIdx, setHeroLineIdx] = useState(0);
  const { ytStats, ytLoading, githubRepos, githubLoading, mediumCount } = useLiveData();
  const { openInquiry } = useSiteModals();

  const totalSkillsCount = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  // Multi-layer hero scroll parallax (depth-separated foreground drift)
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });
  const heroTextY = useTransform(smoothScrollY, [0, 560], [0, -92]);
  const heroTextOpacity = useTransform(smoothScrollY, [0, 420], [1, 0.3]);
  const heroCtaY = useTransform(smoothScrollY, [0, 560], [0, -56]);
  const heroMarqueeY = useTransform(smoothScrollY, [0, 560], [0, -28]);
  const heroMarqueeX = useTransform(smoothScrollY, [0, 560], [0, -52]);
  const heroCardY = useTransform(smoothScrollY, [0, 560], [0, -74]);
  const heroCardScale = useTransform(smoothScrollY, [0, 560], [1, 0.95]);

  // Continuous scroll-linked choreography (matches KoraHeroStatement physics)
  const pillarsRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pillarsProgress } = useScroll({
    target: pillarsRef,
    offset: ["start end", "end start"],
  });
  const smoothPillars = useSpring(pillarsProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.5,
  });
  const parallaxOdd = useTransform(smoothPillars, [0, 1], [28, -28]);
  const parallaxEven = useTransform(smoothPillars, [0, 1], [-18, 28]);

  const connectRef = useRef<HTMLElement>(null);
  const { scrollYProgress: connectProgress } = useScroll({
    target: connectRef,
    offset: ["start end", "center center"],
  });
  const smoothConnect = useSpring(connectProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.5,
  });
  const connectScale = useTransform(smoothConnect, [0, 1], [0.94, 1]);
  const connectY = useTransform(smoothConnect, [0, 1], [48, 0]);

  const faqRef = useRef<HTMLElement>(null);
  const { scrollYProgress: faqProgress } = useScroll({
    target: faqRef,
    offset: ["start end", "end start"],
  });
  const smoothFaq = useSpring(faqProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.5,
  });
  const faqLeftY = useTransform(smoothFaq, [0, 1], [24, -24]);
  const faqRightY = useTransform(smoothFaq, [0, 1], [44, -14]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroLineIdx((prev) => (prev + 1) % HERO_ROTATING_LINES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const SHOWCASE_ITEMS: ShowcaseItem[] = [
    {
      num: "01",
      tag: "Developed Projects",
      title: "Web apps, automation engines & 3D pipelines.",
      desc: "Production software built from scratch — from Next.js interfaces and Remotion rendering pipelines to Blender Python simulation tools.",
      chips: PROJECTS.map((p) => p.title),
      href: "/projects",
      image: "/images/showcase/projects.jpg",
    },
    {
      num: "02",
      tag: "Instagram & YouTube",
      title: "UI motion reels & Telugu 3D simulations.",
      desc: "Visual storytelling across two focused channels: minimal design engineering breakdowns on @sagarsolves and 3D cutaway science explainers on @Telusu3D.",
      chips: ["@sagarsolves", "@Telusu3D", "60 FPS Reels", "3D Cutaways"],
      href: "/content",
      image: "/images/showcase/content.jpg",
    },
    {
      num: "03",
      tag: "Medium Articles",
      title: "Practical writing on AI, UI & automation.",
      desc: "No-fluff essays and step-by-step guides published on Medium under @saisagarsylada covering real systems that actually ship.",
      chips: ["AI Workflows", "Design Engineering", "Automation", "Medium"],
      href: "/writing",
      image: "/images/showcase/writing.jpg",
    },
    {
      num: "04",
      tag: "Skills & Stack",
      title: "Design engineering meets AI & 3D systems.",
      desc: "A focused toolkit across frontend architecture, full-stack automation, and code-first visual production in Remotion and Blender.",
      chips: ["React / Next.js", "TypeScript", "Python & AI", "Blender 3D"],
      href: "/skills",
      image: "/images/showcase/skills.jpg",
    },
  ];

  const CONNECT_OPTIONS = {
    build: {
      title: "Build a product together.",
      subtitle: "Direct collaboration from rough idea to shipped Next.js app.",
      rows: [
        { label: "Focus", value: "Frontend UI, motion choreography, AI workflows" },
        { label: "Best for", value: "Founders, launches, and custom web apps" },
      ],
      tiles: null as null | { name: string; handle: string; href: string }[],
      ctaLabel: "Start a Project",
      action: () => openInquiry("Full SaaS Frontend"),
      href: null as string | null,
    },
    content: {
      title: "Sponsor or collaborate.",
      subtitle: "Honest integrations across Instagram reels, YouTube 3D, and Medium.",
      rows: [
        { label: "Channels", value: "@sagarsolves (IG) · @Telusu3D (YT)" },
        { label: "Formats", value: "UI reels, 3D Shorts, deep-dive articles" },
      ],
      tiles: null as null | { name: string; handle: string; href: string }[],
      ctaLabel: "Pitch a Collab",
      action: () => openInquiry("Motion & Interactive Polish"),
      href: null as string | null,
    },
    follow: {
      title: "Follow the work.",
      subtitle: "Everything I publish — free, updated regularly.",
      rows: null as null | { label: string; value: string }[],
      tiles: [
        { name: "Instagram", handle: "@sagarsolves", href: BRAND.socials.instagram },
        { name: "YouTube", handle: "@Telusu3D", href: BRAND.socials.youtube },
        { name: "Medium", handle: "@saisagarsylada", href: BRAND.socials.medium },
        { name: "GitHub", handle: "SaisagarYT", href: BRAND.socials.github },
      ],
      ctaLabel: "Open All Links",
      action: null as null | (() => void),
      href: "/links",
    },
  };

  const activeConnect = CONNECT_OPTIONS[connectTab];

  const FAQS = [
    {
      q: "What is sagarsolves all about?",
      a: "It's the central home for everything I create — developed web & AI projects, Instagram UI reels (@sagarsolves), Telugu 3D science simulations on YouTube (@Telusu3D), and Medium articles (@saisagarsylada).",
    },
    {
      q: "Why feature @Telusu3D alongside @sagarsolves?",
      a: "@Telusu3D showcases my 3D engineering, Blender Python automation, and high-retention storytelling in action, while @sagarsolves focuses on frontend design engineering and motion systems.",
    },
    {
      q: "Can we work together on a website or app?",
      a: "Yes. Use the Let's Talk button anywhere on the site to send a quick project brief and I'll reply directly.",
    },
    {
      q: "Where can I explore each area in depth?",
      a: "Every section on this homepage links straight into its dedicated page: /projects, /content, /writing, /skills, and /links.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans overflow-x-clip">
      {/* ================================================================= */}
      {/* 1 & 2. UNIFIED HERO -> WHITE BORDER DISSOLVE -> BLUR STATEMENT   */}
      {/* ================================================================= */}
      <KoraHeroStatement
        bgImage={HERO_BG}
        statementText="Code, motion, 3D storytelling, and writing — all built under one roof."
        heroChildren={
          <div className="w-full h-full max-w-[1400px] mx-auto flex flex-col justify-between pb-3 sm:pb-5">
            {/* Hero Main Content */}
            <div className="max-w-4xl my-auto">
              <motion.h1
                style={{ y: heroTextY, opacity: heroTextOpacity }}
                className="text-[clamp(2.8rem,6.6vw,5.6rem)] font-bold tracking-[-0.045em] leading-[1.03] text-[#FFFFFA] drop-shadow-[0_6px_30px_rgba(0,0,0,0.4)] will-change-[transform,opacity]"
              >
                <span className="block">I build</span>
                <span className="relative block overflow-hidden leading-[1.12] pb-[0.06em]">
                  {/* Invisible spacer locks width & height cleanly */}
                  <span aria-hidden="true" className="block invisible">
                    AI &amp; engineering.
                  </span>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={heroLineIdx}
                      initial={{ y: "105%", opacity: 0.25, filter: "blur(6px)" }}
                      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: "-105%", opacity: 0.25, filter: "blur(6px)" }}
                      transition={{ duration: 0.52, ease: KORA_EASE }}
                      className="absolute left-0 top-0 block text-[#5DC39B] will-change-[transform,filter,opacity] whitespace-nowrap"
                    >
                      {HERO_ROTATING_LINES[heroLineIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.h1>

              {/* Single Primary CTA */}
              <motion.div
                style={{ y: heroCtaY }}
                className="mt-7 flex flex-wrap items-center gap-3.5 will-change-transform"
              >
                <Link
                  href="/projects"
                  className="group h-[56px] px-8 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] border-[3px] border-[#FCFCFA] matte-surface-mint text-[#242424] text-[15px] font-semibold inline-flex items-center gap-2.5 transition-all active:scale-95 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
                >
                  <KoraRollText>Explore Projects</KoraRollText>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* Bottom Hero Bar */}
            <div className="pt-4 pb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              {/* Bottom Left: Soft Edge-Faded Popular Tech Stack Marquee */}
              <motion.div
                style={{ y: heroMarqueeY, x: heroMarqueeX }}
                className="flex-1 min-w-0 max-w-[680px] overflow-hidden py-3 will-change-transform"
              >
                <div
                  className="w-full overflow-hidden"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
                  }}
                >
                  <div className="flex items-center w-max animate-tech-marquee">
                    {[...HERO_TECH_STACK, ...HERO_TECH_STACK].map((tech, idx) => (
                      <span
                        key={`${tech.name}-${idx}`}
                        className="inline-flex items-center gap-2.5 pr-11 text-[19px] sm:text-[22px] font-semibold tracking-[-0.03em] text-[#FFFFFA]/92 whitespace-nowrap select-none"
                      >
                        <span className="inline-flex items-center justify-center opacity-95">
                          {tech.mark}
                        </span>
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Bottom Right: Kora Split Featured Channel Card */}
              <motion.div
                style={{ y: heroCardY, scale: heroCardScale }}
                className="w-full sm:w-[430px] shrink-0 will-change-transform"
              >
              <Link
                href="/content"
                className="group w-full rounded-[26px] bg-[#F4F3EE] border border-black/[0.06] matte-surface-stone p-2 flex items-stretch gap-2 shadow-[0_20px_46px_rgba(0,0,0,0.24)] transition-all hover:-translate-y-0.5"
              >
                {/* Left Vertical Channel Image */}
                <div className="relative w-[132px] sm:w-[144px] min-h-[156px] rounded-[18px] overflow-hidden shrink-0 bg-[#181B19]">
                  <img
                    src="/images/telusu3d_avatar.jpg"
                    alt="Telusu3D Channel"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute inset-x-2 bottom-2.5 text-center">
                    <span className="text-[12px] font-semibold tracking-[-0.01em] text-[#FFFFFA] drop-shadow-sm">
                      @Telusu3D
                    </span>
                  </div>
                </div>

                {/* Right Crisp White Detail Card */}
                <div className="flex-1 min-w-0 rounded-[18px] bg-[#FFFFFA] border border-black/[0.04] matte-surface-light flex flex-col justify-between overflow-hidden">
                  <div className="p-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#242424] text-[#FCFCFA] text-[11px] font-medium tracking-[-0.01em]">
                      Featured Channel
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-[1.45] text-[#242424]">
                      Telugu 3D X-Ray simulations &amp; science explainers.
                    </p>
                  </div>

                  <div className="border-t border-[#242424]/[0.07] px-4 py-3 flex items-center justify-between gap-2.5">
                    {ytLoading ? (
                      <div className="flex items-center gap-2.5 min-w-0 animate-pulse" aria-label="Loading channel stats">
                        <span className="h-[22px] w-[58px] rounded-md bg-[#E8E6DE]" />
                        <span className="flex flex-col gap-1.5">
                          <span className="h-2.5 w-[56px] rounded-full bg-[#E8E6DE]" />
                          <span className="h-2.5 w-[42px] rounded-full bg-[#EFEDE6]" />
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[22px] font-semibold tracking-[-0.03em] leading-none text-[#242424] tabular-nums">
                          {ytStats ? ytStats.views : "—"}
                        </span>
                        <span className="text-[11px] leading-[1.2] text-[#616161]">
                          {ytStats ? (
                            <>
                              Total views
                              <br />
                              {ytStats.subs} subs
                            </>
                          ) : (
                            <>
                              Channel
                              <br />
                              views
                            </>
                          )}
                        </span>
                      </div>
                    )}
                    <span className="w-8 h-8 rounded-full bg-[#F4F3EE] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
              </motion.div>
            </div>
          </div>
        }
      />

      {/* ================================================================= */}
      {/* 3. QUICK OVERVIEW BAND — 4 BRAND PILLARS                          */}
      {/* ================================================================= */}
      <section ref={pillarsRef} className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6">
            <motion.h2
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: KORA_EASE }}
              className="text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#242424] will-change-[transform,opacity,filter]"
            >
              Inside sagarsolves.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: 0.1, ease: KORA_EASE }}
              className="text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#616161] max-w-sm will-change-[transform,opacity]"
            >
              Pick a track to explore projects, reels, writing, or skills.
            </motion.p>
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.12, ease: KORA_EASE }}
              style={{ transformOrigin: "left center" }}
              className="absolute inset-x-0 bottom-0 h-px bg-[#242424]/[0.08]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                {
                  href: "/projects",
                  title: "Projects",
                  pill: githubLoading
                    ? "GitHub"
                    : `${githubRepos.length || PROJECTS.length} Repos`,
                  stat: githubRepos.length > 0 ? String(githubRepos.length).padStart(2, "0") : "—",
                  statLoading: githubLoading,
                  statSub: "Public GitHub repositories",
                  seed: 101,
                  baseColor: [28, 36, 48] as [number, number, number],
                  blobs: [
                    { x: 0.22, y: 0.22, radius: 1.02, color: [62, 102, 152] },
                    { x: 0.85, y: 0.85, radius: 1.05, color: [52, 118, 104] },
                    { x: 0.88, y: 0.14, radius: 0.65, color: [168, 186, 178] },
                  ] as RisoBlob[],
                },
                {
                  href: "/content",
                  title: "Content",
                  pill: "IG & @Telusu3D",
                  stat: ytStats ? ytStats.views : "—",
                  statLoading: ytLoading,
                  statSub: ytStats
                    ? `Total views · ${ytStats.subs} subs`
                    : "YouTube channel views",
                  seed: 202,
                  baseColor: [58, 32, 28] as [number, number, number],
                  blobs: [
                    { x: 0.2, y: 0.24, radius: 0.96, color: [78, 116, 154] },
                    { x: 0.78, y: 0.65, radius: 1.05, color: [168, 78, 58] },
                    { x: 0.86, y: 0.96, radius: 0.72, color: [208, 148, 96] },
                  ] as RisoBlob[],
                },
                {
                  href: "/writing",
                  title: "Writing",
                  pill: "Medium",
                  stat: String(mediumCount).padStart(2, "0"),
                  statLoading: false,
                  statSub: "Published essays",
                  seed: 303,
                  baseColor: [36, 38, 42] as [number, number, number],
                  blobs: [
                    { x: 0.22, y: 0.18, radius: 1.0, color: [68, 76, 84] },
                    { x: 0.56, y: 0.58, radius: 1.0, color: [118, 98, 94] },
                    { x: 0.56, y: 0.96, radius: 0.82, color: [192, 166, 134] },
                  ] as RisoBlob[],
                },
                {
                  href: "/skills",
                  title: "Skills",
                  pill: `${SKILL_GROUPS.length} Tracks`,
                  stat: `${totalSkillsCount}+`,
                  statLoading: false,
                  statSub: "Core tools & systems",
                  seed: 404,
                  baseColor: [28, 46, 38] as [number, number, number],
                  blobs: [
                    { x: 0.82, y: 0.14, radius: 0.78, color: [212, 210, 192] },
                    { x: 0.45, y: 0.52, radius: 1.06, color: [93, 195, 155] },
                    { x: 0.14, y: 0.9, radius: 0.92, color: [28, 38, 34] },
                  ] as RisoBlob[],
                },
              ]
            ).map((card, idx) => (
              <motion.div
                key={card.href}
                style={{ y: idx % 2 === 0 ? parallaxOdd : parallaxEven }}
                className="will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.96, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.08,
                    ease: KORA_EASE,
                  }}
                  whileHover={{
                    y: -6,
                    transition: { type: "spring", stiffness: 340, damping: 24 },
                  }}
                  className="will-change-[transform,opacity,filter]"
                >
                  <Link
                    href={card.href}
                    className="group block rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2 shadow-[0_14px_34px_-12px_rgba(36,32,26,0.12)]"
                  >
                <div className="relative min-h-[380px] rounded-[22px] overflow-hidden p-6 flex flex-col justify-between">
                  {/* Procedural Stippled Risograph Canvas (Zero External Images) */}
                  <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                    <RisographCanvas
                      baseColor={card.baseColor}
                      blobs={card.blobs}
                      seed={card.seed}
                    />
                  </div>

                  {/* Subtle Readability Gradient + Tactile Die-Cut Rim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent to-black/44 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      boxShadow:
                        "inset 0 1px 0 rgba(255, 255, 250, 0.2), inset 0 -1px 0 rgba(20, 18, 15, 0.16)",
                    }}
                    className="absolute inset-0 rounded-[22px] pointer-events-none"
                  />

                  {/* Top Header */}
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex flex-col items-start gap-2.5">
                      <h3 className="text-[30px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-none text-[#FFFFFA]">
                        {card.title}
                      </h3>
                      <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/60 bg-white/10 backdrop-blur-[2px] text-[11.5px] font-medium text-[#FFFFFA] tracking-[-0.01em]">
                        {card.pill}
                      </span>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#FFFFFA] border border-white/30 text-[#FFFFFA] group-hover:text-[#242424] flex items-center justify-center shrink-0 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Bottom Metric (Clean, No Divider Clutter) */}
                  <div className="relative z-10">
                    {card.statLoading ? (
                      <div className="space-y-2.5 animate-pulse" aria-label={`Loading ${card.title} metric`}>
                        <span className="block h-[42px] w-[108px] rounded-xl bg-white/25" />
                        <span className="block h-3 w-[140px] rounded-full bg-white/20" />
                      </div>
                    ) : (
                      <>
                        <div className="text-[46px] font-semibold tracking-[-0.045em] leading-none text-[#FFFFFA] tabular-nums">
                          {card.stat}
                        </div>
                        <div className="mt-2 text-[13.5px] font-medium text-[#FFFFFA]/88">
                          {card.statSub}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. STICKY STACKED SPLIT SHOWCASE CARDS (01..04)                   */}
      {/* ================================================================= */}
      <section id="overview" className="w-full py-10 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
            <motion.h2
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: KORA_EASE }}
              className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]"
            >
              A closer look.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.08, ease: KORA_EASE }}
              className="text-[14.5px] sm:text-[15.5px] text-[#616161] max-w-sm"
            >
              Scroll through each track — open any card for the full page.
            </motion.p>
          </div>
          {SHOWCASE_ITEMS.map((item, idx) => (
            <StickyShowcaseCard key={item.num} item={item} idx={idx} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. DARK #242424 SIGNATURE BLOCK — WORK & CONNECT                  */}
      {/* ================================================================= */}
      <section ref={connectRef} id="connect" className="w-full py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <motion.div
          style={{ scale: connectScale, y: connectY }}
          className="relative max-w-[1400px] mx-auto rounded-[34px] sm:rounded-[42px] bg-[#1E211F] border border-white/[0.08] matte-surface-dark p-6 sm:p-12 lg:p-16 text-[#FCFCFA] overflow-hidden will-change-transform"
        >
          {/* Subtle Tactile Matte Grain + Soft Mint Corner Atmosphere */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(55% 60% at 88% 12%, rgba(93, 195, 155, 0.14) 0%, transparent 72%)",
            }}
            className="pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            style={{
              backgroundImage: "var(--matte-grain-svg)",
              backgroundRepeat: "repeat",
              backgroundSize: "180px 180px",
            }}
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#FFFFFA]">
                Work, sponsor,
                <br />
                or just follow along.
              </h2>

              <div className="flex flex-col gap-2">
                {(
                  [
                    { id: "build", label: "Build a product" },
                    { id: "content", label: "Sponsor or collab" },
                    { id: "follow", label: "Follow the work" },
                  ] as const
                ).map((tab) => {
                  const active = connectTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setConnectTab(tab.id)}
                      className={`group relative text-left px-5 py-4 rounded-[20px] text-[15px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "text-[#242424]"
                          : "bg-white/[0.04] hover:bg-white/[0.08] text-[#FCFCFA]/75 hover:text-[#FFFFFA]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="connectActivePill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-[20px] bg-[#5DC39B]"
                        />
                      )}
                      <span className="relative z-10 flex items-center justify-between">
                        {tab.label}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Panel */}
            <div className="lg:col-span-7 rounded-[28px] bg-white/[0.04] border border-white/[0.09] backdrop-blur-sm p-7 sm:p-10 flex flex-col justify-between min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={connectTab}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.28, ease: KORA_EASE }}
                  className="flex-1 flex flex-col justify-between gap-8"
                >
                  <div>
                    <h3 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#FFFFFA]">
                      {activeConnect.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#FCFCFA]/68 max-w-md">
                      {activeConnect.subtitle}
                    </p>
                  </div>

                  {/* Scannable Rows OR Direct Clickable Channel Tiles */}
                  {activeConnect.rows && (
                    <div className="divide-y divide-white/10 border-y border-white/10">
                      {activeConnect.rows.map((row) => (
                        <div
                          key={row.label}
                          className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                        >
                          <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#5DC39B]">
                            {row.label}
                          </span>
                          <span className="text-[15px] text-[#FCFCFA]/90 sm:text-right">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeConnect.tiles && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeConnect.tiles.map((tile, ti) => (
                        <motion.a
                          key={tile.name}
                          href={tile.href}
                          target="_blank"
                          rel="noreferrer"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, delay: ti * 0.05, ease: KORA_EASE }}
                          whileHover={{ y: -3 }}
                          className="group rounded-[20px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] px-5 py-4 flex items-center justify-between gap-3 transition-colors"
                        >
                          <div>
                            <div className="text-[15px] font-medium text-[#FFFFFA]">
                              {tile.name}
                            </div>
                            <div className="text-xs text-[#FCFCFA]/60">
                              {tile.handle}
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#5DC39B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      ))}
                    </div>
                  )}

                  <div className="pt-2">
                    {activeConnect.href ? (
                      <Link
                        href={activeConnect.href}
                        className="h-[52px] px-7 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] text-[#242424] text-[15px] font-semibold inline-flex items-center gap-2 transition-colors"
                      >
                        <span>{activeConnect.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={activeConnect.action ?? undefined}
                        className="h-[52px] px-7 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] text-[#242424] text-[15px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>{activeConnect.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* 6. FAQ SECTION — SPLIT EDITORIAL + PARALLAX                       */}
      {/* ================================================================= */}
      <section ref={faqRef} className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Title */}
          <motion.div
            style={{ y: faqLeftY }}
            className="lg:col-span-5 lg:sticky lg:top-[120px] space-y-4 will-change-transform"
          >
            <motion.h2
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: KORA_EASE }}
              className="text-[clamp(2rem,3.8vw,3.2rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#242424]"
            >
              Quick questions.
            </motion.h2>
            <p className="text-[15px] leading-[1.6] text-[#616161] max-w-xs">
              Short answers about my work, channels, and how to collaborate.
            </p>
            <button
              type="button"
              onClick={() => openInquiry("Full SaaS Frontend")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424] underline decoration-[#242424]/25 hover:decoration-[#5DC39B] underline-offset-4 transition-colors cursor-pointer pt-1"
            >
              <span>Ask something else</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#5DC39B]" />
            </button>
          </motion.div>

          {/* Right Framed Accordion */}
          <motion.div
            style={{ y: faqRightY }}
            className="lg:col-span-7 rounded-[32px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2 will-change-transform"
          >
            <div className="rounded-[24px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light divide-y divide-[#242424]/[0.08] overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.42, delay: idx * 0.05, ease: KORA_EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-5 text-left cursor-pointer group"
                    >
                      <span className="text-[16px] sm:text-[17.5px] font-medium tracking-[-0.015em] text-[#242424] group-hover:text-[#1E7B5A] transition-colors">
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22, ease: KORA_EASE }}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#242424] border-[#242424] text-[#FCFCFA]"
                            : "bg-[#F4F3EE] border-[#242424]/[0.08] text-[#242424]"
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: KORA_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 sm:px-8 pb-6 text-[14.5px] leading-[1.65] text-[#616161] max-w-xl">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. KORA MINT-FRAMED FOOTER                                        */}
      {/* ================================================================= */}
      <Footer />
    </main>
  );
}
