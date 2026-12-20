"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Bell, Layers, Sparkles } from "lucide-react";
import {
  ALL_TOOLKITS,
  getTotalComponentCount,
  getTotalToolkitCount,
} from "@/data/toolkits";
import { useSiteModals } from "@/components/SiteModalsProvider";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export function ToolkitDirectory() {
  const { openWaitlist } = useSiteModals();
  const totalKits = getTotalToolkitCount();
  const totalComponents = getTotalComponentCount();

  return (
    <section
      id="ui-kit"
      className="w-full py-16 sm:py-24 bg-[#FCFCFA] text-[#242424]"
    >
      <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Directory Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="pb-10 border-b border-[#242424]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#242424] text-[#FCFCFA] text-xs font-medium tracking-[-0.01em]">
                {totalKits} {totalKits === 1 ? "Toolkit" : "Toolkits"} Live
              </span>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F4F3EE] text-[#242424] text-xs font-medium tracking-[-0.01em] border border-[#242424]/[0.06]">
                {totalComponents} Animated Components
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.05] text-[#242424]">
              UI Toolkits &amp; Primitives
            </h1>
            <p className="mt-4 text-sm sm:text-base font-normal text-[#616161] max-w-2xl leading-relaxed">
              Every toolkit lives on its own showcase page with live Dark &amp; Light interactive previews, full TypeScript source code, and commercial licensing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openWaitlist("All Upcoming Sagar Toolkits")}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            Notify Me on New Kits
          </button>
        </motion.div>

        {/* Toolkits Storefront Grid */}
        <div className="grid grid-cols-1 gap-6 py-12">
          {ALL_TOOLKITS.map((kit, idx) => (
            <motion.div
              key={kit.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: KORA_EASE }}
              className="rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#242424] text-[#FCFCFA] text-xs font-medium">
                    Toolkit {kit.number} · {kit.version}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#5DC39B] text-[#242424] text-xs font-semibold">
                    {kit.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FCFCFA] text-[#616161] text-xs font-medium">
                    {kit.components.length} Components
                  </span>
                </div>

                <div>
                  <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#242424]">
                    {kit.name}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#616161] leading-relaxed max-w-xl">
                    {kit.description}
                  </p>
                </div>

                {/* Included component pills */}
                <div className="flex flex-wrap gap-2">
                  {kit.components.slice(0, 6).map((c) => (
                    <span
                      key={c.id}
                      className="px-3 py-1 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.05] text-xs text-[#242424]"
                    >
                      {c.title}
                    </span>
                  ))}
                  {kit.components.length > 6 && (
                    <span className="px-3 py-1 rounded-full bg-[#FCFCFA] text-xs text-[#616161]">
                      +{kit.components.length - 6} more inside
                    </span>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/ui-kit/${kit.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] px-6 py-3.5 text-sm font-medium transition-colors"
                  >
                    Open Interactive Showcase
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openWaitlist(`${kit.name} (${kit.version})`)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] text-[#242424] px-6 py-3.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Early Access — ${kit.price}
                  </button>
                </div>
              </div>

              {/* Right Live Interactive Preview Snapshot */}
              <div className="lg:col-span-5 rounded-[24px] bg-[#1B1B1B] text-[#FCFCFA] p-5 border border-black/10 matte-surface-dark space-y-4">
                <div className="flex items-center justify-between text-xs text-[#FCFCFA]/55">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#5DC39B]" />
                    Live Showcase Preview
                  </span>
                  <span>{kit.components.length} modules</span>
                </div>

                <div className="space-y-2">
                  {kit.components.slice(0, 5).map((comp) => (
                    <Link
                      key={comp.id}
                      href={`/ui-kit/${kit.slug}?cat=${comp.cat}`}
                      className="flex items-center justify-between rounded-xl bg-[#242424] hover:bg-[#2E2E2E] border border-white/[0.06] px-3.5 py-2.5 transition-colors group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[11px] font-mono text-[#5DC39B]">
                          {comp.id}
                        </span>
                        <span className="text-xs font-medium text-[#FCFCFA] truncate">
                          {comp.title}
                        </span>
                      </div>
                      <span className="text-[10.5px] uppercase tracking-wider text-[#FCFCFA]/45 group-hover:text-[#FCFCFA]/80">
                        {comp.cat} →
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="pt-1 flex items-center justify-between text-[11.5px] text-[#FCFCFA]/60">
                  <span>Dark &amp; Light Mode</span>
                  <span>React 19 · Framer Motion</span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Future Toolkit Slot / Roadmap Card */}
          <div className="rounded-[30px] border border-dashed border-[#242424]/20 bg-[#FCFCFA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F4F3EE] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#242424]" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#616161]">
                  Toolkit 02 &amp; Beyond · In Development
                </div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#242424] mt-0.5">
                  More specialized SaaS toolkits dropping soon
                </h3>
                <p className="text-sm text-[#616161] mt-1 max-w-xl">
                  Future packs for onboarding flows, AI interfaces, and bento dashboards will launch right here with dedicated live showcases.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openWaitlist("Upcoming Sagar UI Toolkits")}
              className="shrink-0 rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
            >
              Get Launch Alerts
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
