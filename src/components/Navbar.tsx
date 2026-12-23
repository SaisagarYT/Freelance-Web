"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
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

const contentSubLinks = [
  {
    name: "YouTube",
    handle: "@Telusu3D",
    desc: "3D simulations & Shorts",
    href: "/content?tab=youtube",
    avatar: "/images/telusu3d_avatar.jpg",
  },
  {
    name: "Instagram",
    handle: "@sagarsolves",
    desc: "UI reels & carousels",
    href: "/content?tab=instagram",
    avatar: "/images/sagar_brand_avatar.jpg",
  },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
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
    <>
      {/* Full-Screen Soft Backdrop Blur Veil on Navbar Tab Hover (Kora Signature) */}
      <AnimatePresence>
        {hoveredLink && (
          <motion.div
            key="nav-blur-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 pointer-events-none bg-[#1E2421]/[0.18] backdrop-blur-[6px]"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-[20px] sm:top-[24px] left-0 right-0 z-50 pointer-events-none px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Left Floating White Pill */}
        <motion.nav
          aria-label="Primary Navigation"
          style={{ boxShadow: navShadow }}
          className="pointer-events-auto h-[60px] flex items-center gap-4 sm:gap-6 bg-[#FCFCFA]/95 backdrop-blur-md border border-black/[0.07] matte-surface-light rounded-[30px] pl-3.5 pr-3 sm:pl-4 sm:pr-4"
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group pr-1">
            <img
              src="/images/sagar_brand_avatar.jpg"
              alt="Sagar Solves"
              className="w-9 h-9 rounded-full object-cover border border-black/10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#242424]">
              sagarsolves
            </span>
          </Link>

          <div
            className="hidden md:flex items-center gap-1 lg:gap-1.5"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((link) => {
              const isActive = link.matchPrefix
                ? pathname.startsWith(link.href)
                : pathname === link.href;
              const isHovered = hoveredLink === link.name;
              if (link.name === "Content") {
                const isDropdownOpen = hoveredLink === "Content";
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setHoveredLink("Content")}
                  >
                    <Link
                      href={link.href}
                      onFocus={() => setHoveredLink("Content")}
                      onClick={() => setHoveredLink(null)}
                      className={`group relative px-4 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap inline-flex items-center gap-1.5 ${
                        isHovered
                          ? "text-[#FFFFFA] font-medium"
                          : isActive
                            ? "text-[#242424] font-medium"
                            : "text-[#616161] font-normal hover:text-[#242424]"
                      }`}
                    >
                      {isHovered && (
                        <motion.span
                          layoutId="koraNavHoverPill"
                          transition={{
                            type: "spring",
                            stiffness: 240,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="absolute inset-0 rounded-full bg-[#5DC39B] z-0"
                        />
                      )}
                      <KoraRollText className="relative z-10">{link.name}</KoraRollText>
                      <ChevronDown
                        className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full pt-3 z-50"
                        >
                          <div className="w-[268px] rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.08] matte-surface-stone p-1.5 shadow-[0_22px_50px_rgba(24,22,18,0.18)] space-y-1">
                            {contentSubLinks.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setHoveredLink(null)}
                                className="group/sub flex items-center justify-between gap-3 rounded-[18px] bg-[#FCFCFA] hover:bg-[#FFFFFA] border border-transparent hover:border-[#242424]/[0.07] px-3.5 py-3 transition-all"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <img
                                    src={sub.avatar}
                                    alt={sub.name}
                                    className="w-9 h-9 rounded-full object-cover object-top border border-black/10 shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-[14px] font-semibold text-[#242424] leading-tight">
                                      {sub.name}{" "}
                                      <span className="font-normal text-[#616161] text-[12px]">
                                        {sub.handle}
                                      </span>
                                    </div>
                                    <div className="text-[11.5px] text-[#616161] truncate mt-0.5">
                                      {sub.desc}
                                    </div>
                                  </div>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#616161] group-hover/sub:text-[#5DC39B] shrink-0 transition-transform group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onFocus={() => setHoveredLink(link.name)}
                  onBlur={() => setHoveredLink(null)}
                  onClick={() => setHoveredLink(null)}
                  className={`group relative px-4 py-2 rounded-full text-[15px] tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap ${
                    isHovered
                      ? "text-[#FFFFFA] font-medium"
                      : isActive
                        ? "text-[#242424] font-medium"
                        : "text-[#616161] font-normal hover:text-[#242424]"
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="koraNavHoverPill"
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 28,
                        mass: 0.85,
                      }}
                      className="absolute inset-0 rounded-full bg-[#5DC39B] z-0"
                    />
                  )}
                  <KoraRollText className="relative z-10">{link.name}</KoraRollText>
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
            if (link.name === "Content") {
              return (
                <div key={link.name} className="space-y-1">
                  <div className="px-4 pt-2 pb-1 text-[11px] font-mono uppercase tracking-[0.1em] text-[#616161]">
                    Content
                  </div>
                  {contentSubLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 rounded-[14px] text-[14.5px] text-[#242424] hover:bg-[#F4F3EE]/80 transition-colors"
                    >
                      <img
                        src={sub.avatar}
                        alt={sub.name}
                        className="w-7 h-7 rounded-full object-cover object-top border border-black/10"
                      />
                      <span className="font-medium">{sub.name}</span>
                      <span className="text-xs text-[#616161]">{sub.handle}</span>
                    </Link>
                  ))}
                </div>
              );
            }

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
    </>
  );
};
