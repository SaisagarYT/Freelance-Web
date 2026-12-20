import React from "react";
import { Footer } from "@/components/Footer";
import { ClassicStatusPage } from "@/components/ClassicStatusPage";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="w-full min-h-svh px-3 sm:px-5 lg:px-6 pt-[72px] pb-4 flex flex-col">
        <ClassicStatusPage
          code="404"
          kicker="Work Archive · In Progress"
          headline="Good work takes a quiet room."
          description="I'm still polishing full case studies of shipped SaaS products and motion systems. Until the doors open, take the live UI toolkits for a spin—or tell me what you're building."
        />
      </section>
      <Footer />
    </main>
  );
}
