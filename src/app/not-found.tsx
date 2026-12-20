import React from "react";
import { Footer } from "@/components/Footer";
import { ClassicStatusPage } from "@/components/ClassicStatusPage";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-32 sm:pt-36 pb-20 flex items-center justify-center">
        <ClassicStatusPage
          code="404"
          kicker="Page not found"
          headline="Well, this page wandered off."
          description="Looks like the link took a wrong turn—or I tidied these pixels into a better home. Good news: everything you're looking for is just a click away."
          primaryHref="/"
          primaryLabel="Back to Home"
          secondaryHref="/ui-kit"
          secondaryLabel="Explore UI Kit"
          inquiryLabel="Looking for something specific? Say hi"
        />
      </section>
      <Footer />
    </main>
  );
}
