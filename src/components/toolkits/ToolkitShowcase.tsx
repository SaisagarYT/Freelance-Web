"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Eye,
  FolderTree,
  Minus,
  Moon,
  Plus,
  Sun,
} from "lucide-react";
import type { ToolkitMeta } from "@/data/toolkits";
import { ALL_TOOLKITS } from "@/data/toolkits";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { EmbedPreviewFrame } from "./EmbedPreviewFrame";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export function ToolkitShowcase({ toolkit }: { toolkit: ToolkitMeta }) {
  const { openWaitlist } = useSiteModals();
  const [cat, setCat] = useState<string>("all");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [codeTabs, setCodeTabs] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Sync initial ?cat= query param (e.g. /ui-kit/core-motion-v1?cat=controls)
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("cat");
    if (param && toolkit.categories.some((c) => c.id === param)) {
      setCat(param);
    }
  }, [toolkit.categories]);

  const handleCatChange = (nextCat: string) => {
    setCat(nextCat);
    const url = new URL(window.location.href);
    if (nextCat === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", nextCat);
    window.history.replaceState({}, "", url.toString());
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const visible =
    cat === "all"
      ? toolkit.components
      : toolkit.components.filter((i) => i.cat === cat);
  const isDarkPreview = theme === "dark";

  const siblingToolkits = ALL_TOOLKITS.filter((k) => k.slug !== toolkit.slug);

  const renderPrimaryCta = (full = false) => {
    const cls = `${
      full ? "w-full justify-center" : ""
    } inline-flex items-center gap-2 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] shadow-sm active:scale-[0.98] transition-all cursor-pointer`;

    if (toolkit.checkoutUrl) {
      return (
        <a
          href={toolkit.checkoutUrl}
          target="_blank"
          rel="noreferrer"
          className={cls}
        >
          Buy {toolkit.name} — ${toolkit.price}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => openWaitlist(`${toolkit.name} (${toolkit.version})`)}
        className={cls}
      >
        Get Early Access — ${toolkit.price}
        <ArrowUpRight className="w-4 h-4" />
      </button>
    );
  };

  return (
    <section
      id="toolkit-showcase"
      className="w-full py-12 sm:py-16 bg-[#FCFCFA] text-[#242424]"
    >
      <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Back Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/ui-kit"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#616161] hover:text-[#242424] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Toolkits
          </Link>
        </div>

        {/* Toolkit Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="flex flex-col gap-8 pb-10 border-b border-[#242424]/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#242424] text-[#FCFCFA] text-xs font-medium tracking-[-0.01em]">
                  Toolkit {toolkit.number} · {toolkit.version}
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F4F3EE] text-[#242424] text-xs font-medium tracking-[-0.01em] border border-[#242424]/[0.06]">
                  {toolkit.components.length} Components
                </span>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F4F3EE] text-[#616161] text-xs font-medium tracking-[-0.01em]">
                  ${toolkit.price} {toolkit.licenseLabel.toLowerCase()}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.05] text-[#242424]">
                {toolkit.name}
              </h1>
              <p className="mt-4 text-sm sm:text-base font-normal text-[#616161] max-w-2xl leading-relaxed">
                {toolkit.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {toolkit.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-[#F4F3EE] text-[11.5px] font-medium text-[#616161]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {renderPrimaryCta()}
            </div>
          </div>

          {/* Filter Tabs & Preview Theme Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.06]">
              {toolkit.categories.map((c) => {
                const active = cat === c.id;
                const count =
                  c.id === "all"
                    ? toolkit.components.length
                    : toolkit.components.filter((item) => item.cat === c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCatChange(c.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active ? "text-[#FFFFFA]" : "text-[#616161] hover:text-[#242424]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`toolkit-cat-${toolkit.slug}`}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#242424]"
                      />
                    )}
                    <span className="relative z-10">
                      {c.label} <span className="opacity-65">({count})</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.06] text-xs sm:text-sm font-medium text-[#242424] hover:bg-[#EAE8E0] transition-colors cursor-pointer"
            >
              {isDarkPreview ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#616161]" />
                  Preview: Dark
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#616161]" />
                  Preview: Light
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Interactive Component Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-12">
          <AnimatePresence mode="popLayout">
            {visible.map((item, idx) => {
              const showCode = Boolean(codeTabs[item.id] && item.sampleCode);
              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.03, 0.18),
                    ease: KORA_EASE,
                  }}
                  className={`group rounded-3xl border overflow-hidden transition-colors duration-300 ${
                    item.wide ? "lg:col-span-2" : ""
                  } ${
                    isDarkPreview
                      ? "bg-[#242424] border-[#242424] matte-surface-dark shadow-[0_12px_36px_rgba(36,36,36,0.12)]"
                      : "bg-[#F4F3EE] border-[#242424]/[0.07] matte-surface-stone shadow-[0_6px_24px_rgba(36,36,36,0.04)] hover:shadow-[0_14px_34px_rgba(36,36,36,0.08)]"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b ${
                      isDarkPreview
                        ? "border-[#FFFFFA]/10 text-[#FFFFFA]"
                        : "border-[#242424]/[0.06] text-[#242424]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                          isDarkPreview
                            ? "bg-[#FFFFFA]/10 text-[#FFFFFA]/75"
                            : "bg-[#FCFCFA] text-[#616161]"
                        }`}
                      >
                        {item.id}
                      </span>
                      <span className="text-sm font-medium tracking-[-0.015em]">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.sampleCode && (
                        <button
                          type="button"
                          onClick={() =>
                            setCodeTabs((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                            showCode
                              ? "bg-[#5DC39B] text-[#242424]"
                              : isDarkPreview
                                ? "bg-[#FFFFFA]/10 text-[#FFFFFA]/85 hover:bg-[#FFFFFA]/20"
                                : "bg-[#FCFCFA] text-[#242424] hover:bg-white"
                          }`}
                        >
                          {showCode ? (
                            <>
                              <Eye className="w-3 h-3" />
                              Live Preview
                            </>
                          ) : (
                            <>
                              <Code2 className="w-3 h-3" />
                              View Sample TSX
                            </>
                          )}
                        </button>
                      )}
                      <span
                        className={`text-[11px] font-medium capitalize px-2.5 py-0.5 rounded-full ${
                          isDarkPreview
                            ? "bg-[#FFFFFA]/10 text-[#FFFFFA]/70"
                            : "bg-[#FCFCFA] text-[#616161]"
                        }`}
                      >
                        {item.cat}
                      </span>
                    </div>
                  </div>

                  {showCode && item.sampleCode ? (
                    <div
                      className="p-5 overflow-auto bg-[#161618] text-[#FCFCFA] font-mono text-xs leading-relaxed relative"
                      style={{ minHeight: `${item.height}px` }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(item.sampleCode || "");
                          setCopiedId(item.id);
                          setTimeout(() => setCopiedId(null), 1600);
                        }}
                        className="sticky top-0 float-right inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-sans font-medium text-white cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#5DC39B]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy TSX
                          </>
                        )}
                      </button>
                      <pre className="whitespace-pre-wrap">{item.sampleCode}</pre>
                    </div>
                  ) : (
                    <EmbedPreviewFrame
                      src={item.file}
                      title={item.title}
                      defaultHeight={item.height}
                      theme={theme}
                    />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Package Architecture & Changelog Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
          <div className="lg:col-span-7 rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-medium text-[#616161] mb-4">
              <FolderTree className="w-4 h-4 text-[#242424]" />
              Inside the Download Package
            </div>
            <pre className="rounded-2xl bg-[#242424] text-[#FCFCFA]/90 p-5 text-xs font-mono leading-relaxed overflow-x-auto">
              {toolkit.packageTree.join("\n")}
            </pre>
          </div>

          <div className="lg:col-span-5 rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-[#616161] mb-4">
                Release Changelog
              </div>
              <div className="space-y-4">
                {toolkit.changelog.map((entry) => (
                  <div key={entry.version} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#242424]">
                        {entry.version}
                      </span>
                      <span className="text-xs text-[#616161]">{entry.date}</span>
                    </div>
                    <ul className="space-y-1 text-xs text-[#616161] leading-relaxed">
                      {entry.notes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#242424]/10 flex items-center justify-between text-xs text-[#616161]">
              <span>14-day refund guarantee</span>
              <Link href="/license" className="underline hover:text-[#242424]">
                Read Commercial License
              </Link>
            </div>
          </div>
        </div>

        {/* Toolkit-Specific FAQ */}
        <div className="pb-12">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#242424] mb-5">
            Toolkit Questions
          </h2>
          <div className="space-y-2.5">
            {toolkit.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#F4F3EE] border border-[#242424]/[0.06] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#242424]">
                      {faq.q}
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#FCFCFA] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-sm text-[#616161] leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sibling Toolkits Cross-Sell (Auto-populates as future kits are added) */}
        {siblingToolkits.length > 0 && (
          <div className="pb-12">
            <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#242424] mb-5">
              More Toolkits by @sagarsolves
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {siblingToolkits.map((other) => (
                <Link
                  key={other.slug}
                  href={`/ui-kit/${other.slug}`}
                  className="rounded-3xl bg-[#F4F3EE] hover:bg-[#ECEBE4] border border-[#242424]/[0.07] p-6 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="text-xs font-medium text-[#616161]">
                      Toolkit {other.number} · {other.components.length} Components
                    </div>
                    <div className="text-lg font-medium text-[#242424] mt-1">
                      {other.name}
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-[#242424] text-[#FCFCFA] text-xs font-medium shrink-0">
                    ${other.price}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Checkout / Early Access Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="rounded-[28px] bg-[#242424] border border-white/[0.07] matte-surface-dark text-[#FCFCFA] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFFFFA]/10 text-[#5DC39B] text-xs font-medium mb-3">
              Lifetime Access · ${toolkit.price}
            </div>
            <div className="text-xl sm:text-2xl font-medium tracking-[-0.025em]">
              {toolkit.name} {toolkit.version} — All {toolkit.components.length} Components
            </div>
            <p className="mt-1.5 text-sm font-normal text-[#FFFFFA]/75 max-w-xl">
              Includes full TypeScript + Framer Motion source files, Dark &amp; Light tokens, commercial license, and {toolkit.version.split(".")[0]}.x updates.
            </p>
          </div>

          {renderPrimaryCta()}
        </motion.div>
      </div>
    </section>
  );
}
