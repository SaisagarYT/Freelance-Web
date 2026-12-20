"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Code2, Play } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/Icons";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { getFeaturedToolkit, getTotalComponentCount } from "@/data/toolkits";

export default function LinksPage() {
  const { openInquiry } = useSiteModals();
  const featuredKit = getFeaturedToolkit();
  const totalComponents = getTotalComponentCount();

  const BIO_LINKS = [
    {
      title: `Sagar UI Toolkits — ${featuredKit.name} ($${featuredKit.price})`,
      subtitle: `${totalComponents} Animated React Components · Copy-paste TypeScript & Motion`,
      href: "/ui-kit",
      featured: true,
      icon: Sparkles,
      action: null as null | (() => void),
    },
    {
      title: "Book a Custom SaaS / Web Project",
      subtitle: "High-performance Next.js apps & custom design systems",
      href: "#inquiry",
      featured: false,
      icon: Code2,
      action: () => openInquiry("Full SaaS Frontend"),
    },
    {
      title: "GitHub — Open Source & Projects",
      subtitle: "github.com/SaisagarYT",
      href: "https://github.com/SaisagarYT",
      external: true,
      icon: GithubIcon,
      action: null,
    },
    {
      title: "YouTube — @Telusu3D",
      subtitle: "3D X-Ray Simulations & Engineering",
      href: "https://youtube.com/@Telusu3D",
      external: true,
      icon: Play,
      action: null,
    },
    {
      title: "Instagram — @sagarsolves",
      subtitle: "Daily UI Engineering & Motion Reels",
      href: "https://www.instagram.com/sagarsolves",
      external: true,
      icon: InstagramIcon,
      action: null,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <div className="flex-1 w-full max-w-[560px] mx-auto px-4 pt-32 pb-16">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <div className="w-20 h-20 mx-auto rounded-full p-1 bg-[#F4F3EE] border border-[#242424]/10 mb-4 shadow-sm">
            <img
              src="/images/sagar_brand_avatar.jpg"
              alt="Sagar Sailada"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#242424]">
            Sagar Sailada
          </h1>
          <p className="text-sm font-normal text-[#616161] mt-1.5">
            @sagarsolves · Design Engineering &amp; SaaS
          </p>
        </motion.div>

        {/* Link Stack */}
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

        {/* Compact Footer Note on Bio Page */}
        <div className="mt-12 pt-6 border-t border-[#242424]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#616161]">
          <span>©{new Date().getFullYear()} @sagarsolves</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-[#242424]">
              Website
            </Link>
            <Link href="/ui-kit" className="hover:text-[#242424]">
              Toolkits
            </Link>
            <Link href="/license" className="hover:text-[#242424]">
              License
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
