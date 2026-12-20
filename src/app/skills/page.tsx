"use client";

import React from "react";
import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { SKILL_GROUPS } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="mb-10 sm:mb-12 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
            Skills &amp; Capabilities
          </div>
          <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]">
            Tools I use to <span className="text-[#5DC39B]">turn ideas real.</span>
          </h1>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
            A focused blend of design engineering, AI automation, and code-first 3D/video storytelling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: KORA_EASE }}
              className="rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2.5 flex flex-col"
            >
              <div className="flex-1 rounded-[22px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-8 flex flex-col gap-5">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#616161]">
                    0{idx + 1} · Track
                  </span>
                  <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[#242424]">
                    {group.group}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#616161]">
                    {group.summary}
                  </p>
                </div>

                <div className="mt-auto pt-5 border-t border-[#242424]/[0.08] flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.06] text-[12.5px] font-medium text-[#242424]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
