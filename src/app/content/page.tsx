"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { Footer } from "@/components/Footer";
import { InstagramIcon } from "@/components/Icons";
import { BRAND, CONTENT_ITEMS } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;
type Filter = "All" | "YouTube" | "Instagram";

export default function ContentPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered =
    filter === "All"
      ? CONTENT_ITEMS
      : CONTENT_ITEMS.filter((item) => item.platform === filter);

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: KORA_EASE }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
              Instagram &amp; YouTube
            </div>
            <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]">
              Content crafted <span className="text-[#5DC39B]">frame by frame.</span>
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
              Short-form UI &amp; engineering reels on <strong>@sagarsolves</strong> and 3D cutaway science explainers on <strong>@Telusu3D</strong>.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] self-start">
            {(["All", "YouTube", "Instagram"] as Filter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#242424] text-[#FCFCFA]"
                      : "text-[#616161] hover:text-[#242424]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Channel Banner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <a
            href={BRAND.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="group rounded-[26px] bg-[#F4F3EE] hover:bg-[#EAE8E0]/80 border border-[#242424]/[0.08] p-6 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.08] flex items-center justify-center">
                <InstagramIcon className="w-5 h-5 text-[#242424]" />
              </div>
              <div>
                <div className="text-base font-semibold text-[#242424]">Instagram · @sagarsolves</div>
                <div className="text-xs sm:text-sm text-[#616161]">Obsidian UI reels, Swiss carousels &amp; design systems</div>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#616161] group-hover:text-[#242424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
          </a>

          <a
            href={BRAND.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="group rounded-[26px] bg-[#5DC39B]/20 hover:bg-[#5DC39B]/30 border border-[#5DC39B]/40 p-6 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#5DC39B] flex items-center justify-center text-[#242424]">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-base font-semibold text-[#242424]">YouTube · @Telusu3D</div>
                <div className="text-xs sm:text-sm text-[#242424]/75">Telugu 3D X-Ray simulations &amp; science documentaries</div>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#242424] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
          </a>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item, idx) => (
            <motion.a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: KORA_EASE }}
              className="group rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2.5"
            >
              <div className="h-full rounded-[20px] bg-[#FCFCFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#616161]">
                      {item.platform} · {item.channel} · {item.format}
                    </span>
                    {item.metric && (
                      <span className="px-2.5 py-1 rounded-full bg-[#F4F3EE] text-[11px] font-semibold text-[#242424]">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-[21px] sm:text-[23px] font-semibold tracking-[-0.025em] text-[#242424] group-hover:text-[#1E7B5A] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#616161]">
                    {item.summary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424]">
                  <span>Watch on {item.platform}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#5DC39B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
