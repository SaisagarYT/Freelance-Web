"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ARTICLES, BRAND } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export default function WritingPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KORA_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.08] text-[11px] font-medium tracking-[0.14em] uppercase text-[#616161]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]" />
              Medium Articles
            </div>
            <h1 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#242424]">
              Notes on AI, UI <span className="text-[#5DC39B]">&amp; shipping.</span>
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#616161]">
              Long-form essays and practical engineering guides published on Medium under <strong>@saisagarsylada</strong>.
            </p>
          </div>

          <a
            href={BRAND.socials.medium}
            target="_blank"
            rel="noreferrer"
            className="h-[46px] px-6 rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] text-sm font-medium inline-flex items-center gap-2 self-start shrink-0 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#5DC39B]" />
            <span>Follow on Medium</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-2.5 space-y-2.5">
          {ARTICLES.map((article, idx) => (
            <motion.a
              key={article.title}
              href={article.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: KORA_EASE }}
              className="group rounded-[22px] bg-[#FCFCFA] hover:bg-[#FFFFFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#616161]">
                  <span>{article.topic}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                  <span>·</span>
                  <span>{article.date}</span>
                </div>
                <h2 className="mt-2.5 text-[21px] sm:text-[25px] font-semibold tracking-[-0.025em] text-[#242424] group-hover:text-[#1E7B5A] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#616161]">
                  {article.excerpt}
                </p>
              </div>

              <span className="w-11 h-11 rounded-full bg-[#F4F3EE] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
