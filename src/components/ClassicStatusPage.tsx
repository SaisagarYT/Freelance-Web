"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface ClassicStatusPageProps {
  code: string;
  kicker: string;
  headline: string;
  description: string;
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Content", href: "/content" },
  { label: "Writing", href: "/writing" },
  { label: "Skills", href: "/skills" },
];

export function ClassicStatusPage({
  code,
  kicker,
  headline,
  description,
}: ClassicStatusPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full min-h-[calc(100svh-88px)] flex flex-col justify-between rounded-[28px] sm:rounded-[36px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2 sm:p-2.5 shadow-[0_24px_70px_rgba(36,36,36,0.06)]"
    >
      <div className="flex-1 w-full rounded-[22px] sm:rounded-[28px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light px-6 py-10 sm:px-14 sm:py-14 flex flex-col items-center justify-between text-center">
        {/* Top Kicker */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
          {kicker}
        </div>

        {/* Center Hero Block */}
        <div className="my-auto py-8 sm:py-12 flex flex-col items-center w-full">
          <div
            aria-hidden="true"
            className="text-[clamp(7.5rem,24vw,19rem)] font-semibold tracking-[-0.065em] leading-[0.88] text-[#242424] select-none tabular-nums"
          >
            {code}
            <span className="text-[#5DC39B]">.</span>
          </div>

          <h1 className="mt-6 sm:mt-8 text-[clamp(1.75rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-[#242424] max-w-[680px]">
            {headline}
          </h1>

          <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.65] text-[#616161] max-w-[540px]">
            {description}
          </p>
        </div>

        {/* Bottom Navigation Strip */}
        <div className="pt-6 w-full border-t border-[#242424]/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] text-[#616161]">
            <img
              src="/images/sagar_brand_avatar.jpg"
              alt="Sagar Solves"
              className="w-6 h-6 rounded-full object-cover border border-[#242424]/10"
            />
            <span className="font-medium text-[#242424]">@sagarsolves</span>
          </div>

          <nav
            aria-label="Quick navigation"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs sm:text-[13px] font-medium text-[#616161] hover:text-[#242424] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </motion.div>
  );
}
