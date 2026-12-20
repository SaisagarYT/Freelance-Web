"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
import {
  KoraRollText,
  KoraHeroStatement,
  StickyShowcaseCard,
  type ShowcaseItem,
} from "@/components/KoraMotion";
import { useSiteModals } from "@/components/SiteModalsProvider";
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
  { prefix: "I build", highlight: "web products." },
  { prefix: "I craft", highlight: "UI motion reels." },
  { prefix: "I create", highlight: "3D simulations." },
  { prefix: "I write on", highlight: "AI & engineering." },
];

export default function Home() {
  const [connectTab, setConnectTab] = useState<"build" | "content" | "follow">("build");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroLineIdx, setHeroLineIdx] = useState(0);
  const { openInquiry } = useSiteModals();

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
      renderVisual: (
        <DarkVisualStage label="01 · PROJECTS" badge={`${PROJECTS.length} Builds`}>
          <div className="space-y-3">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="rounded-[20px] bg-white/[0.04] border border-white/[0.08] p-4 sm:p-5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
                    {project.category} · {project.year}
                  </div>
                  <div className="mt-1 text-[16px] sm:text-[18px] font-medium text-[#FCFCFA] truncate">
                    {project.title}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.07] text-[11px] text-[#FCFCFA]/80 shrink-0">
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </DarkVisualStage>
      ),
    },
    {
      num: "02",
      tag: "Instagram & YouTube",
      title: "UI motion reels & Telugu 3D simulations.",
      desc: "Visual storytelling across two focused channels: minimal design engineering breakdowns on @sagarsolves and 3D cutaway science explainers on @Telusu3D.",
      chips: ["@sagarsolves", "@Telusu3D", "60 FPS Reels", "3D Cutaways"],
      href: "/content",
      renderVisual: (
        <DarkVisualStage label="02 · CONTENT" badge="IG + YT">
          <div className="grid grid-cols-1 gap-3">
            {CONTENT_ITEMS.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] bg-white/[0.04] border border-white/[0.08] p-4 sm:p-5 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
                    <Play className="w-3 h-3 fill-current" />
                    <span>
                      {item.platform} · {item.channel}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[16px] sm:text-[18px] font-medium text-[#FCFCFA]">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-[#FCFCFA]/60 line-clamp-2">
                    {item.summary}
                  </p>
                </div>
                {item.metric && (
                  <span className="px-2.5 py-1 rounded-full bg-[#5DC39B]/15 text-[#5DC39B] text-[11px] font-medium shrink-0">
                    {item.metric}
                  </span>
                )}
              </div>
            ))}
          </div>
        </DarkVisualStage>
      ),
    },
    {
      num: "03",
      tag: "Medium Articles",
      title: "Practical writing on AI, UI & automation.",
      desc: "No-fluff essays and step-by-step guides published on Medium under @saisagarsylada covering real systems that actually ship.",
      chips: ["AI Workflows", "Design Engineering", "Automation", "Medium"],
      href: "/writing",
      renderVisual: (
        <DarkVisualStage label="03 · WRITING" badge={`${ARTICLES.length} Essays`}>
          <div className="space-y-3">
            {ARTICLES.map((article) => (
              <div
                key={article.title}
                className="rounded-[20px] bg-white/[0.04] border border-white/[0.08] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
                  <BookOpen className="w-3 h-3" />
                  <span>
                    {article.topic} · {article.readTime}
                  </span>
                </div>
                <div className="mt-1.5 text-[16px] sm:text-[18px] font-medium text-[#FCFCFA]">
                  {article.title}
                </div>
                <p className="mt-1 text-xs text-[#FCFCFA]/60 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            ))}
          </div>
        </DarkVisualStage>
      ),
    },
    {
      num: "04",
      tag: "Skills & Stack",
      title: "Design engineering meets AI & 3D systems.",
      desc: "A focused toolkit across frontend architecture, full-stack automation, and code-first visual production in Remotion and Blender.",
      chips: ["React / Next.js", "TypeScript", "Python & AI", "Blender 3D"],
      href: "/skills",
      renderVisual: (
        <DarkVisualStage label="04 · SKILLS" badge="3 Core Tracks">
          <div className="space-y-4">
            {SKILL_GROUPS.map((group, gi) => (
              <div
                key={group.group}
                className="rounded-[20px] bg-white/[0.04] border border-white/[0.08] p-4 sm:p-5"
              >
                <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
                  0{gi + 1} · {group.group}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.slice(0, 6).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full bg-white/[0.07] text-[11.5px] text-[#FCFCFA]/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DarkVisualStage>
      ),
    },
  ];

  const CONNECT_OPTIONS = {
    build: {
      title: "Collaborate on a Product",
      subtitle: "Frontend architecture, Next.js sites, motion polish & AI tooling.",
      points: [
        "High-contrast, matte-crafted React & Next.js interfaces",
        "Smooth Framer Motion / GSAP choreography",
        "AI workflow integration & clean developer handoff",
        "Direct communication with Sagar from day one",
      ],
      ctaLabel: "Start a Project",
      action: () => openInquiry("Full SaaS Frontend"),
      href: null as string | null,
    },
    content: {
      title: "Content & Sponsorships",
      subtitle: "Partner on Instagram (@sagarsolves) or YouTube (@Telusu3D).",
      points: [
        "60 FPS UI explainer reels & carousel features",
        "High-retention 3D science & tech Shorts on @Telusu3D",
        "Honest tool breakdowns & workflow deep dives",
        "Custom Medium article features (@saisagarsylada)",
      ],
      ctaLabel: "Pitch a Collaboration",
      action: () => openInquiry("Motion & Interactive Polish"),
      href: null as string | null,
    },
    follow: {
      title: "Follow & Learn Free",
      subtitle: "Everything I publish across video, writing, and open source.",
      points: [
        "Instagram: @sagarsolves (UI & design systems)",
        "YouTube: @Telusu3D (3D X-Ray simulations)",
        "Medium: @saisagarsylada (AI & engineering essays)",
        "GitHub: github.com/SaisagarYT (projects & code)",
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
              <div className="min-h-[120px] sm:min-h-[168px] lg:min-h-[196px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={heroLineIdx}
                    initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: KORA_EASE }}
                    className="text-[clamp(2.8rem,6.6vw,5.6rem)] font-bold tracking-[-0.045em] leading-[1.03] text-[#FFFFFA] drop-shadow-[0_6px_30px_rgba(0,0,0,0.4)]"
                  >
                    {HERO_ROTATING_LINES[heroLineIdx].prefix}
                    <br />
                    <span className="text-[#5DC39B]">
                      {HERO_ROTATING_LINES[heroLineIdx].highlight}
                    </span>
                  </motion.h1>
                </AnimatePresence>
              </div>

              {/* Single Primary CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  className="group h-[52px] px-7 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] text-[15px] font-semibold inline-flex items-center gap-2.5 transition-all active:scale-95"
                >
                  <KoraRollText>Explore Projects</KoraRollText>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Bottom Hero Bar */}
            <div className="pt-4 pb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              {/* Bottom Left: Channel Chips */}
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { label: "Instagram · @sagarsolves", href: BRAND.socials.instagram },
                  { label: "YouTube · @Telusu3D", href: BRAND.socials.youtube },
                  { label: "Medium · @saisagarsylada", href: BRAND.socials.medium },
                ].map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-full bg-[#1C1F1D]/75 hover:bg-[#1C1F1D] backdrop-blur-md border border-white/15 text-[12px] font-medium text-[#FCFCFA]/90 transition-colors"
                  >
                    {ch.label}
                  </a>
                ))}
              </div>

              {/* Bottom Right: Clean White Featured Channel Card */}
              <Link
                href="/content"
                className="group w-full sm:w-[310px] rounded-[24px] bg-[#FCFCFA] hover:bg-[#FFFFFA] border border-black/[0.08] matte-surface-light p-4 sm:p-5 flex items-center justify-between gap-4 shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5"
              >
                <div className="min-w-0">
                  <div className="text-[10.5px] font-mono font-medium uppercase tracking-[0.12em] text-[#1E7B5A]">
                    Featured Channel
                  </div>
                  <div className="mt-1 text-[16px] font-semibold tracking-[-0.015em] text-[#242424] truncate">
                    YouTube · @Telusu3D
                  </div>
                  <div className="text-xs text-[#616161] truncate">
                    3D X-Ray physics simulations
                  </div>
                </div>
                <span className="w-11 h-11 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                  <Play className="w-4 h-4 fill-current" />
                </span>
              </Link>
            </div>
          </div>
        }
      />

      {/* ================================================================= */}
      {/* 3. QUICK OVERVIEW BAND — 4 BRAND PILLARS                          */}
      {/* ================================================================= */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
                Everything In One Place
              </div>
              <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-medium tracking-[-0.035em] leading-[1.08] text-[#242424]">
                A quick overview — with dedicated deep-dive pages.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
              Scroll through the full picture of what I build, film, and write. Click into any track to explore full details, live links, and curated work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { href: "/projects", label: "Projects", value: `${PROJECTS.length} Builds`, icon: Code2 },
              { href: "/content", label: "Content", value: "IG & @Telusu3D", icon: Play },
              { href: "/writing", label: "Writing", value: `${ARTICLES.length} Essays`, icon: BookOpen },
              { href: "/skills", label: "Skills", value: `${SKILL_GROUPS.length} Tracks`, icon: Cpu },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={stat.href}
                  href={stat.href}
                  className="group rounded-[26px] bg-[#F4F3EE] hover:bg-[#EAE8E0]/80 border border-[#242424]/[0.07] matte-surface-stone p-6 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="text-xs font-medium text-[#616161]">{stat.label}</div>
                    <div className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[#242424]">
                      {stat.value}
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#FCFCFA] group-hover:bg-[#5DC39B] border border-[#242424]/[0.08] text-[#242424] flex items-center justify-center transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. STICKY STACKED SPLIT SHOWCASE CARDS (01..04)                   */}
      {/* ================================================================= */}
      <section id="overview" className="w-full py-10 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto space-y-8 sm:space-y-12">
          {SHOWCASE_ITEMS.map((item, idx) => (
            <StickyShowcaseCard key={item.num} item={item} idx={idx} />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. DARK #242424 SIGNATURE BLOCK — WORK & CONNECT                  */}
      {/* ================================================================= */}
      <section id="connect" className="w-full py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1400px] mx-auto rounded-[34px] sm:rounded-[42px] bg-[#242424] border border-white/[0.08] matte-surface-dark p-6 sm:p-12 lg:p-16 text-[#FCFCFA]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Selector */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5DC39B] mb-3">
                  Connect
                </div>
                <h2 className="text-[30px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.1]">
                  Pick how you&apos;d like to work together.
                </h2>
              </div>

              <div className="flex flex-col gap-2.5">
                {(
                  [
                    { id: "build", label: "Collaborate on a Product" },
                    { id: "content", label: "Content & Sponsorships" },
                    { id: "follow", label: "Follow & Learn Free" },
                  ] as const
                ).map((tab) => {
                  const active = connectTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setConnectTab(tab.id)}
                      className={`relative text-left px-5 py-4 rounded-[20px] text-[15px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "text-[#242424]"
                          : "bg-white/[0.05] text-[#FCFCFA]/75 hover:text-[#FCFCFA]"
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
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Detail */}
            <div className="lg:col-span-7 rounded-[28px] bg-white/[0.05] border border-white/10 p-7 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={connectTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: KORA_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.025em]">
                      {activeConnect.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#FCFCFA]/70">
                      {activeConnect.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-3 border-t border-white/10 pt-6">
                    {activeConnect.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14.5px] text-[#FCFCFA]/85">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#5DC39B]/20 text-[#5DC39B] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[2.6]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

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
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. FAQ SECTION                                                    */}
      {/* ================================================================= */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[920px] mx-auto">
          <h2 className="text-[30px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#242424] text-center mb-10">
            Quick Questions
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.07] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium text-[#242424]">
                      {faq.q}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.08] flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: KORA_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-[14.5px] leading-[1.65] text-[#616161]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. KORA MINT-FRAMED FOOTER                                        */}
      {/* ================================================================= */}
      <Footer />
    </main>
  );
}
