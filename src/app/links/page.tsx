"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Code2, Play } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/Icons";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { BRAND } from "@/data/brand";

export default function LinksPage() {
  const { openInquiry } = useSiteModals();

  const BIO_LINKS = [
    {
      title: "Instagram — @sagarsolves",
      subtitle: "UI Engineering & 60 FPS Motion Reels",
      href: BRAND.socials.instagram,
      external: true,
      featured: true,
      icon: InstagramIcon,
      action: null as null | (() => void),
    },
    {
      title: "YouTube — @Telusu3D",
      subtitle: "3D X-Ray Simulations & Physics Explainers",
      href: BRAND.socials.youtube,
      external: true,
      featured: false,
      icon: Play,
      action: null,
    },
    {
      title: "Medium — @saisagarsylada",
      subtitle: "Articles on AI workflows, UI motion & automation",
      href: BRAND.socials.medium,
      external: true,
      featured: false,
      icon: BookOpen,
      action: null,
    },
    {
      title: "GitHub — Open Source & Builds",
      subtitle: "github.com/SaisagarYT",
      href: BRAND.socials.github,
      external: true,
      featured: false,
      icon: GithubIcon,
      action: null,
    },
    {
      title: "Work With Me",
      subtitle: "Design engineering sprints, product builds & collabs",
      href: "#inquiry",
      external: false,
      featured: false,
      icon: Code2,
      action: () => openInquiry("Full SaaS Frontend"),
    },
  ];

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <div className="flex-1 w-full max-w-[560px] mx-auto px-4 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <div className="w-20 h-20 mx-auto rounded-full p-1 bg-[#F4F3EE] border border-[#242424]/10 mb-4 shadow-sm">
            <img
              src={BRAND.avatar}
              alt={BRAND.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#242424]">
            {BRAND.name}
          </h1>
          <p className="text-sm font-normal text-[#616161] mt-1.5">
            {BRAND.handle} · {BRAND.tagline}
          </p>
        </motion.div>

        <div className="flex flex-col gap-3.5">
          {BIO_LINKS.map((item, idx) => {
            const Icon = item.icon;
            const cls = `w-full text-left group flex items-center justify-between gap-4 rounded-[28px] border p-4 sm:p-5 transition-shadow duration-200 cursor-pointer ${
              item.featured
                ? "bg-[#5DC39B] text-[#242424] border-[#5DC39B] shadow-[0_10px_28px_rgba(93,195,155,0.28)] hover:shadow-[0_14px_34px_rgba(93,195,155,0.38)]"
                : "bg-[#F4F3EE] text-[#242424] border-[#242424]/[0.07] hover:border-[#242424]/15 shadow-[0_2px_10px_rgba(36,36,36,0.03)] hover:shadow-[0_10px_26px_rgba(36,36,36,0.07)]"
            }`;

            const inner = (
              <>
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                      item.featured
                        ? "bg-[#242424]/12 text-[#242424]"
                        : "bg-[#FCFCFA] text-[#242424] border border-[#242424]/[0.06]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-[15px] font-semibold tracking-[-0.015em] truncate">
                      {item.title}
                    </div>
                    <div
                      className={`text-xs truncate mt-0.5 ${
                        item.featured ? "text-[#242424]/80" : "text-[#616161]"
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    item.featured
                      ? "bg-[#242424] text-[#FCFCFA]"
                      : "bg-[#FCFCFA] text-[#242424]"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </>
            );

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.08 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
              >
                {item.action ? (
                  <button type="button" onClick={item.action} className={cls}>
                    {inner}
                  </button>
                ) : item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cls}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link href={item.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 pt-6 border-t border-[#242424]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#616161]">
          <span>©{new Date().getFullYear()} {BRAND.handle}</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#242424]">Home</Link>
            <Link href="/projects" className="hover:text-[#242424]">Projects</Link>
            <Link href="/content" className="hover:text-[#242424]">Content</Link>
            <Link href="/writing" className="hover:text-[#242424]">Writing</Link>
            <Link href="/skills" className="hover:text-[#242424]">Skills</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
