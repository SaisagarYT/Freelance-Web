"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Check, X } from "lucide-react";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export interface ShowcaseItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  chips: string[];
  href?: string;
  image?: string;
  renderVisual?: React.ReactNode;
}

/* -------------------------------------------------------------------------- */
/* 0. KoraHeroAtmosphere — Ambient video-like drifting glow & scale layer     */
/* -------------------------------------------------------------------------- */
export function KoraHeroAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Gentle breathing light-field drift */}
      <motion.div
        animate={{
          scale: [1, 1.07, 1.02, 1],
          opacity: [0.65, 0.85, 0.7, 0.65],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -inset-12 will-change-transform"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 42%, rgba(93, 195, 155, 0.14) 0%, rgba(245, 184, 100, 0.08) 45%, transparent 78%)",
        }}
      />

      {/* Primary Mint (#5DC39B) drifting atmospheric orb */}
      <motion.div
        animate={{
          x: ["-6%", "8%", "-2%", "-6%"],
          y: ["-4%", "6%", "10%", "-4%"],
          scale: [1, 1.16, 0.96, 1],
          opacity: [0.34, 0.52, 0.38, 0.34],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[18%] -left-[10%] w-[62vw] max-w-[820px] aspect-square rounded-full blur-[110px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(93, 195, 155, 0.42) 0%, rgba(93, 195, 155, 0.14) 48%, transparent 72%)",
        }}
      />

      {/* Secondary Warm Amber soft radial glow */}
      <motion.div
        animate={{
          x: ["6%", "-7%", "4%", "6%"],
          y: ["5%", "-6%", "3%", "5%"],
          scale: [1.04, 0.94, 1.14, 1.04],
          opacity: [0.28, 0.44, 0.32, 0.28],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-[22%] -right-[8%] w-[58vw] max-w-[780px] aspect-square rounded-full blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(244, 182, 98, 0.36) 0%, rgba(235, 152, 68, 0.12) 48%, transparent 74%)",
        }}
      />

      {/* Subtle Mint accent highlight drifting across upper-right */}
      <motion.div
        animate={{
          x: ["0%", "-10%", "6%", "0%"],
          y: ["0%", "8%", "-5%", "0%"],
          scale: [0.95, 1.12, 1, 0.95],
          opacity: [0.2, 0.36, 0.24, 0.2],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[12%] right-[14%] w-[36vw] max-w-[520px] aspect-square rounded-full blur-[95px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(93, 195, 155, 0.28) 0%, rgba(244, 182, 98, 0.12) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. KoraRollText — Dual-span vertical rolling text on group-hover           */
/* -------------------------------------------------------------------------- */
export function KoraRollText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="inline-block absolute left-0 top-full w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. KoraHeroStatement — Unified 240vh Hero -> Borderless Zoom/Blur Statement */
/* -------------------------------------------------------------------------- */
function StatementWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  const filter = useTransform(progress, range, ["blur(12px)", "blur(0px)"]);
  const y = useTransform(progress, range, [18, 0]);

  return (
    <motion.span
      style={{ opacity, filter, y }}
      className="inline-block mr-[0.26em] last:mr-0 will-change-[opacity,filter,transform]"
    >
      {word}
    </motion.span>
  );
}

export function KoraHeroStatement({
  bgImage,
  statementText,
  heroChildren,
}: {
  bgImage: string;
  statementText: string;
  heroChildren: React.ReactNode;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Phase 1 [0 -> 0.35]: Generous white border frame & rounded corners dissolve to full-bleed
  const framePadding = useTransform(scrollYProgress, [0, 0.34], [24, 0]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.34], [32, 0]);

  // Hero content gently lifts and fades out [0.12 -> 0.38]
  const heroOpacity = useTransform(scrollYProgress, [0.12, 0.38], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0.12, 0.38], [0, -40]);
  const heroPointerEvents = useTransform(scrollYProgress, (v) =>
    v > 0.32 ? "none" : "auto"
  );

  // Single background image zooms, dims, and blurs into darker aura [0.22 -> 0.65]
  const bgScale = useTransform(scrollYProgress, [0, 0.65, 1], [1.02, 1.13, 1.16]);
  const bgFilter = useTransform(
    scrollYProgress,
    [0.18, 0.55, 1],
    ["blur(0px)", "blur(16px)", "blur(20px)"]
  );
  const bgOpacity = useTransform(scrollYProgress, [0.18, 0.58, 1], [1, 0.92, 0.88]);
  const darkAuraOpacity = useTransform(scrollYProgress, [0.15, 0.55, 1], [0.06, 0.22, 0.28]);

  // Phase 2 [0.42 -> 0.85]: Statement words blur-reveal over the darkened aura
  const words = statementText.split(" ");
  const wordStartBase = 0.42;
  const wordWindow = 0.14;
  const wordStep = (0.86 - wordStartBase - wordWindow) / Math.max(1, words.length - 1);

  return (
    <section ref={containerRef} className="relative w-full h-[240vh] bg-[#FCFCFA]">
      <motion.div
        style={{ padding: framePadding }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#FCFCFA] will-change-[padding]"
      >
        <motion.div
          style={{ borderRadius: frameRadius }}
          className="relative w-full h-full overflow-hidden bg-[#242424] will-change-[border-radius]"
        >
          {/* Single Shared Atmospheric Background */}
          <motion.img
            src={bgImage}
            alt=""
            aria-hidden="true"
            style={{ scale: bgScale, filter: bgFilter, opacity: bgOpacity }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-[transform,filter,opacity]"
          />

          <KoraHeroAtmosphere />

          {/* Readability Scrim for Hero Left/Bottom Text */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none"
          />

          {/* Dynamic Darkening Aura Scrim */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: darkAuraOpacity }}
            className="absolute inset-0 bg-[#121516] pointer-events-none will-change-opacity"
          />

          {/* Layer A: Hero Content (Fades out on scroll) */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
            className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-8 sm:pb-10"
          >
            {heroChildren}
          </motion.div>

          {/* Layer B: Statement Text (Bold blur-reveal over darkened aura) */}
          <div className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 pointer-events-none">
            <h2 className="max-w-5xl mx-auto text-center text-[36px] sm:text-[56px] lg:text-[74px] font-bold tracking-[-0.03em] leading-[1.08] text-[#FFFFFA] drop-shadow-[0_2px_16px_rgba(0,0,0,0.28)]">
              {words.map((word, idx) => {
                const start = wordStartBase + idx * wordStep;
                const end = Math.min(0.88, start + wordWindow);
                return (
                  <StatementWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </h2>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. StickyBeforeAfter — Crisp staggered spring Before/After cards           */
/* -------------------------------------------------------------------------- */
export function StickyBeforeAfter({ componentCount = 10 }: { componentCount?: number }) {
  return (
    <section className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#FCFCFA]">
      <div className="max-w-[1200px] w-full mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
          className="text-[34px] sm:text-[52px] lg:text-[68px] font-normal tracking-[-0.03em] leading-[1.05] text-center mb-10 sm:mb-14"
        >
          <span className="text-[#242424]">What changes when</span>
          <br />
          <span className="text-[#616161]">you use Sagar UI Kit.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before Card */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 240, damping: 26, mass: 0.9 }}
            whileHover={{
              y: -4,
              transition: { type: "spring", stiffness: 360, damping: 26 },
            }}
            className="rounded-[30px] bg-[#F5F5E9] border border-[#242424]/[0.06] matte-surface-stone p-9 sm:p-12 flex flex-col justify-between min-h-[480px] lg:min-h-[540px] will-change-transform transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(36,36,36,0.08)]"
          >
            <div>
              <div className="text-[12px] text-[#616161] mb-2">Before</div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="w-5 h-5 rounded-full bg-[#242424]/15 flex items-center justify-center text-[10px] font-bold text-[#242424]">
                  —
                </span>
                <span className="text-[15px] font-medium text-[#242424]">From scratch</span>
              </div>
              <h3 className="text-[36px] sm:text-[45px] font-normal tracking-[-0.03em] leading-[1.08] text-[#242424]">
                Guessing what feels premium.
              </h3>
            </div>

            <ul className="space-y-3.5 mt-10 sm:mt-12">
              {[
                "Hours tweaking spring physics that still jitter.",
                "Inconsistent radii, shadows, and dark mode colors.",
                "Heavy third-party dependencies slowing down builds.",
                "Every new project starts from zero.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-[#616161]">
                  <span className="w-5 h-5 rounded-full bg-[#242424] text-[#FFFFFA] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* After Card */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 26,
              mass: 0.9,
              delay: 0.12,
            }}
            whileHover={{
              y: -4,
              transition: { type: "spring", stiffness: 360, damping: 26 },
            }}
            className="rounded-[30px] bg-[#242424] border border-white/[0.07] matte-surface-dark text-[#FCFCFA] p-9 sm:p-12 flex flex-col justify-between min-h-[480px] lg:min-h-[540px] will-change-transform shadow-[0_24px_60px_rgba(36,36,36,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_72px_rgba(36,36,36,0.24)]"
          >
            <div>
              <div className="text-[12px] text-white/60 mb-2">After</div>
              <div className="inline-flex items-center gap-2 mb-6">
                <img
                  src="/images/sagar_brand_avatar.jpg"
                  alt="Sagar Solves"
                  className="w-6 h-6 rounded-full object-cover border border-white/20"
                />
                <span className="text-[15px] font-medium text-[#FFFFFA]">
                  sagarsolves
                </span>
              </div>
              <h3 className="text-[36px] sm:text-[45px] font-normal tracking-[-0.03em] leading-[1.08] text-[#FCFCFA]">
                Shipping 60 FPS SaaS polish in minutes.
              </h3>
            </div>

            <ul className="space-y-3.5 mt-10 sm:mt-12">
              {[
                `${componentCount}+ interactive React components ready to copy-paste.`,
                "Tuned Framer Motion springs with zero layout shift.",
                "Clean Tailwind + TypeScript with Dark & Light support.",
                "Lifetime updates and unlimited commercial use.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-white/85">
                  <span className="w-5 h-5 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. AnimatedComparisonBars — Mint 100% & Stone 48% bars on whileInView      */
/* -------------------------------------------------------------------------- */
export function AnimatedComparisonBars() {
  return (
    <div className="space-y-3 mb-20">
      <div className="w-full overflow-hidden rounded-2xl">
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: KORA_EASE }}
          className="bg-[#5DC39B] matte-surface-mint text-[#242424] rounded-2xl px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-[14px] font-semibold whitespace-nowrap"
        >
          <span>Delivery speed · Sagar Toolkits</span>
          <span>4× faster (~15 mins)</span>
        </motion.div>
      </div>

      <div className="w-full overflow-hidden rounded-2xl">
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "36%" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.12, ease: KORA_EASE }}
          className="min-w-[240px] bg-[#E7E6E1] matte-surface-stone text-[#242424] rounded-2xl px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-[14px] font-medium whitespace-nowrap"
        >
          <span>From scratch</span>
          <span>6+ hrs</span>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. StickyShowcaseCard — Sticky top-20 card stack with depth & image zoom   */
/* -------------------------------------------------------------------------- */
export function StickyShowcaseCard({
  item,
  idx,
  renderVisual,
}: {
  item: ShowcaseItem;
  idx: number;
  renderVisual?: React.ReactNode;
}) {
  const visual = renderVisual ?? item.renderVisual;

  return (
    <div
      style={{ zIndex: 10 + idx }}
      className="lg:sticky lg:top-[96px] rounded-[40px] bg-[#F5F5E9] border border-[#242424]/[0.06] matte-surface-stone p-[10px] shadow-[0_-10px_36px_rgba(36,36,36,0.06)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[10px] items-stretch">
        {/* Left Column: #FFFFFA Inner Card + Separate Full-Width Mint CTA */}
        <div className="lg:col-span-6 flex flex-col gap-[10px]">
          <div className="flex-1 rounded-[30px] bg-[#FFFFFA] border border-[#242424]/[0.05] matte-surface-light p-8 sm:p-12 flex flex-col justify-between min-h-[420px] lg:min-h-[540px]">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1.5 rounded-full bg-[#F5F5E9] text-[12px] font-medium text-[#242424]">
                  {item.tag}
                </span>
                <span className="text-[15px] font-medium text-[#242424]">
                  {item.num}
                </span>
              </div>
              <h3 className="text-[28px] sm:text-[34px] font-normal tracking-[-0.025em] leading-[1.15] text-[#242424] mb-3">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#616161] leading-relaxed max-w-md">
                {item.desc}
              </p>
            </div>

            <div className="mt-10">
              <div className="text-[12px] font-medium text-[#242424] mb-3">
                What&apos;s inside
              </div>
              <div className="flex flex-wrap gap-2">
                {item.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-1.5 rounded-full bg-[#F5F5E9] text-[12px] text-[#242424]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link
            href={item.href ?? "/projects"}
            className="group h-[56px] w-full rounded-[30px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 transition-colors duration-300 shrink-0"
          >
            <KoraRollText>Preview Live</KoraRollText>
            <span className="w-2 h-2 rounded-full bg-[#242424] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125" />
          </Link>
        </div>

        {/* Right Column: Full-Height 30px Rounded Visual Stage (Matte Printed Finish) */}
        <div className="relative lg:col-span-6 rounded-[30px] overflow-hidden min-h-[480px] lg:min-h-[606px] h-full group bg-[#EAE8E1]">
          {visual ? (
            visual
          ) : item.image ? (
            <>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover contrast-[0.93] saturate-[0.86] brightness-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              {/* Subtle tactile matte paper-grain finish */}
              <div
                aria-hidden="true"
                style={{
                  backgroundImage: "var(--matte-grain-svg)",
                  backgroundRepeat: "repeat",
                  backgroundSize: "170px 170px",
                }}
                className="absolute inset-0 opacity-[0.22] mix-blend-overlay pointer-events-none"
              />
              {/* Soft matte highlight lift + inner print rim */}
              <div
                aria-hidden="true"
                style={{
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,250,0.22), inset 0 -1px 0 rgba(24,22,18,0.14)",
                }}
                className="absolute inset-0 rounded-[30px] bg-[#F4F3EE]/[0.05] pointer-events-none"
              />
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
