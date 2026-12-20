"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Code2, Layers, Minus, Plus, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import {
  KoraRollText,
  KoraHeroStatement,
  StickyBeforeAfter,
  AnimatedComparisonBars,
  StickyShowcaseCard,
  type ShowcaseItem,
} from "@/components/KoraMotion";
import { ShowcaseVideoReel } from "@/components/ShowcaseVideoReels";
import { useSiteModals } from "@/components/SiteModalsProvider";
import {
  getFeaturedToolkit,
  getTotalComponentCount,
  getTotalToolkitCount,
} from "@/data/toolkits";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_BG = "/images/hero-stage.jpg";

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<"kit" | "studio">("kit");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openInquiry } = useSiteModals();

  const featuredKit = getFeaturedToolkit();
  const totalKits = getTotalToolkitCount();
  const totalComponents = getTotalComponentCount();

  const SHOWCASE_ITEMS: ShowcaseItem[] = [
    {
      num: "01",
      tag: "Controls",
      title: "Spring physics that feel alive.",
      desc: "Tab bars, hold-to-confirm buttons, and floating docks tuned with damped 60 FPS Framer Motion springs.",
      chips: ["Spring Tab Bar", "Hold to Confirm", "Floating Dock", "Filter Bar"],
      href: `/ui-kit/${featuredKit.slug}?cat=controls`,
    },
    {
      num: "02",
      tag: "Overlays",
      title: "Command menus & morphing cards.",
      desc: "Keyboard-first command palettes and shared-element card transitions that scale cleanly on any screen.",
      chips: ["Command Menu", "Morphing Card", "Keyboard Shortcuts", "Zero Jitter"],
      href: `/ui-kit/${featuredKit.slug}?cat=overlays`,
    },
    {
      num: "03",
      tag: "Feedback",
      title: "Status pills & stacked toast trays.",
      desc: "Interactive deployment capsules, swipe-to-dismiss toast stacks, and animated OTP verification inputs.",
      chips: ["Status Pill", "Toast Stack", "OTP Input", "Pricing Table"],
      href: `/ui-kit/${featuredKit.slug}?cat=feedback`,
    },
  ];

  const WORK_PILLARS = [
    {
      tag: "Interactive Toolkits",
      title: `${featuredKit.name} (${featuredKit.version})`,
      metric: `${totalComponents} live modules`,
      desc: "Modular React + Tailwind CSS + Framer Motion primitives built with dedicated interactive showcase pages and Dark/Light themes.",
      href: `/ui-kit/${featuredKit.slug}`,
      cta: "Open Showcase",
      Icon: Layers,
    },
    {
      tag: "Custom SaaS Frontends",
      title: "Next.js Product Engineering",
      metric: "Zero template bloat",
      desc: "End-to-end marketing sites, interactive dashboards, and design systems engineered for clarity, speed, and conversion.",
      href: "#inquiry",
      cta: "Book a Sprint",
      Icon: Code2,
    },
    {
      tag: "Motion Content Engine",
      title: "@sagarsolves Design Systems",
      metric: "60 FPS standard",
      desc: "Interactive UI patterns dissected and engineered cleanly — built directly into drop-in packages you can ship in minutes.",
      href: "/ui-kit",
      cta: "Browse Toolkits",
      Icon: Sparkles,
    },
  ];

  const FAQS = [
    {
      q: `What is included in ${featuredKit.name}?`,
      a: `You get all ${featuredKit.components.length} production-ready React + Tailwind CSS + Framer Motion components, full TypeScript source code, Dark and Light tokens, and lifetime v1.x updates.`,
    },
    {
      q: "How do I receive the files after buying a toolkit?",
      a: "Every toolkit ships as a clean, organized ZIP archive of standalone TypeScript (.tsx) files plus CSS tokens — ready to copy straight into your Next.js App Router or Vite project.",
    },
    {
      q: "Will new toolkits appear in separate showcase pages?",
      a: "Yes. Every Sagar Solves toolkit has its own dedicated showcase page under /ui-kit with live Dark/Light interactive embeds, file structure, and changelog.",
    },
    {
      q: "Can I use it for client and commercial projects?",
      a: "Yes. Your license covers unlimited personal and commercial SaaS or client builds, backed by a 14-day refund policy.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col">
      {/* ================================================================= */}
      {/* 1 & 2. UNIFIED HERO -> WHITE BORDER DISSOLVE -> BLUR STATEMENT   */}
      {/* ================================================================= */}
      <KoraHeroStatement
        bgImage={HERO_BG}
        statementText="Generic templates blend in. Great motion sets you apart."
        heroChildren={
          <>
            {/* Hero Main Content */}
            <div className="max-w-[1400px] w-full mx-auto my-auto py-4">
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: KORA_EASE }}
                className="text-[44px] sm:text-[64px] lg:text-[80px] font-bold tracking-[-0.04em] leading-[1.05] text-[#FFFFFA] max-w-4xl drop-shadow-[0_2px_20px_rgba(0,0,0,0.22)]"
              >
                Design systems &amp; UI
                <br />
                built to ship.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: KORA_EASE }}
                className="mt-5 text-[16px] sm:text-[18px] text-[#FFFFFA]/90 max-w-lg leading-[1.5] font-medium drop-shadow-[0_1px_10px_rgba(0,0,0,0.25)]"
              >
                Modular React UI toolkits and custom SaaS interfaces engineered by @sagarsolves.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: KORA_EASE }}
                className="mt-8 flex flex-wrap items-center gap-5"
              >
                <Link
                  href="/ui-kit"
                  className="group inline-flex items-center gap-3 h-[46px] px-6 rounded-[40px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] text-[15px] font-semibold transition-all active:scale-95 shadow-sm"
                >
                  <KoraRollText>Explore Toolkits</KoraRollText>
                  <span className="w-2 h-2 rounded-full bg-[#242424] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125" />
                </Link>

                <button
                  type="button"
                  onClick={() => openInquiry("Full SaaS Frontend")}
                  className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#FFFFFA] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <KoraRollText>Start a Project</KoraRollText>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </div>

            {/* Bottom Hero Bar: Verified Craft Specs Left + Live Featured Toolkit Card Right */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.26, ease: KORA_EASE }}
              className="relative z-10 max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6"
            >
              {/* Bottom Left */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/sagar_brand_avatar.jpg"
                    alt="Sagar Sailada"
                    className="w-9 h-9 rounded-full object-cover border-2 border-[#FFFFFA]"
                  />
                  <div>
                    <p className="text-[12px] text-[#5DC39B] font-semibold tracking-wide uppercase">
                      {totalKits} Flagship Toolkit · {totalComponents} Interactive Primitives
                    </p>
                    <p className="text-[13px] text-[#FFFFFA]/90 font-normal">
                      Handcrafted by Sagar Sailada (@sagarsolves)
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 text-[#FFFFFA]/80 text-[14px] font-medium tracking-tight">
                  <span>React 19</span>
                  <span>Next.js</span>
                  <span>Framer Motion</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>

              {/* Bottom Right: Floating Featured Toolkit Card with Authentic Mini Dark UI Preview */}
              <Link
                href={`/ui-kit/${featuredKit.slug}`}
                className="group w-full sm:w-[460px] min-h-[214px] rounded-[30px] bg-[#F5F5E9] border border-white/60 matte-surface-stone p-3.5 flex items-center gap-4 shadow-[0_24px_60px_rgba(0,0,0,0.28)] hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0"
              >
                <div className="w-[150px] sm:w-[172px] h-[186px] rounded-[20px] bg-[#1B1B1B] border border-black/10 p-3.5 flex flex-col justify-between shrink-0 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#5DC39B]">
                      {featuredKit.version}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#5DC39B]" />
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-lg bg-[#242424] border border-white/10 p-1.5 flex items-center justify-between text-[10px] text-[#FCFCFA]">
                      <span className="px-2 py-0.5 rounded bg-[#5DC39B] text-[#242424] font-semibold">
                        24h
                      </span>
                      <span className="text-white/50">7d</span>
                      <span className="text-white/50">30d</span>
                    </div>
                    <div className="rounded-lg bg-[#242424] border border-white/10 px-2.5 py-2 flex items-center justify-between text-[10px] text-[#FCFCFA]/85">
                      <span>⌘K Menu</span>
                      <span className="text-[#5DC39B] font-mono">60fps</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-white/45 font-medium">
                    Dark + Light Ready
                  </div>
                </div>

                <div className="flex-1 min-w-0 py-1 pr-2 flex flex-col justify-between min-h-[186px]">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#242424] text-[#FFFFFA] text-[11px] font-medium mb-2.5">
                      {featuredKit.badge}
                    </span>
                    <div className="text-[16px] font-semibold text-[#242424] leading-snug">
                      {featuredKit.name}
                    </div>
                    <p className="mt-1 text-[13px] text-[#616161] leading-[1.35] font-normal">
                      {featuredKit.components.length} animated React components built for SaaS speed.
                    </p>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[28px] font-normal tracking-tight text-[#242424]">
                        ${featuredKit.price}
                      </span>
                      <span className="text-[11px] text-[#616161] leading-tight">
                        One-time license
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#242424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </>
        }
      />

      {/* ================================================================= */}
      {/* 3. STICKY BEFORE vs AFTER COMPARISON                              */}
      {/* ================================================================= */}
      <StickyBeforeAfter componentCount={totalComponents} />

      {/* ================================================================= */}
      {/* 4. TOOLKITS SHOWCASE + COMPARISON BARS + STICKY SPLIT CARDS       */}
      {/* ================================================================= */}
      <section id="components" className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1280px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: KORA_EASE }}
            className="text-[52px] sm:text-[92px] lg:text-[120px] font-normal tracking-[-0.04em] leading-none text-[#242424] mb-10"
          >
            Toolkits.
          </motion.h2>

          <div className="max-w-3xl mb-10">
            <p className="text-[22px] sm:text-[28px] font-normal tracking-[-0.02em] leading-[1.3] text-[#242424]">
              Teams using Sagar UI Toolkits ship{" "}
              <span className="text-[#1E7B5A] font-medium">
                polished interactive interfaces 4× faster
              </span>{" "}
              without sacrificing motion quality.
            </p>
            <p className="text-[12px] text-[#616161] mt-2">
              *Production delivery speed benchmark per interactive SaaS module.
            </p>
          </div>

          <AnimatedComparisonBars />

          {/* Sticky Split Showcase Cards (01..03) with Looping UI Video Reels */}
          <div className="flex flex-col gap-8">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <StickyShowcaseCard
                key={item.num}
                item={{
                  ...item,
                  renderVisual: <ShowcaseVideoReel index={idx} />,
                }}
                idx={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. SELECTED WORK & ENGINEERING ARCHITECTURE PROOF                 */}
      {/* ================================================================= */}
      <section id="work" className="w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F3EE] text-[#616161] text-xs font-medium mb-4">
                Built to Production Standard
              </span>
              <h2 className="text-[36px] sm:text-[52px] font-normal tracking-[-0.03em] leading-[1.08] text-[#242424]">
                What we engineer at @sagarsolves.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openInquiry("Custom UI Kit / Design System")}
              className="self-start md:self-auto rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
            >
              Discuss a Custom Build →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORK_PILLARS.map((card) => {
              const Icon = card.Icon;
              const isAction = card.href === "#inquiry";
              return (
                <div
                  key={card.title}
                  className="rounded-[28px] bg-[#F5F5E9] border border-[#242424]/[0.06] matte-surface-stone p-7 flex flex-col justify-between min-h-[280px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="w-10 h-10 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.06] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#242424]" />
                      </span>
                      <span className="text-xs font-medium text-[#1E7B5A] bg-[#5DC39B]/20 px-3 py-1 rounded-full">
                        {card.metric}
                      </span>
                    </div>
                    <div className="text-xs text-[#616161] mb-1">{card.tag}</div>
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-[#242424]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#616161] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#242424]/[0.08]">
                    {isAction ? (
                      <button
                        type="button"
                        onClick={() => openInquiry("Full SaaS Frontend")}
                        className="text-sm font-medium text-[#242424] inline-flex items-center gap-1.5 hover:text-[#1E7B5A] transition-colors cursor-pointer"
                      >
                        {card.cta}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <Link
                        href={card.href}
                        className="text-sm font-medium text-[#242424] inline-flex items-center gap-1.5 hover:text-[#1E7B5A] transition-colors"
                      >
                        {card.cta}
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. DARK PRICING SECTION (Exact Kora #242424 Rounded Block)        */}
      {/* ================================================================= */}
      <section id="pricing" className="w-full py-12 px-4 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: KORA_EASE }}
          className="max-w-[1320px] mx-auto rounded-[30px] bg-[#242424] border border-white/[0.07] matte-surface-dark text-[#FFFFFA] p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selector with layoutId Spring Highlight */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FCFCFA] rounded-3xl p-2 space-y-1.5 text-[#242424]">
                <button
                  type="button"
                  onClick={() => setSelectedPlan("kit")}
                  className="relative w-full p-4 rounded-2xl flex items-center justify-between text-left cursor-pointer group"
                >
                  {selectedPlan === "kit" && (
                    <motion.span
                      layoutId="pricing-tier-highlight"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#F4F3EE]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-medium">
                        {featuredKit.name} {featuredKit.version}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#5DC39B] text-[#242424] text-[11px] font-semibold">
                        Popular
                      </span>
                    </div>
                    <div className="text-[12px] text-[#616161] mt-0.5">
                      One-time payment · ${featuredKit.price}
                    </div>
                  </div>
                  <span
                    className={`relative z-10 w-4 h-4 rounded-full border-2 transition-colors duration-200 ${
                      selectedPlan === "kit"
                        ? "bg-[#5DC39B] border-[#5DC39B]"
                        : "border-[#242424]/20"
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan("studio")}
                  className="relative w-full p-4 rounded-2xl flex items-center justify-between text-left cursor-pointer group"
                >
                  {selectedPlan === "studio" && (
                    <motion.span
                      layoutId="pricing-tier-highlight"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#F4F3EE]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="text-[15px] font-medium">Custom UI Engineering</div>
                    <div className="text-[12px] text-[#616161] mt-0.5">
                      Bespoke product &amp; motion sprint
                    </div>
                  </div>
                  <span
                    className={`relative z-10 w-4 h-4 rounded-full border-2 transition-colors duration-200 ${
                      selectedPlan === "studio"
                        ? "bg-[#5DC39B] border-[#5DC39B]"
                        : "border-[#242424]/20"
                    }`}
                  />
                </button>
              </div>

              <p className="text-[15px] text-white/85 leading-relaxed">
                Every toolkit license includes{" "}
                <span className="text-[#5DC39B] font-medium">lifetime updates</span> and a{" "}
                <Link href="/refund" className="underline hover:text-white">
                  14-day refund guarantee
                </Link>
                .
              </p>

              <div className="flex items-center gap-3 pt-2">
                <img
                  src="/images/sagar_brand_avatar.jpg"
                  alt="Sagar Sailada"
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <div className="text-[14px] font-medium text-[#FFFFFA]">Sagar Sailada</div>
                  <div className="text-[12px] text-white/60">Founder, @sagarsolves</div>
                </div>
              </div>
            </div>

            {/* Right Plan Detail */}
            <div className="lg:col-span-7 rounded-3xl bg-white/[0.04] border border-white/[0.08] p-7 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedPlan}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: KORA_EASE }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
                    <div>
                      <div className="text-[12px] text-white/60 mb-1">
                        {selectedPlan === "kit" ? "One-time license" : "Custom sprint"}
                      </div>
                      <div className="text-[48px] sm:text-[56px] font-normal tracking-[-0.03em] leading-none">
                        {selectedPlan === "kit" ? `$${featuredKit.price}` : "Custom"}
                      </div>
                    </div>

                    {selectedPlan === "kit" ? (
                      <Link
                        href={`/ui-kit/${featuredKit.slug}`}
                        className="group h-[56px] px-8 rounded-[40px] bg-[#FCFCFA] hover:bg-[#F4F3EE] text-[#242424] text-[14px] font-medium text-center transition-colors inline-flex items-center justify-center"
                      >
                        <KoraRollText>Inspect Toolkit</KoraRollText>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openInquiry("Custom UI Engineering")}
                        className="group h-[56px] px-8 rounded-[40px] bg-[#5DC39B] hover:bg-[#52b58e] text-[#242424] text-[14px] font-semibold text-center transition-colors inline-flex items-center justify-center cursor-pointer"
                      >
                        <KoraRollText>Book a Sprint</KoraRollText>
                      </button>
                    )}
                  </div>

                  <p className="text-[14px] text-white/75 mt-6 mb-8 leading-relaxed max-w-lg">
                    {selectedPlan === "kit"
                      ? `Instant access to all ${featuredKit.components.length} animated React components with TypeScript, Tailwind CSS, and Framer Motion.`
                      : "Work directly with Sagar to architect your SaaS frontend, landing page, or custom design system."}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] text-white/90">
                    {(selectedPlan === "kit"
                      ? [
                          `${featuredKit.components.length} Animated React Components`,
                          "Full TypeScript Source",
                          "Dark & Light Mode Ready",
                          "Unlimited Commercial Projects",
                          "Lifetime Free Updates",
                        ]
                      : [
                          "Full Next.js + Motion Build",
                          "Custom Component Library",
                          "60 FPS Micro-Interactions",
                          "Direct Async / Call Updates",
                          "Clean Production Handover",
                        ]
                    ).map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* 7. FAQ SECTION                                                    */}
      {/* ================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
        <div className="max-w-[900px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: KORA_EASE }}
            className="text-[64px] sm:text-[96px] font-normal tracking-[-0.04em] text-center text-[#242424] mb-12"
          >
            FAQ
          </motion.h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: KORA_EASE }}
                  className="rounded-[24px] bg-[#F5F5E9] border border-[#242424]/[0.05] matte-surface-stone overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium text-[#242424]">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="w-7 h-7 rounded-full bg-[#FCFCFA] text-[#242424] flex items-center justify-center shrink-0"
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </motion.span>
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
                        <p className="px-6 pb-5 text-[14px] text-[#616161] leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. KORA MINT-FRAMED FOOTER                                        */}
      {/* ================================================================= */}
      <Footer />
    </main>
  );
}
