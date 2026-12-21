"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { RisographCanvas } from "@/components/RisographCanvas";
import { BRAND, MEDIUM_CONFIG, YOUTUBE_CONFIG } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

interface ProofLink {
  label: string;
  meta: string;
  href: string;
  external?: boolean;
}

interface ScrollSkillCard {
  index: string;
  title: string;
  tools: string[];
  proof: ProofLink;
}

const SCROLL_CARDS: ScrollSkillCard[] = [
  {
    index: "01",
    title: "Next.js & TypeScript",
    tools: ["Next.js", "React", "TypeScript"],
    proof: { label: "Projects", meta: "GitHub Live", href: "/projects" },
  },
  {
    index: "02",
    title: "Motion Engineering",
    tools: ["Framer Motion", "Tailwind", "GSAP"],
    proof: { label: "UI Reels", meta: "@sagarsolves", href: "/content?tab=instagram" },
  },
  {
    index: "03",
    title: "Canvas & WebGL",
    tools: ["HTML5 Canvas", "Three.js", "R3F"],
    proof: { label: "Live Canvas", meta: "Homepage", href: "/" },
  },
  {
    index: "04",
    title: "AI Orchestration",
    tools: ["Python", "LLM Pipelines", "APIs"],
    proof: {
      label: "ai-video-orchestrator",
      meta: "GitHub",
      href: "https://github.com/SaisagarYT/ai-video-orchestrator",
      external: true,
    },
  },
  {
    index: "05",
    title: "Agentic Tooling",
    tools: ["Node.js", "Chrome", "MCP"],
    proof: {
      label: "AgenticBrowser",
      meta: "GitHub",
      href: "https://github.com/SaisagarYT/AgenticBrowser",
      external: true,
    },
  },
  {
    index: "06",
    title: "Technical Writing",
    tools: ["Medium", "Research"],
    proof: { label: "29 Stories", meta: "Writing", href: "/writing" },
  },
  {
    index: "07",
    title: "Blender 3D",
    tools: ["Python API", "EEVEE", "Physics"],
    proof: { label: "@Telusu3D", meta: "YouTube", href: "/content?tab=youtube" },
  },
  {
    index: "08",
    title: "Remotion Video",
    tools: ["Remotion", "FFmpeg", "Whisper"],
    proof: {
      label: "VideoGenerator",
      meta: "GitHub",
      href: "https://github.com/SaisagarYT/VideoGenerator",
      external: true,
    },
  },
];

const MARQUEE_ROW_A = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Three.js",
  "Canvas",
];

const MARQUEE_ROW_B = [
  "Python",
  "Blender 3D",
  "EEVEE",
  "Remotion",
  "FFmpeg",
  "LLM Pipelines",
  "MCP",
  "Node.js",
];

const CHAPTERS = [
  {
    num: "01",
    track: "Frontend & Motion",
    headline: "Built in code.",
    links: [
      { label: "sagarsolves Hub", meta: "Cloudflare Pages", href: "/", external: false },
      { label: "Projects Index", meta: "GitHub API", href: "/projects", external: false },
      { label: "Personal Finance", meta: "TypeScript App", href: "https://personalfinance-7qq.pages.dev", external: true },
    ],
  },
  {
    num: "02",
    track: "AI & Automation",
    headline: "Systems that ship.",
    links: [
      { label: "Okatsu", meta: "Script → Video", href: "https://github.com/SaisagarYT/Okatsu", external: true },
      { label: "DeepSeek Clone", meta: "AI Web App", href: "https://deepseek-clone-44n.pages.dev", external: true },
      { label: "Medium", meta: MEDIUM_CONFIG.handle, href: "/writing", external: false },
    ],
  },
  {
    num: "03",
    track: "3D & Video",
    headline: "Moving frames.",
    links: [
      { label: "Telusu3D", meta: YOUTUBE_CONFIG.handle, href: "/content?tab=youtube", external: false },
      { label: "Instagram Reels", meta: "@sagarsolves", href: "/content?tab=instagram", external: false },
      { label: "GitHub", meta: BRAND.socials.github.replace("https://", ""), href: BRAND.socials.github, external: true },
    ],
  },
];

