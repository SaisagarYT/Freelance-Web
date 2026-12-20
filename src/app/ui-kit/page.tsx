import React from "react";
import type { Metadata } from "next";
import { ToolkitDirectory } from "@/components/toolkits/ToolkitDirectory";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "UI Toolkits — Sagar Solves",
  description:
    "Explore animated React, Tailwind CSS, and Framer Motion UI toolkits engineered by @sagarsolves.",
};

export default function UiKitHubPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col relative font-sans">
      <div className="pt-20 flex-1">
        <ToolkitDirectory />
      </div>
      <Footer />
    </main>
  );
}
