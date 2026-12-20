import React from "react";
import { Footer } from "@/components/Footer";
import { ClassicStatusPage } from "@/components/ClassicStatusPage";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-32 sm:pt-36 pb-20 flex items-center justify-center">
        <ClassicStatusPage
          code="404"
          kicker="Work Archive · In Progress"
          headline="Good work takes a quiet room."
          description="I'm still polishing full case studies of shipped SaaS products and motion systems. Until the doors open, take the live UI toolkits for a spin—or tell me what you're building."
          primaryHref="/"
          primaryLabel="Back to Home"
          secondaryHref="/ui-kit"
          secondaryLabel="Explore UI Kit"
          inquiryLabel="Have a project in mind? Let's talk"
        />
      </section>
      <Footer />
    </main>
  );
}
