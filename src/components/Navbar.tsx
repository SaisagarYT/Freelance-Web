"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { KoraRollText } from "@/components/KoraMotion";

const navLinks = [
  { name: "Home", href: "/", matchPrefix: false },
  { name: "Toolkits", href: "/ui-kit", matchPrefix: true },
  { name: "Work", href: "/work", matchPrefix: true },
  { name: "Links", href: "/links", matchPrefix: false },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <header className="fixed top-[24px] left-0 right-0 z-50 pointer-events-none px-5 sm:px-10 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Left Floating White Pill */}
        <motion.nav
          aria-label="Primary Navigation"
          style={{ boxShadow: navShadow }}
          className="pointer-events-auto h-[60px] flex items-center gap-6 sm:gap-9 bg-[#FCFCFA]/95 backdrop-blur-md border border-black/[0.07] matte-surface-light rounded-[30px] pl-3.5 pr-5 sm:pl-4 sm:pr-7"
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

          <div className="hidden md:flex items-center gap-6 sm:gap-7">
            {navLinks.map((link) => {
              const isActive = link.matchPrefix
                ? pathname.startsWith(link.href)
                : pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group text-[15px] font-normal tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#242424] font-medium"
                      : "text-[#616161] hover:text-[#242424]"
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
          <Link
            href="/ui-kit"
            className="group h-[60px] rounded-[40px] pl-6 pr-3 flex items-center gap-3 bg-[#242424] hover:bg-[#1a1a1a] border border-white/[0.08] matte-surface-dark text-[#FFFFFA] transition-all duration-200 active:scale-95"
          >
            <KoraRollText className="text-[15px] font-medium tracking-[-0.01em]">
              Explore Toolkits
            </KoraRollText>
            <span className="w-10 h-10 rounded-full bg-[#5DC39B] matte-surface-mint text-[#242424] flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 bg-[#FCFCFA] border border-black/[0.08] rounded-2xl p-3 flex flex-col gap-1 shadow-xl">
          {navLinks.map((link) => {
            const isActive = link.matchPrefix
              ? pathname.startsWith(link.href)
              : pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`group px-4 py-2.5 rounded-xl text-sm ${
                  isActive
                    ? "bg-[#5DC39B]/20 text-[#242424] font-medium"
                    : "text-[#616161] hover:bg-[#F4F3EE]"
                }`}
              >
                <KoraRollText>{link.name}</KoraRollText>
              </Link>
            );
          })}
          <Link
            href="/ui-kit"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-1 px-4 py-3 rounded-xl bg-[#5DC39B] text-[#242424] text-sm font-semibold flex items-center justify-between"
          >
            <span>Explore Toolkits</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
