import type { ToolkitMeta } from "../types";

const SPRING_TAB_BAR_SNIPPET = `"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const RANGES = [
  { id: "24h", label: "24h", views: "14,820" },
  { id: "7d", label: "7d", views: "96,410" },
  { id: "30d", label: "30d", views: "412,900" },
] as const;

export function SpringTabBar() {
  const [active, setActive] = useState<(typeof RANGES)[number]["id"]>("24h");

  return (
    <div className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 p-1">
      {RANGES.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className="relative px-3.5 py-1.5 text-sm font-medium rounded-lg cursor-pointer"
          >
            {isActive && (
              <motion.span
                layoutId="spring-tab-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-sm"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}`;

export const CORE_MOTION_V1: ToolkitMeta = {
  slug: "core-motion-v1",
  number: "01",
  name: "Core Motion Kit",
  version: "v1.0",
  status: "live",
  badge: "Flagship Toolkit",
  tagline: "Damped spring controls, overlays, and SaaS feedback primitives.",
  description:
    "Ten production-ready interactive primitives engineered with TypeScript, Tailwind CSS, and Framer Motion springs. Tested across Dark and Light surfaces with zero layout shift.",
  price: 19,
  licenseLabel: "One-time license",
  checkoutUrl: "",
  techStack: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion"],
  categories: [
    { id: "all", label: "All" },
    { id: "controls", label: "Controls" },
    { id: "overlays", label: "Overlays" },
    { id: "feedback", label: "Feedback" },
  ],
  components: [
    {
      id: "01",
      cat: "controls",
      title: "Spring Tab Bar",
      desc: "Velocity-aware segmented tab switcher paired with a rolling numeric digit counter and bar chart.",
      file: "/toolkits/core-motion-v1/preview/01-spring-tab-bar.html",
      height: 380,
      sampleCode: SPRING_TAB_BAR_SNIPPET,
    },
    {
      id: "02",
      cat: "feedback",
      title: "Morphing Status Pill",
      desc: "Single deployment capsule morphing cleanly between idle, progress waveform, cancel, and success states.",
      file: "/toolkits/core-motion-v1/preview/02-morphing-status-pill.html",
      height: 380,
    },
    {
      id: "03",
      cat: "controls",
      title: "Pricing Table + Seat Slider",
      desc: "Annual/monthly billing toggle with rolling price tickers, interactive seat slider, and hover sheen.",
      file: "/toolkits/core-motion-v1/preview/03-pricing-toggle.html",
      wide: true,
      height: 670,
    },
    {
      id: "04",
      cat: "overlays",
      title: "Command Menu (⌘K)",
      desc: "Keyboard-navigable action palette with fuzzy search filtering, nested sub-views, and active bar glide.",
      file: "/toolkits/core-motion-v1/preview/04-command-palette.html",
      wide: true,
      height: 530,
    },
    {
      id: "05",
      cat: "overlays",
      title: "Morphing Card → Modal",
      desc: "Shared-element FLIP expansion from dense grid cards into detail overlays with Escape dismissal.",
      file: "/toolkits/core-motion-v1/preview/05-shared-element-card.html",
      wide: true,
      height: 460,
    },
    {
      id: "06",
      cat: "feedback",
      title: "Stacked Toast Tray",
      desc: "Hover-fanning notification stack with swipe-right pointer dismissal and progress countdowns.",
      file: "/toolkits/core-motion-v1/preview/06-stacked-toast-tray.html",
      height: 330,
    },
    {
      id: "07",
      cat: "controls",
      title: "Hold to Confirm",
      desc: "Destructive-action guard requiring continuous 1.35s hold with live clip-path fill and early-release recovery.",
      file: "/toolkits/core-motion-v1/preview/07-hold-to-confirm.html",
      height: 330,
    },
    {
      id: "08",
      cat: "controls",
      title: "Animated OTP Input",
      desc: "6-digit 2FA verification box with gliding focus ring, smart paste support, error shake, and checkmark draw.",
      file: "/toolkits/core-motion-v1/preview/08-animated-otp-input.html",
      height: 490,
    },
    {
      id: "09",
      cat: "controls",
      title: "Floating Dock",
      desc: "macOS-style radial magnification dock with keyboard shortcuts and spring launch bounce.",
      file: "/toolkits/core-motion-v1/preview/09-floating-dock.html",
      height: 450,
    },
    {
      id: "10",
      cat: "controls",
      title: "Interactive Filter Bar",
      desc: "Linear-inspired faceted filter popover, removable active chips, inline search, and smooth row reflow.",
      file: "/toolkits/core-motion-v1/preview/10-interactive-filter-chips.html",
      wide: true,
      height: 470,
    },
  ],
  packageTree: [
    "core-motion-v1/",
    "├── src/components/motion/SpringTabBar.tsx",
    "├── src/components/motion/MorphingStatusPill.tsx",
    "├── src/components/motion/PricingToggleTable.tsx",
    "├── src/components/motion/CommandMenu.tsx",
    "├── src/components/motion/SharedElementCard.tsx",
    "├── src/components/motion/StackedToastTray.tsx",
    "├── src/components/motion/HoldToConfirmButton.tsx",
    "├── src/components/motion/AnimatedOtpInput.tsx",
    "├── src/components/motion/FloatingDock.tsx",
    "├── src/components/motion/InteractiveFilterBar.tsx",
    "└── README.md (copy-paste + tokens guide)",
  ],
  changelog: [
    {
      version: "v1.0.0",
      date: "Dec 2026",
      notes: [
        "Initial release with 10 TypeScript + Dark & Light primitives.",
        "Zero external UI library lock-in (React, Tailwind CSS, Framer Motion, Lucide).",
      ],
    },
  ],
  faqs: [
    {
      q: "How do I receive the code after purchasing?",
      a: "You receive an instant ZIP download containing clean, modular TypeScript (.tsx) files and Dark/Light CSS tokens — ready to drop directly into src/components/.",
    },
    {
      q: "Which React, Next.js, and Tailwind versions are supported?",
      a: "Built for React 18/19, Next.js App Router (\"use client\" ready) or Vite, Tailwind CSS v3 & v4, Framer Motion, and Lucide icons.",
    },
    {
      q: "Can I use this toolkit across multiple client or commercial projects?",
      a: "Yes. Your one-time license covers unlimited personal and commercial SaaS or client builds, plus all v1.x updates for this toolkit.",
    },
  ],
};
