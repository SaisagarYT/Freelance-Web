"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { KoraRollText } from "@/components/KoraMotion";
import { useSiteModals } from "@/components/SiteModalsProvider";
import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon } from "./Icons";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

export const Footer: React.FC = () => {
  const { openInquiry } = useSiteModals();

  return (
    <footer id="contact" className="w-full bg-[#5DC39B] pt-5 px-4 sm:px-6 pb-0 overflow-hidden">
      <div className="max-w-[1400px] mx-auto bg-[#FCFCFA] border border-black/[0.05] matte-surface-light rounded-t-[30px] px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 pb-0">
        {/* Top Row: Contact & Founder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: KORA_EASE }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-black/[0.06]"
        >
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-[28px] sm:text-[36px] font-normal tracking-[-0.03em] leading-[1.15] text-[#242424]">
              Ready to ship
              <br />
              faster?
            </h3>
            <p className="text-[14px] text-[#616161] max-w-sm">
              Explore our animated UI toolkits or book a dedicated engineering sprint with Sagar.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/ui-kit"
                className="group h-[52px] px-7 rounded-[40px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] inline-flex items-center gap-3 text-[15px] font-semibold transition-all duration-200 active:scale-95"
              >
                <KoraRollText>Explore Toolkits</KoraRollText>
                <span className="w-2 h-2 rounded-full bg-[#242424] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125" />
              </Link>
              <button
                type="button"
                onClick={() => openInquiry("Full SaaS Frontend")}
                className="h-[52px] px-6 rounded-[40px] bg-[#F4F3EE] hover:bg-[#EAE8E0] text-[#242424] text-[14px] font-medium transition-colors cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/sagar_brand_avatar.jpg"
                alt="Sagar Sailada"
                className="w-11 h-11 rounded-full object-cover border border-black/10"
              />
              <div>
                <div className="text-[14px] font-medium text-[#242424]">Sagar Sailada</div>
                <div className="text-[12px] text-[#616161]">Founder, @sagarsolves</div>
              </div>
            </div>

            <div className="space-y-1">
              <a
                href="mailto:saisagarsylada@gmail.com"
                className="inline-flex items-center gap-2 text-[19px] sm:text-[24px] font-normal tracking-tight text-[#242424] hover:text-[#1E7B5A] transition-colors break-all"
              >
                saisagarsylada@gmail.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Middle Row: Socials, Legal, Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10">
          <div className="md:col-span-6 space-y-6">
            <div>
              <div className="text-[12px] text-[#616161] mb-3">Socials</div>
              <div className="flex items-center gap-4 text-[#242424]">
                <a
                  href="https://x.com/Sagar_Sylada"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <TwitterIcon className="w-4 h-4 fill-current" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sai-sagar-a1a9a256"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 fill-current" />
                </a>
                <a
                  href="https://www.instagram.com/sagarsolves"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/SaisagarYT"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#1E7B5A] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[12px] text-[#616161]">
              <span>©{new Date().getFullYear()} Sagar Solves</span>
              <Link href="/license" className="hover:text-[#242424] transition-colors">
                UI Kit License
              </Link>
              <Link href="/refund" className="hover:text-[#242424] transition-colors">
                14-Day Refund
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="text-[12px] text-[#616161] mb-3">Navigation</div>
            <ul className="space-y-2 text-[18px] font-normal text-[#242424]">
              <li>
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 hover:text-[#1E7B5A] transition-colors"
                >
                  <span>•</span>
                  <KoraRollText>Home</KoraRollText>
                </Link>
              </li>
              <li>
                <Link
                  href="/ui-kit"
                  className="group inline-flex items-center gap-2 hover:text-[#1E7B5A] transition-colors"
                >
                  <span>•</span>
                  <KoraRollText>Toolkits</KoraRollText>
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-2 hover:text-[#1E7B5A] transition-colors"
                >
                  <span>•</span>
                  <KoraRollText>Work</KoraRollText>
                </Link>
              </li>
              <li>
                <Link
                  href="/links"
                  className="group inline-flex items-center gap-2 hover:text-[#1E7B5A] transition-colors"
                >
                  <span>•</span>
                  <KoraRollText>Links</KoraRollText>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Oversized Mint Wordmark (Exact Kora Signature) */}
        <div className="w-full overflow-hidden select-none pt-4 -mb-3 sm:-mb-6">
          <motion.div
            initial={{ opacity: 0, y: "45%" }}
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: KORA_EASE }}
            className="text-[13.5vw] sm:text-[12.5vw] font-semibold tracking-[-0.05em] leading-[0.82] text-center text-[#5DC39B] pointer-events-none will-change-transform whitespace-nowrap"
          >
            sagarsolves
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
