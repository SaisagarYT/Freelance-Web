import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_TOOLKITS, getToolkitBySlug } from "@/data/toolkits";
import { ToolkitShowcase } from "@/components/toolkits/ToolkitShowcase";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return ALL_TOOLKITS.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = getToolkitBySlug(slug);
  if (!kit) {
    return { title: "Toolkit Not Found — Sagar Solves" };
  }
  return {
    title: `${kit.name} (${kit.version}) — Sagar Solves`,
    description: `${kit.components.length} animated React components. ${kit.description}`,
  };
}

export default async function ToolkitShowcasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kit = getToolkitBySlug(slug);
  if (!kit) notFound();

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col relative font-sans">
      <div className="pt-20 flex-1">
        <ToolkitShowcase toolkit={kit} />
      </div>
      <Footer />
    </main>
  );
}
