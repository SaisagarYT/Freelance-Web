"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { useSiteModals } from "@/components/SiteModalsProvider";

interface ClassicStatusPageProps {
  code: string;
  kicker: string;
  headline: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  showInquiryLink?: boolean;
  inquiryLabel?: string;
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "UI Kit", href: "/ui-kit" },
  { label: "Links", href: "/links" },
  { label: "Studio", href: "/studio" },
];

export function ClassicStatusPage({
  code,
  kicker,
  headline,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  showInquiryLink = true,
  inquiryLabel = "Start a conversation",
}: ClassicStatusPageProps) {
  const { openInquiry } = useSiteModals();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[820px] mx-auto"
    >
      <div className="rounded-[34px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-[10px] shadow-[0_24px_70px_rgba(36,36,36,0.06)]">
        <div className="rounded-[26px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light px-7 py-12 sm:px-14 sm:py-16 text-center flex flex-col items-center">
          {/* Classic Kicker */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
            {kicker}
          </div>

          {/* Giant Editorial Display Code */}
          <div
            aria-hidden="true"
            className="mt-6 text-[92px] sm:text-[132px] font-semibold tracking-[-0.06em] leading-none text-[#242424] select-none tabular-nums"
          >
            {code}
            <span className="text-[#5DC39B]">.</span>
          </div>

          {/* Engaging Headline & Message */}
          <h1 className="mt-5 text-[28px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#242424] max-w-[540px]">
            {headline}
          </h1>

          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161] max-w-[460px]">
            {description}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#242424] hover:bg-[#141414] matte-surface-dark text-[#FCFCFA] text-sm font-medium transition-all active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              <span>{primaryLabel}</span>
            </Link>

            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5DC39B] hover:bg-[#4eb48c] matte-surface-mint text-[#242424] text-sm font-semibold transition-all active:scale-[0.98]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{secondaryLabel}</span>
              </Link>
            )}
          </div>

          {showInquiryLink && (
            <button
              type="button"
              onClick={() => openInquiry("Full SaaS Frontend")}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#616161] hover:text-[#242424] underline decoration-[#242424]/20 hover:decoration-[#5DC39B] underline-offset-4 transition-colors cursor-pointer"
            >
              <span>{inquiryLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Classic Helpful Navigation Strip */}
          <div className="mt-12 pt-6 w-full border-t border-[#242424]/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 text-xs text-[#616161]">
              <img
                src="/images/sagar_brand_avatar.jpg"
                alt="Sagar Solves"
                className="w-6 h-6 rounded-full object-cover border border-[#242424]/10"
              />
              <span className="font-medium text-[#242424]">@sagarsolves</span>
            </div>

            <nav aria-label="Quick navigation" className="flex flex-wrap items-center gap-4 sm:gap-5">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-[#616161] hover:text-[#242424] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