export default function SkillsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTitleY = useTransform(heroProgress, [0, 1], [0, -56]);
  const heroTitleOpacity = useTransform(heroProgress, [0, 0.9], [1, 0.25]);
  const heroArtY = useTransform(heroProgress, [0, 1], [0, 64]);
  const heroArtScale = useTransform(heroProgress, [0, 1], [1, 1.06]);
  const heroLineScale = useSpring(heroProgress, { stiffness: 180, damping: 30 });

  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const parent = track?.parentElement;
      if (!track || !parent) return;
      const style = window.getComputedStyle(parent);
      const padX =
        parseFloat(style.paddingLeft || "0") + parseFloat(style.paddingRight || "0");
      const innerWidth = parent.clientWidth - padX;
      // Exact horizontal travel: 0 = card 01 flush left, -maxShift = card 08 flush right
      const overflow = Math.max(0, track.scrollWidth - innerWidth);
      setMaxShift(overflow);
    };
    measure();
    window.addEventListener("resize", measure);
    const ro =
      typeof ResizeObserver !== "undefined" && trackRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  });
  // Direct 1:1 scroll link (zero spring lag on reverse scroll so card 01 is always visible at top)
  const trackX = useTransform(galleryProgress, [0, 1], [0, -maxShift]);
  const progressBarScaleX = useTransform(galleryProgress, [0, 1], [0.06, 1]);

  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: marqueeProgress } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  const marqueeXLeft = useTransform(marqueeProgress, [0, 1], ["6%", "-22%"]);
  const marqueeXRight = useTransform(marqueeProgress, [0, 1], ["-22%", "6%"]);

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans overflow-x-clip">
      <motion.div
        style={{ scaleX: heroLineScale, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#5DC39B] z-40 pointer-events-none"
      />

      {/* SECTION 1: EDITORIAL SPLIT KINETIC HERO */}
      <section
        ref={heroRef}
        className="relative max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-16 sm:pb-20 min-h-[82vh] flex items-center"
      >
        <div className="w-full rounded-[34px] sm:rounded-[40px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2.5 sm:p-3 overflow-hidden shadow-[0_24px_70px_rgba(36,36,36,0.06)]">
          <div className="relative rounded-[26px] sm:rounded-[30px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px] sm:min-h-[600px]">
            {/* Subtle Architectural Hairline Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #242424 1px, transparent 1px), linear-gradient(to bottom, #242424 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* LEFT: Monumental Display Title + Clean Hairline Discipline Index */}
            <motion.div
              style={{ y: heroTitleY, opacity: heroTitleOpacity }}
              className="relative z-10 lg:col-span-7 p-7 sm:p-11 lg:p-14 flex flex-col justify-between gap-12 will-change-transform"
            >
              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#616161]">
                  Sagar Sailada · Capabilities
                </div>
                <h1 className="text-[clamp(4.2rem,9.6vw,8.4rem)] font-semibold tracking-[-0.058em] leading-[0.86] text-[#242424]">
                  Skills<span className="text-[#5DC39B]">.</span>
                </h1>
              </div>

              <div className="divide-y divide-[#242424]/[0.1] border-t border-[#242424]/[0.1] max-w-lg">
                {[
                  { n: "01", label: "Frontend & Motion", meta: "Next.js · Framer · Three.js" },
                  { n: "02", label: "AI & Automation", meta: "Python · LLMs · MCP" },
                  { n: "03", label: "3D & Video", meta: "Blender · Remotion · FFmpeg" },
                ].map((item) => (
                  <div
                    key={item.n}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-xs font-mono text-[#1E7B5A] tabular-nums">
                        {item.n}
                      </span>
                      <span className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#242424]">
                        {item.label}
                      </span>
                    </div>
                    <span className="hidden sm:inline text-xs font-mono text-[#616161] shrink-0">
                      {item.meta}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Tactile Matte Risograph Visual Slab with Counter-Parallax */}
            <div className="relative lg:col-span-5 p-3 sm:p-4 flex">
              <div className="relative flex-1 min-h-[300px] lg:min-h-full rounded-[22px] sm:rounded-[24px] overflow-hidden bg-[#1E211F] border border-[#242424]/[0.08]">
                <motion.div
                  style={{ y: heroArtY, scale: heroArtScale }}
                  className="absolute inset-0 will-change-transform"
                >
                  <RisographCanvas
                    baseColor={[26, 36, 32]}
                    blobs={[
                      { x: 0.25, y: 0.2, radius: 1.05, color: [93, 195, 155] },
                      { x: 0.85, y: 0.78, radius: 1.1, color: [36, 62, 54] },
                      { x: 0.75, y: 0.16, radius: 0.7, color: [228, 224, 210] },
                    ]}
                    seed={412}
                    className="w-full h-full"
                  />
                </motion.div>

                {/* Minimal Top/Bottom Corner Metrics inside Art Slab */}
                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between text-[#FCFCFA]">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#FCFCFA]/75">
                    <span>Index</span>
                    <span>2026</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/20">
                    <div>
                      <div className="text-[42px] sm:text-[52px] font-semibold tracking-[-0.05em] leading-none tabular-nums">
                        08
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#FCFCFA]/70 mt-1.5">
                        Core Stacks
                      </div>
                    </div>
                    <div>
                      <div className="text-[42px] sm:text-[52px] font-semibold tracking-[-0.05em] leading-none tabular-nums text-[#5DC39B]">
                        03
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#FCFCFA]/70 mt-1.5">
                        Disciplines
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PINNED HORIZONTAL SCROLL GALLERY */}
      <section
        ref={galleryRef}
        className="hidden md:block relative h-[380vh] bg-[#F4F3EE] border-y border-[#242424]/[0.07]"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-8 lg:px-12">
          <div className="flex items-center justify-between gap-6 mb-10 max-w-[1440px] w-full mx-auto">
            <h2 className="text-[28px] lg:text-[34px] font-semibold tracking-[-0.035em] text-[#242424]">
              Stack<span className="text-[#5DC39B]">.</span>
            </h2>
            <div className="w-40 lg:w-52 h-1.5 rounded-full bg-[#242424]/[0.1] overflow-hidden">
              <motion.div
                style={{ scaleX: progressBarScaleX, transformOrigin: "0% 50%" }}
                className="h-full bg-[#5DC39B] rounded-full will-change-transform"
              />
            </div>
          </div>

          <motion.div
            ref={trackRef}
            style={{ x: trackX }}
            className="flex gap-6 will-change-transform w-max"
          >
            {SCROLL_CARDS.map((card) => {
              const footer = (
                <div className="pt-5 border-t border-[#242424]/[0.08] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-semibold text-[#242424]">
                      {card.proof.label}
                    </div>
                    <div className="text-[11px] font-mono text-[#616161]">
                      {card.proof.meta}
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#242424] group-hover:bg-[#5DC39B] text-[#FCFCFA] group-hover:text-[#1E211F] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </div>
              );

              return (
                <article
                  key={card.index}
                  className="group relative w-[360px] lg:w-[400px] h-[400px] shrink-0 rounded-[32px] bg-[#FCFCFA] text-[#242424] border border-[#242424]/[0.07] matte-surface-light p-8 flex flex-col justify-between overflow-hidden shadow-[0_18px_50px_rgba(36,36,36,0.05)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-5 -right-2 text-[128px] font-bold tracking-[-0.06em] leading-none text-[#242424]/[0.04]"
                  >
                    {card.index}
                  </span>

                  <div className="relative z-10 space-y-6">
                    <span className="text-xs font-mono text-[#1E7B5A]">{card.index}</span>
                    <h3 className="text-[30px] lg:text-[34px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]">
                      {card.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {card.tools.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.05] text-[11.5px] font-mono text-[#242424]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {card.proof.external ? (
                    <a
                      href={card.proof.href}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 block"
                    >
                      {footer}
                    </a>
                  ) : (
                    <Link href={card.proof.href} className="relative z-10 block">
                      {footer}
                    </Link>
                  )}
                </article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MOBILE FALLBACK */}
      <section className="md:hidden px-4 py-12 bg-[#F4F3EE] border-y border-[#242424]/[0.07] space-y-3">
        {SCROLL_CARDS.map((card) => (
          <motion.div
            key={card.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.36, ease: KORA_EASE }}
            className="rounded-[24px] bg-[#FCFCFA] text-[#242424] border border-[#242424]/[0.07] matte-surface-light p-6 flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-[11px] font-mono opacity-60">{card.index}</div>
              <div className="text-[20px] font-semibold tracking-[-0.025em]">{card.title}</div>
            </div>
            {card.proof.external ? (
              <a
                href={card.proof.href}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <Link
                href={card.proof.href}
                className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </motion.div>
        ))}
      </section>

      {/* SECTION 3: OPPOSING SCROLL MARQUEE */}
      <section
        ref={marqueeRef}
        className="py-20 sm:py-28 bg-[#FCFCFA] overflow-hidden space-y-5 border-b border-[#242424]/[0.07]"
      >
        <motion.div
          style={{ x: marqueeXLeft }}
          className="flex items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform"
        >
          {[...MARQUEE_ROW_A, ...MARQUEE_ROW_A].map((item, i) => (
            <span
              key={`a-${i}`}
              className="text-[clamp(2rem,4.8vw,4.2rem)] font-semibold tracking-[-0.04em] text-[#242424]/85 inline-flex items-center gap-8 sm:gap-12"
            >
              <span>{item}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#5DC39B]" />
            </span>
          ))}
        </motion.div>

        <motion.div
          style={{ x: marqueeXRight }}
          className="flex items-center gap-8 sm:gap-12 whitespace-nowrap will-change-transform"
        >
          {[...MARQUEE_ROW_B, ...MARQUEE_ROW_B].map((item, i) => (
            <span
              key={`b-${i}`}
              className="text-[clamp(2rem,4.8vw,4.2rem)] font-semibold tracking-[-0.04em] text-[#242424]/28 inline-flex items-center gap-8 sm:gap-12"
            >
              <span>{item}</span>
              <span className="w-2 h-2 rounded-full bg-[#242424]/20" />
            </span>
          ))}
        </motion.div>
      </section>

      {/* SECTION 4: MINIMAL STICKY 3-ACT PROOF CHAPTERS */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-10 py-24 sm:py-32 space-y-24 sm:space-y-28">
        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[48px] sm:text-[60px] font-semibold tracking-[-0.05em] leading-none text-[#5DC39B] tabular-nums">
                  {chapter.num}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]">
                  {chapter.track}
                </span>
              </div>
              <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#242424]">
                {chapter.headline}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {chapter.links.map((link, idx) => {
                const inner = (
                  <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: KORA_EASE }}
                    className="group rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-1.5"
                  >
                    <div className="rounded-[18px] bg-[#FCFCFA] group-hover:bg-[#1E211F] border border-[#242424]/[0.05] px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 transition-colors duration-300">
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="text-[19px] sm:text-[22px] font-semibold tracking-[-0.025em] text-[#242424] group-hover:text-[#FCFCFA] truncate transition-colors">
                          {link.label}
                        </span>
                        <span className="text-xs font-mono text-[#616161] group-hover:text-[#FCFCFA]/55 shrink-0 transition-colors">
                          {link.meta}
                        </span>
                      </div>
                      <span className="w-10 h-10 rounded-full bg-[#F4F3EE] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 transition-colors">
                        <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    </div>
                  </motion.div>
                );

                return link.external ? (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="block">
                    {inner}
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className="block">
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
