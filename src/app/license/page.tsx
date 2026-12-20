import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Commercial UI Kit License — Sagar Solves",
  description:
    "Simple, founder-friendly licensing terms for all @sagarsolves React & Framer Motion UI toolkits.",
};

export default function LicensePage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <div className="flex-1 w-full max-w-[820px] mx-auto px-4 sm:px-6 pt-32 pb-20 space-y-10">
        <div>
          <Link
            href="/ui-kit"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#616161] hover:text-[#242424] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Toolkits
          </Link>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#242424]">
            UI Kit License
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#616161] leading-relaxed">
            Every Sagar Solves UI Toolkit includes a straightforward perpetual license built for solo founders, studios, and product engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-7 space-y-4">
            <h2 className="text-lg font-medium text-[#242424]">What You Can Do</h2>
            <ul className="space-y-3 text-sm text-[#616161]">
              {[
                "Use components in unlimited personal and commercial projects.",
                "Build unlimited client websites, SaaS apps, and paid products.",
                "Modify, restyle, and adapt source files for your design system.",
                "Receive free minor updates (v1.x) for the toolkit you purchased.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-[#242424] text-[#FCFCFA] p-7 space-y-4">
            <h2 className="text-lg font-medium">What Is Restricted</h2>
            <ul className="space-y-3 text-sm text-[#FCFCFA]/80">
              {[
                "Reselling, redistributing, or republishing the raw source files as your own UI kit or component library.",
                "Sharing your download archive publicly on GitHub, Discord, or torrent/template dumps.",
                "Creating competing starter kits or marketplace bundles primarily built out of unmodified toolkit files.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/15 text-[#FCFCFA] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-xs text-[#616161] leading-relaxed">
          Questions about team seats or enterprise usage? Email{" "}
          <a
            href="mailto:saisagarsylada@gmail.com"
            className="underline text-[#242424]"
          >
            saisagarsylada@gmail.com
          </a>
          .
        </p>
      </div>
      <Footer />
    </main>
  );
}
