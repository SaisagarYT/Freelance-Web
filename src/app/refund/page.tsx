import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "14-Day Refund Policy — Sagar Solves",
  description:
    "Hassle-free 14-day refund guarantee on all digital UI toolkits sold by @sagarsolves.",
};

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <div className="flex-1 w-full max-w-[760px] mx-auto px-4 sm:px-6 pt-32 pb-20 space-y-8">
        <div>
          <Link
            href="/ui-kit"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#616161] hover:text-[#242424] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Toolkits
          </Link>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#242424]">
            14-Day Refund Policy
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#616161] leading-relaxed">
            Every live interactive component can be tested directly on our site before buying. If a toolkit still doesn&apos;t fit your workflow, you&apos;re protected.
          </p>
        </div>

        <div className="rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-7 sm:p-9 space-y-5 text-sm text-[#616161] leading-relaxed">
          <div>
            <h2 className="text-base font-medium text-[#242424] mb-1.5">
              Eligibility Window
            </h2>
            <p>
              You may request a full 100% refund within <strong>14 calendar days</strong> of purchasing any Sagar Solves UI Toolkit.
            </p>
          </div>
          <div>
            <h2 className="text-base font-medium text-[#242424] mb-1.5">
              How to Request a Refund
            </h2>
            <p>
              Email{" "}
              <a
                href="mailto:saisagarsylada@gmail.com?subject=Toolkit%20Refund%20Request"
                className="underline text-[#242424] font-medium"
              >
                saisagarsylada@gmail.com
              </a>{" "}
              from the email address used at checkout with your order ID. Refunds are processed back to your original payment method via Dodo Payments within 5–7 business days.
            </p>
          </div>
          <div>
            <h2 className="text-base font-medium text-[#242424] mb-1.5">
              Custom Engineering Sprints
            </h2>
            <p>
              Bespoke SaaS engineering and custom design sprints are governed by individual project milestone agreements rather than digital product refunds.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
