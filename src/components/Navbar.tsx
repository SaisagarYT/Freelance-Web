"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { KoraRollText } from "@/components/KoraMotion";
import { useSiteModals } from "@/components/SiteModalsProvider";

const navLinks = [
  { name: "Home", href: "/", matchPrefix: false },
  { name: "Projects", href: "/projects", matchPrefix: true },
  { name: "Content", href: "/content", matchPrefix: true },
  { name: "Writing", href: "/writing", matchPrefix: true },
  { name: "Skills", href: "/skills", matchPrefix: true },
  { name: "Links", href: "/links", matchPrefix: false },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openInquiry } = useSiteModals();

  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 260, damping: 30, mass: 0.6 });
  const navShadow = useTransform(
    smoothScrollY,
    [0, 80],
    ["0 8px 24px rgba(0, 0, 0, 0.05)", "0 14px 36px rgba(36, 36, 36, 0.12)"]
  );
  const ctaShadow = useTransform(
    smoothScrollY,
    [0, 80],
    ["0 8px 24px rgba(0, 0, 0, 0.14)", "0 16px 40px rgba(36, 36, 36, 0.24)"]
  );

  return (
    <header className="fixed top-[20px] sm:top-[24px] left-0 right-0 z-50 pointer-events-none px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Left Floating White Pill */}
        <motion.nav
          aria-label="Primary Navigation"
          style={{ boxShadow: navShadow }}
          className="pointer-events-auto h-[60px] flex items-center gap-5 sm:gap-8 bg-[#FCFCFA]/95 backdrop-blur-md border border-black/[0.07] matte-surface-light rounded-[30px] pl-3.5 pr-4 sm:pl-4 sm:pr-7"
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="/images/sagar_brand_avatar.jpg"
              alt="Sagar Solves"
              className="w-9 h-9 rounded-full object-cover border border-black/10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#242424]">
              sagarsolves
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => {
              const isActive = link.matchPrefix
                ? pathname.startsWith(link.href)
                : pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group text-[15px] tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#242424] font-medium"
                      : "text-[#616161] font-normal hover:text-[#242424]"
                  }`}
                >
                  <KoraRollText>{link.name}</KoraRollText>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[#242424] cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </motion.nav>

        {/* Right Floating Dark CTA Pill */}
        <motion.div
          style={{ boxShadow: ctaShadow }}
          className="pointer-events-auto hidden sm:inline-flex h-[60px] rounded-[40px]"
        >
          <button
            type="button"
            onClick={() => openInquiry("Full SaaS Frontend")}
            className="group h-[60px] rounded-[40px] pl-6 pr-3 flex items-center gap-3 bg-[#242424] hover:bg-[#1a1a1a] border border-white/[0.08] matte-surface-dark text-[#FFFFFA] transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <KoraRollText className="text-[15px] font-medium tracking-[-0.01em]">
              Let&apos;s Talk
            </KoraRollText>
            <span className="w-10 h-10 rounded-full bg-[#5DC39B] matte-surface-mint text-[#242424] flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </span>
          </button>
        </motion.div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto md:hidden mt-3 max-w-[340px] rounded-[24px] bg-[#FCFCFA]/98 backdrop-blur-md border border-black/[0.08] shadow-[0_18px_40px_rgba(36,36,36,0.14)] p-4 flex flex-col gap-1"
        >
          {navLinks.map((link) => {
            const isActive = link.matchPrefix
              ? pathname.startsWith(link.href)
              : pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-[14px] text-[15px] transition-colors ${
                  isActive
                    ? "bg-[#F4F3EE] text-[#242424] font-medium"
                    : "text-[#616161] hover:bg-[#F4F3EE]/60 hover:text-[#242424]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openInquiry("Full SaaS Frontend");
            }}
            className="mt-2 h-[46px] rounded-full bg-[#242424] text-[#FCFCFA] text-[14px] font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4 text-[#5DC39B]" />
          </button>
        </motion.div>
      )}
    </header>
  );
};
