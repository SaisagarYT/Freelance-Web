import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { PageTransitionOverlay } from "@/components/PageTransitionOverlay";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteModalsProvider } from "@/components/SiteModalsProvider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sagarsolves.pages.dev"),
  title: "SAGAR SOLVES — Design Engineering, SaaS & Animated UI Toolkits",
  description:
    "Animated React UI toolkits, production Next.js applications, and custom SaaS design systems engineered by @sagarsolves.",
  keywords: [
    "Sagar Solves",
    "Design Engineer",
    "React UI Toolkit",
    "Framer Motion Components",
    "Next.js",
    "Tailwind CSS",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sagar Solves",
    title: "SAGAR SOLVES — Design Engineering & Animated UI Toolkits",
    description:
      "Animated React UI toolkits, production Next.js applications, and custom SaaS design systems by @sagarsolves.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Sagar Solves — Design Engineering & Animated React Toolkits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAGAR SOLVES — Design Engineering & Animated UI Toolkits",
    description:
      "Copy-paste React + Framer Motion toolkits and custom Next.js engineering by @sagarsolves.",
    images: ["/images/og-cover.png"],
  },
  icons: {
    icon: [
      { url: "/images/sagar_logo.svg", type: "image/svg+xml" },
      { url: "/images/sagar_brand_avatar.jpg", type: "image/jpeg" },
    ],
    apple: "/images/sagar_brand_avatar.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen bg-[#FCFCFA] text-[#242424] antialiased font-sans selection:bg-[#5DC39B] selection:text-[#242424]">
        <div aria-hidden="true" className="matte-grain-overlay" />
        <SiteModalsProvider>
          <SmoothScroll>
            <Navbar />
            <PageTransitionOverlay />
            {children}
          </SmoothScroll>
        </SiteModalsProvider>
      </body>
    </html>
  );
}
