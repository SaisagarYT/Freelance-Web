"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { KoraRollText } from "@/components/KoraMotion";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { BRAND } from "@/data/brand";
import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon } from "./Icons";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

const FOOTER_NAV = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Content", href: "/content" },
  { name: "Writing", href: "/writing" },
  { name: "Skills", href: "/skills" },
  { name: "Links", href: "/links" },
];

export const Footer: React.FC = () => {
  const { openInquiry } = useSiteModals();
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.5,
  });

  // Expanding Kora Mint dome arch sweeping UP OVER the section above
  const domeScale = useTransform(smoothProgress, [0, 0.72], [0.22, 1.9]);
  const domeY = useTransform(smoothProgress, [0, 0.72], ["42%", "-8%"]);
  const sideFillOpacity = useTransform(smoothProgress, [0.35, 0.78], [0, 1]);

  // Big footer rectangle expanding from slightly smaller -> full width with side padding
  const cardScale = useTransform(smoothProgress, [0.1, 0.78], [0.88, 1]);
  const cardY = useTransform(smoothProgress, [0.1, 0.78], [40, 0]);

  // Giant capitalized brand wordmark scaling smoothly from small -> full-width huge
  const wordmarkScale = useTransform(smoothProgress, [0.25, 1], [0.38, 1.0]);
  const wordmarkY = useTransform(smoothProgress, [0.25, 1], ["40%", "0%"]);
  const wordmarkOpacity = useTransform(smoothProgress, [0.25, 0.65], [0.18, 1]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative z-20 w-full bg-transparent pt-28 sm:pt-40 px-3 sm:px-6 pb-0 overflow-x-clip"
    >
      {/* Solid Mint Side/Bottom Fill that locks in full edge-to-edge #5DC39B behind footer */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: sideFillOpacity }}
        className="pointer-events-none absolute inset-0 bg-[#5DC39B] z-0"
      />

      {/* Expanding Mint Green Dome — rises UP ABOVE footer to sweep over the section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[-260px] sm:top-[-360px] flex items-center justify-center overflow-hidden z-0"
      >
        <motion.div
          style={{ scale: domeScale, y: domeY, transformOrigin: "50% 50%" }}
          className="w-[180vw] h-[180vw] max-w-[3000px] max-h-[3000px] shrink-0 rounded-full bg-[#5DC39B] will-change-transform"
        />
      </div>

      {/* Expanding Footer Rectangle Card (Small -> Full Width with Side Padding) */}
      <motion.div
        style={{ scale: cardScale, y: cardY, transformOrigin: "50% 100%" }}
        className="relative z-10 w-full max-w-[1440px] mx-auto bg-[#F5F5E9] border border-black/[0.05] matte-surface-stone rounded-t-[34px] px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 pb-0 shadow-[0_-18px_60px_rgba(0,0,0,0.06)] will-change-transform"
      >
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: KORA_EASE }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-black/[0.06]"
        >
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-[28px] sm:text-[36px] font-normal tracking-[-0.03em] leading-[1.15] text-[#242424]">
              Let&apos;s build something
              <br />
              worth watching.
            </h3>
            <p className="text-[14px] text-[#616161] max-w-sm">
              Open for design engineering collaborations, product builds, and technical content partnerships.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openInquiry("Full SaaS Frontend")}
                className="group h-[52px] px-7 rounded-[40px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] inline-flex items-center gap-3 text-[15px] font-semibold transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <KoraRollText>Say Hello</KoraRollText>
                <span className="w-2 h-2 rounded-full bg-[#242424] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125" />
              </button>
              <Link
                href="/projects"
                className="h-[52px] px-6 rounded-[40px] bg-[#F4F3EE] hover:bg-[#EAE8E0] text-[#242424] text-[14px] font-medium inline-flex items-center transition-colors"
              >
                View Projects
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.avatar}
                alt={BRAND.name}
                className="w-11 h-11 rounded-full object-cover border border-black/10"
              />
              <div>
                <div className="text-[14px] font-medium text-[#242424]">{BRAND.name}</div>
                <div className="text-[12px] text-[#616161]">{BRAND.handle} · Builder &amp; Creator</div>
              </div>
            </div>

            <div className="space-y-1">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 text-[19px] sm:text-[24px] font-normal tracking-tight text-[#242424] hover:text-[#1E7B5A] transition-colors break-all"
              >
                {BRAND.email}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Middle Row: Socials & Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10">
          <div className="md:col-span-6 space-y-6">
            <div>
              <div className="text-[12px] text-[#616161] mb-3">Socials</div>
              <div className="flex items-center gap-4 text-[#242424]">
                <a
                  href={BRAND.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube @Telusu3D"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" />
                  </svg>
                </a>
                <a
                  href={BRAND.socials.medium}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Medium"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z" />
                  </svg>
                </a>
                <a
                  href={BRAND.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.socials.x}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <TwitterIcon className="w-4 h-4 fill-current" />
                </a>
                <a
                  href={BRAND.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 fill-current" />
                </a>
              </div>
            </div>

            <div className="text-[12px] text-[#616161]">
              ©{new Date().getFullYear()} {BRAND.handle} · All rights reserved.
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="text-[12px] text-[#616161] mb-3">Explore</div>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-6 text-[17px] font-normal text-[#242424] max-w-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 hover:text-[#1E7B5A] transition-colors"
                  >
                    <span>•</span>
                    <KoraRollText>{item.name}</KoraRollText>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Oversized Capitalized Mint Wordmark — Small to Edge-to-Edge Huge */}
        <div className="w-full overflow-hidden select-none pt-10 sm:pt-14 pb-0 -mb-1 sm:-mb-2 flex justify-center">
          <motion.div
            style={{
              scale: wordmarkScale,
              y: wordmarkY,
              opacity: wordmarkOpacity,
              transformOrigin: "50% 100%",
              fontFamily: "var(--font-manrope), 'Inter', system-ui, sans-serif",
            }}
            className="text-[13.4vw] sm:text-[12.6vw] font-extrabold uppercase tracking-[-0.065em] leading-[0.78] text-center text-[#5DC39B] pointer-events-none will-change-[transform,opacity] whitespace-nowrap"
          >
            SAGARSOLVES
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};
