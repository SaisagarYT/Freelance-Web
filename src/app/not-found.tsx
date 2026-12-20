import React from "react";
import { Footer } from "@/components/Footer";
import { ClassicStatusPage } from "@/components/ClassicStatusPage";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      <section className="w-full min-h-svh px-3 sm:px-5 lg:px-6 pt-[72px] pb-4 flex flex-col">
        <ClassicStatusPage
          code="404"
          kicker="Page not found"
          headline="Well, this page wandered off."
          description="Looks like the link took a wrong turn—or I tidied these pixels into a better home. Good news: everything you're looking for is just a click away."
        />
      </section>
      <Footer />
    </main>
  );
}
