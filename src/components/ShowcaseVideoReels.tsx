"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import {
  Check,
  Command,
  KeyRound,
  Layers,
  Loader2,
  Rocket,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  SunMoon,
} from "lucide-react";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;
const KORA_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.85,
} as const;

/* -------------------------------------------------------------------------- */
/* Shared Kora Dark Stage Frame                                               */
/* -------------------------------------------------------------------------- */
function StageFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full h-full min-h-[480px] lg:min-h-[606px] rounded-[30px] overflow-hidden bg-[#1B1B1B] border border-[#FFFFFA]/[0.08] matte-surface-dark p-6 sm:p-8 flex flex-col justify-between select-none">
      {/* Subtle Kora Mint & Ivory atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(93, 195, 155, 0.11), transparent 58%), radial-gradient(circle at 85% 100%, rgba(252, 252, 250, 0.04), transparent 50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(252, 252, 250, 0.7) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top Stage Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#FCFCFA]/45">
          {label}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#242424] border border-[#FFFFFA]/10 text-[10px] font-medium tracking-[0.12em] uppercase text-[#FCFCFA]/65">
          AUTO-PLAY DEMO
        </span>
      </div>

      {/* Stage Canvas */}
      <div className="relative z-10 flex-1 flex flex-col justify-center py-4">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 01. Controls Reel — Spring Tab Bar + Hold-to-Confirm + Floating Dock       */
/* -------------------------------------------------------------------------- */
const RANGE_TABS = [
  { id: "24h", label: "24h", metric: "14.2k", delta: "+18%" },
  { id: "7d", label: "7d", metric: "96.8k", delta: "+34%" },
  { id: "30d", label: "30d", metric: "412k", delta: "+62%" },
] as const;

const DOCK_ITEMS = [
  { id: "layers", label: "Layers", Icon: Layers },
  { id: "cmd", label: "Shortcuts", Icon: Command },
  { id: "tune", label: "Physics", Icon: SlidersHorizontal },
  { id: "fx", label: "Polish", Icon: Sparkles },
] as const;

function ControlsReel({ paused }: { paused: boolean }) {
  const uid = useId();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 1600);
    return () => window.clearInterval(id);
  }, [paused]);

  const tabIndex = step % 3; // 24h -> 7d -> 30d
  const holdPhase = step % 3; // 0: Ready -> 1: Holding (fill) -> 2: Confirmed
  const dockIndex = step % 4; // 0 -> 1 -> 2 -> 3 wave bounce
  const activeTab = RANGE_TABS[tabIndex];

  const holdProgressMV = useMotionValue(0);
  const [holdProgress, setHoldProgress] = useState(0);

  useMotionValueEvent(holdProgressMV, "change", (latest) => {
    setHoldProgress(latest);
  });

  useEffect(() => {
    if (holdPhase === 0) {
      const controls = animate(holdProgressMV, 0, { duration: 0.25, ease: KORA_EASE });
      return () => controls.stop();
    }
    if (holdPhase === 1) {
      holdProgressMV.set(0);
      const controls = animate(holdProgressMV, 1, {
        duration: 1.35,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => controls.stop();
    }
    const controls = animate(holdProgressMV, 1, { duration: 0.2, ease: KORA_EASE });
    return () => controls.stop();
  }, [holdPhase, holdProgressMV]);

  const isFillDominant = holdPhase === 2 || (holdPhase === 1 && holdProgress > 0.3);
  const showHoldBadge = holdPhase === 0 || (holdPhase === 1 && holdProgress <= 0.3) || holdPhase === 2;

  return (
    <StageFrame label="01 · Controls">
      <div className="w-full max-w-[340px] mx-auto flex flex-col items-center gap-4">
        {/* 1. Auto-cycling Spring Tab Bar (24h -> 7d -> 30d) */}
        <div className="w-full rounded-2xl bg-[#242424] border border-[#FFFFFA]/[0.08] p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.32)]">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 rounded-full bg-[#1B1B1B] border border-[#FFFFFA]/[0.07]">
              {RANGE_TABS.map((tab, i) => {
                const isActive = i === tabIndex;
                return (
                  <div
                    key={tab.id}
                    className={`relative px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                      isActive ? "text-[#242424]" : "text-[#FCFCFA]/55"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`controls-tab-${uid}`}
                        transition={KORA_SPRING}
                        className="absolute inset-0 rounded-full bg-[#FCFCFA]"
                      />
                    )}
                    <span className="relative z-10 tabular-nums">{tab.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="text-right tabular-nums">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KORA_EASE }}
                  className="flex items-baseline gap-1.5"
                >
                  <span className="text-[15px] font-semibold text-[#FCFCFA]">
                    {activeTab.metric}
                  </span>
                  <span className="text-[11px] font-medium text-[#5DC39B]">
                    {activeTab.delta}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 2. Animated Hold-to-Confirm Progress Bar */}
        <motion.div
          animate={{
            scale: holdPhase === 1 ? 0.975 : 1,
          }}
          transition={KORA_SPRING}
          className="relative w-full h-12 rounded-2xl bg-[#242424] border border-[#FFFFFA]/10 overflow-hidden flex items-center justify-between px-4 shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
        >
          {/* Smooth Mint #5DC39B fill bar */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: holdProgressMV }}
            animate={{
              opacity: holdPhase === 0 ? 0 : holdPhase === 2 ? 0.95 : 0.88,
            }}
            transition={{ duration: 0.22, ease: KORA_EASE }}
            className="absolute inset-0 origin-left bg-[#5DC39B] will-change-transform"
          />

          <div className="relative z-10 flex items-center justify-between gap-3 w-full">
            <AnimatePresence mode="wait">
              <motion.span
                key={`hold-text-${holdPhase}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: KORA_EASE }}
                className={`text-[13px] font-medium tracking-[-0.01em] flex items-center gap-2 whitespace-nowrap transition-colors duration-150 ${
                  isFillDominant ? "text-[#1B1B1B]" : "text-[#FCFCFA]"
                }`}
              >
                {holdPhase === 2 ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    Action confirmed
                  </>
                ) : holdPhase === 1 ? (
                  "Holding to confirm..."
                ) : (
                  "Hold to deploy"
                )}
              </motion.span>
            </AnimatePresence>

            <AnimatePresence>
              {showHoldBadge && (
                <motion.span
                  key={holdPhase === 2 ? "done" : holdPhase === 1 ? "hold" : "ready"}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.16, ease: KORA_EASE }}
                  className={`shrink-0 text-[11px] font-medium tabular-nums px-2 py-0.5 rounded-full ${
                    holdPhase === 2 || isFillDominant
                      ? "bg-[#1B1B1B]/15 text-[#1B1B1B]"
                      : "bg-[#1B1B1B] text-[#FCFCFA]/70"
                  }`}
                >
                  {holdPhase === 2 ? "100%" : holdPhase === 1 ? "HOLD" : "1.4s"}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 3. Mini Floating Dock with wave scale bounce across 4 icon tiles */}
        <div className="pt-2">
          <div className="inline-flex items-end gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#242424] border border-[#FFFFFA]/10 shadow-[0_16px_38px_rgba(0,0,0,0.4)]">
            {DOCK_ITEMS.map(({ id, label, Icon }, i) => {
              const dist = Math.abs(i - dockIndex);
              const scale = dist === 0 ? 1.28 : dist === 1 ? 1.11 : 1;
              const y = dist === 0 ? -7 : dist === 1 ? -2.5 : 0;
              const isFocus = dist === 0;

              return (
                <div key={id} className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {isFocus && (
                      <motion.span
                        initial={{ opacity: 0, y: 4, scale: 0.9 }}
                        animate={{ opacity: 1, y: -10, scale: 1 }}
                        exit={{ opacity: 0, y: 2, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: KORA_EASE }}
                        className="absolute -top-5 px-2 py-0.5 rounded-md bg-[#FCFCFA] text-[#242424] text-[10px] font-medium whitespace-nowrap shadow-sm"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <motion.div
                    animate={{ scale, y }}
                    transition={{
                      type: "spring",
                      stiffness: 460,
                      damping: 22,
                      mass: 0.65,
                    }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors duration-200 will-change-transform ${
                      isFocus
                        ? "bg-[#5DC39B] text-[#1B1B1B] border-[#5DC39B]"
                        : "bg-[#1B1B1B] text-[#FCFCFA]/75 border-[#FFFFFA]/10"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </StageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Overlays Reel — Command Menu (⌘K) + Morphing Card Preview              */
/* -------------------------------------------------------------------------- */
const COMMAND_ITEMS = [
  {
    id: "deploy",
    title: "Deploy edge",
    shortcut: "⌘E",
    badge: "us-east-1 · 12ms",
    detail: "Global edge bundle ready with zero cold starts.",
    Icon: Rocket,
  },
  {
    id: "apikey",
    title: "Create API key",
    shortcut: "⌘N",
    badge: "sk_live_••94f",
    detail: "Scoped production token minted for studio client.",
    Icon: KeyRound,
  },
  {
    id: "theme",
    title: "Toggle theme",
    shortcut: "⌘T",
    badge: "Kora Charcoal",
    detail: "Synced Warm Ivory & Mint surface tokens.",
    Icon: SunMoon,
  },
] as const;

function OverlaysReel({ paused }: { paused: boolean }) {
  const uid = useId();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 1600);
    return () => window.clearInterval(id);
  }, [paused]);

  const cmdIndex = step % 3;
  const isExpanded = step % 2 === 1;
  const activeCmd = COMMAND_ITEMS[cmdIndex];
  const ActiveIcon = activeCmd.Icon;

  return (
    <StageFrame label="02 · Overlays">
      <div className="w-full max-w-[350px] mx-auto flex flex-col gap-3.5">
        {/* 1. Auto-animated Command Menu (⌘K) */}
        <div className="rounded-2xl bg-[#242424] border border-[#FFFFFA]/10 overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.42)]">
          {/* Palette Header */}
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#FFFFFA]/[0.08]">
            <div className="flex items-center gap-2 text-[#FCFCFA]/55">
              <Search className="w-3.5 h-3.5 text-[#5DC39B]" />
              <span className="text-[12px] font-normal">Quick actions...</span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-[#1B1B1B] border border-[#FFFFFA]/10 text-[10px] font-medium text-[#FCFCFA]/70">
              ⌘K
            </span>
          </div>

          {/* Command Rows with spring highlight indicator */}
          <div className="p-1.5 space-y-1">
            {COMMAND_ITEMS.map((cmd, i) => {
              const isSelected = i === cmdIndex;
              const RowIcon = cmd.Icon;
              return (
                <div
                  key={cmd.id}
                  className="relative flex items-center justify-between px-3 py-2 rounded-xl"
                >
                  {isSelected && (
                    <motion.div
                      layoutId={`overlays-cmd-${uid}`}
                      transition={KORA_SPRING}
                      className="absolute inset-0 rounded-xl bg-[#5DC39B]/[0.14] border border-[#5DC39B]/40"
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-2.5">
                    <RowIcon
                      className={`w-3.5 h-3.5 transition-colors duration-200 ${
                        isSelected ? "text-[#5DC39B]" : "text-[#FCFCFA]/50"
                      }`}
                    />
                    <span
                      className={`text-[12.5px] font-medium transition-colors duration-200 ${
                        isSelected ? "text-[#FCFCFA]" : "text-[#FCFCFA]/65"
                      }`}
                    >
                      {cmd.title}
                    </span>
                  </div>

                  <span
                    className={`relative z-10 text-[10.5px] font-medium tabular-nums transition-colors duration-200 ${
                      isSelected ? "text-[#5DC39B]" : "text-[#FCFCFA]/35"
                    }`}
                  >
                    {cmd.shortcut}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Smooth Morphing Card Preview popping open and collapsing in sync */}
        <LayoutGroup id={`morph-group-${uid}`}>
          <div className="h-[108px] flex items-center justify-center">
            {!isExpanded ? (
              <motion.div
                key="collapsed-card"
                layoutId={`morph-card-${uid}`}
                transition={KORA_SPRING}
                style={{ borderRadius: 999 }}
                className="bg-[#242424] border border-[#FFFFFA]/12 px-4 py-2.5 flex items-center gap-3 shadow-[0_10px_28px_rgba(0,0,0,0.3)] will-change-transform"
              >
                <motion.div
                  layoutId={`morph-icon-${uid}`}
                  transition={KORA_SPRING}
                  className="w-6 h-6 rounded-full bg-[#5DC39B]/15 text-[#5DC39B] flex items-center justify-center shrink-0"
                >
                  <ActiveIcon className="w-3.5 h-3.5" />
                </motion.div>
                <motion.span
                  layoutId={`morph-title-${uid}`}
                  transition={KORA_SPRING}
                  className="text-[12.5px] font-medium text-[#FCFCFA] whitespace-nowrap"
                >
                  {activeCmd.title}
                </motion.span>
                <span className="px-2 py-0.5 rounded-full bg-[#1B1B1B] text-[10px] font-medium text-[#FCFCFA]/60">
                  Preview
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="expanded-card"
                layoutId={`morph-card-${uid}`}
                transition={KORA_SPRING}
                style={{ borderRadius: 20 }}
                className="w-full bg-[#FCFCFA] text-[#242424] p-3.5 shadow-[0_18px_42px_rgba(0,0,0,0.42)] will-change-transform"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <motion.div
                      layoutId={`morph-icon-${uid}`}
                      transition={KORA_SPRING}
                      className="w-6 h-6 rounded-lg bg-[#242424] text-[#5DC39B] flex items-center justify-center shrink-0"
                    >
                      <ActiveIcon className="w-3.5 h-3.5" />
                    </motion.div>
                    <motion.span
                      layoutId={`morph-title-${uid}`}
                      transition={KORA_SPRING}
                      className="text-[13px] font-semibold tracking-[-0.015em] text-[#242424] truncate"
                    >
                      {activeCmd.title}
                    </motion.span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#5DC39B]/20 text-[#242424] text-[10px] font-semibold tabular-nums shrink-0">
                    {activeCmd.badge}
                  </span>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.06, ease: KORA_EASE }}
                  className="text-[11.5px] text-[#616161] leading-snug"
                >
                  {activeCmd.detail}
                </motion.p>
              </motion.div>
            )}
          </div>
        </LayoutGroup>
      </div>
    </StageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Feedback Reel — Status Pill + Toast Stack + 6-Digit OTP Pop            */
/* -------------------------------------------------------------------------- */
const OTP_DIGITS = ["4", "8", "2", "9", "1", "0"] as const;

const TOAST_CARDS = [
  { id: "t1", title: "OTP code verified", meta: "Just now", mint: false },
  { id: "t2", title: "Edge bundle compiled", meta: "180ms", mint: false },
  { id: "t3", title: "Deployment live", meta: "Production", mint: true },
] as const;

function FeedbackReel({ paused }: { paused: boolean }) {
  const uid = useId();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 1700);
    return () => window.clearInterval(id);
  }, [paused]);

  const phase = step % 3; // 0: Idle -> 1: Building -> 2: Deployment live ✓
  const visibleToasts = TOAST_CARDS.slice(0, phase + 1);

  return (
    <StageFrame label="03 · Feedback">
      <div className="w-full max-w-[340px] mx-auto flex flex-col items-center gap-4">
        {/* 1. Auto-morphing Status Pill */}
        <motion.div
          layout
          transition={KORA_SPRING}
          className={`relative overflow-hidden rounded-full px-4 py-1.5 flex items-center gap-2 border text-[12px] font-medium shadow-sm ${
            phase === 2
              ? "bg-[#5DC39B] text-[#1B1B1B] border-[#5DC39B]"
              : "bg-[#242424] text-[#FCFCFA] border-[#FFFFFA]/12"
          }`}
        >
          {phase === 1 && (
            <motion.span
              key={`pill-bar-${step}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.45, ease: KORA_EASE }}
              className="absolute inset-0 origin-left bg-[#5DC39B]/20"
            />
          )}

          <span className="relative z-10 flex items-center gap-2">
            {phase === 0 && (
              <span className="w-2 h-2 rounded-full border border-[#FCFCFA]/55" />
            )}
            {phase === 1 && (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.85, ease: "linear" }}
                className="inline-flex"
              >
                <Loader2 className="w-3.5 h-3.5 text-[#5DC39B]" />
              </motion.span>
            )}
            {phase === 2 && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}

            <AnimatePresence mode="wait">
              <motion.span
                key={`status-label-${phase}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: KORA_EASE }}
                className="whitespace-nowrap"
              >
                {phase === 0
                  ? "Idle"
                  : phase === 1
                    ? "Building"
                    : "Deployment live ✓"}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        {/* 2. Auto-stacking Toast Notification Cards sliding in & fanning cleanly */}
        <div className="relative w-full h-[94px] flex items-end justify-center pt-5">
          <AnimatePresence initial={false}>
            {visibleToasts.map((toast, idx) => {
              const depth = visibleToasts.length - 1 - idx;
              const isFanned = phase === 2;
              const yOffset = depth * (isFanned ? -19 : -11);
              const scale = 1 - depth * 0.055;
              const opacity = 1 - depth * 0.22;

              return (
                <motion.div
                  key={`${toast.id}-${uid}`}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{
                    opacity,
                    y: yOffset,
                    scale,
                  }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={KORA_SPRING}
                  style={{ zIndex: idx + 1 }}
                  className={`absolute bottom-0 w-full rounded-2xl px-3.5 py-2.5 border flex items-center justify-between shadow-[0_12px_30px_rgba(0,0,0,0.36)] will-change-transform ${
                    toast.mint
                      ? "bg-[#242424] border-[#5DC39B]/45"
                      : "bg-[#242424] border-[#FFFFFA]/10"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        toast.mint
                          ? "bg-[#5DC39B] text-[#1B1B1B]"
                          : "bg-[#1B1B1B] text-[#FCFCFA]/75"
                      }`}
                    >
                      {toast.mint ? (
                        <Check className="w-3 h-3 stroke-[2.75]" />
                      ) : (
                        <ShieldCheck className="w-3 h-3" />
                      )}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#FCFCFA]">
                      {toast.title}
                    </span>
                  </div>
                  <span
                    className={`text-[10.5px] font-medium tabular-nums ${
                      toast.mint ? "text-[#5DC39B]" : "text-[#FCFCFA]/45"
                    }`}
                  >
                    {toast.meta}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* 3. 6-digit OTP verification boxes filling sequentially (4 8 2 9 1 0) */}
        <div className="w-full rounded-2xl bg-[#242424] border border-[#FFFFFA]/[0.08] p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-medium text-[#FCFCFA]/55">
              Verification code
            </span>
            <span
              className={`text-[10.5px] font-medium transition-colors duration-200 ${
                phase === 2 ? "text-[#5DC39B]" : "text-[#FCFCFA]/40"
              }`}
            >
              {phase === 2 ? "Verified ✓" : phase === 1 ? "Entering..." : "Ready"}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {OTP_DIGITS.map((digit, i) => {
              const showDigit = phase >= 1;
              return (
                <motion.div
                  key={i}
                  animate={{
                    borderColor:
                      phase === 2
                        ? "rgba(93, 195, 155, 0.65)"
                        : showDigit
                          ? "rgba(252, 252, 250, 0.22)"
                          : "rgba(255, 255, 250, 0.08)",
                    backgroundColor:
                      phase === 2
                        ? "rgba(93, 195, 155, 0.12)"
                        : "rgba(27, 27, 27, 1)",
                  }}
                  transition={{ duration: 0.25, delay: phase === 2 ? i * 0.03 : 0 }}
                  className="h-10 rounded-xl border flex items-center justify-center overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    {showDigit ? (
                      <motion.span
                        key={`otp-${i}-filled`}
                        initial={{ opacity: 0, scale: 0.7, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
                        transition={{
                          duration: 0.26,
                          delay: phase === 1 ? i * 0.17 : 0,
                          ease: KORA_EASE,
                        }}
                        className={`text-[15px] font-semibold tabular-nums ${
                          phase === 2 ? "text-[#5DC39B]" : "text-[#FCFCFA]"
                        }`}
                      >
                        {digit}
                      </motion.span>
                    ) : (
                      <motion.span
                        key={`otp-${i}-empty`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.25 }}
                        exit={{ opacity: 0 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#FCFCFA]"
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </StageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Public Export                                                              */
/* -------------------------------------------------------------------------- */
export function ShowcaseVideoReel({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const normalized = ((index % 3) + 3) % 3;

  return (
    <div ref={ref} className="w-full h-full">
      {normalized === 0 ? (
        <ControlsReel paused={!inView} />
      ) : normalized === 1 ? (
        <OverlaysReel paused={!inView} />
      ) : (
        <FeedbackReel paused={!inView} />
      )}
    </div>
  );
}
