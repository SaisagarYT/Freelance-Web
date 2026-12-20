"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Code2, Cpu, Play } from "lucide-react";
import { Footer } from "@/components/Footer";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { BRAND, ARTICLES, CONTENT_ITEMS, PROJECTS, SKILL_GROUPS } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    href: "/projects",
    num: "01",
    label: "Developed Projects",
    title: "Web apps, automation engines & 3D pipelines.",
    meta: `${PROJECTS.length} featured builds`,
    icon: Code2,
  },
  {
    href: "/content",
    num: "02",
    label: "Instagram & YouTube",
    title: "UI motion reels (@sagarsolves) & 3D physics (@Telusu3D).",
    meta: `${CONTENT_ITEMS.length} highlights`,
    icon: Play,
  },
  {
    href: "/writing",
    num: "03",
    label: "Medium Articles",
    title: "Deep dives on AI workflows, motion UI & code automation.",
    meta: `${ARTICLES.length} articles`,
    icon: BookOpen,
  },
  {
    href: "/skills",
    num: "04",
    label: "Skills & Stack",
    title: "Frontend, full-stack AI, Blender 3D & Remotion systems.",
    meta: `${SKILL_GROUPS.length} core tracks`,
    icon: Cpu,
  },
];

export default function Home() {
  const { openInquiry } = useSiteModals();

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-16 sm:pb-20 flex flex-col justify-center">
        {/* Matte Stone Outer Brand Frame */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: KORA_EASE }}
          className="rounded-[30px] sm:rounded-[38px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2.5 sm:p-3 shadow-[0_24px_70px_rgba(36,36,36,0.06)]"
        >
          <div className="rounded-[22px] sm:rounded-[28px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-10 lg:p-14">
            {/* Concise Identity Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-[#242424]/[0.08]">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
                  {BRAND.handle} · Brand Hub
                </div>

                <h1 className="mt-5 text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[1.03] text-[#242424]">
                  Building products,
                  <br />
                  stories <span className="text-[#5DC39B]">&amp; systems.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
                  {BRAND.bio}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects"
                    className="h-[46px] px-6 rounded-full bg-[#242424] hover:bg-[#141414] matte-surface-dark text-[#FCFCFA] text-sm font-medium inline-flex items-center gap-2 transition-all active:scale-95"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="w-4 h-4 text-[#5DC39B]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openInquiry("Full SaaS Frontend")}
                    className="h-[46px] px-6 rounded-full bg-[#F4F3EE] hover:bg-[#EAE8E0] text-[#242424] text-sm font-medium transition-colors cursor-pointer"
                  >
                    Get in touch
                  </button>
                </div>
              </div>
            </div>

            {/* 4 Clean Subpage Gateway Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-8 sm:pt-10">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + idx * 0.06, ease: KORA_EASE }}
                  >
                    <Link
                      href={item.href}
                      className="group h-full flex flex-col justify-between gap-8 rounded-[24px] bg-[#F4F3EE]/80 hover:bg-[#F4F3EE] border border-[#242424]/[0.07] hover:border-[#242424]/15 matte-surface-stone p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.08] flex items-center justify-center text-[#242424]">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div>
                            <div className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#616161]">
                              {item.num} · {item.label}
                            </div>
                          </div>
                        </div>

                        <span className="w-9 h-9 rounded-full bg-[#FCFCFA] group-hover:bg-[#5DC39B] border border-[#242424]/[0.08] group-hover:border-[#5DC39B] text-[#242424] flex items-center justify-center transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-[20px] sm:text-[23px] font-medium tracking-[-0.025em] leading-[1.25] text-[#242424]">
                          {item.title}
                        </h2>
                        <p className="text-xs font-medium text-[#616161]">{item.meta}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
