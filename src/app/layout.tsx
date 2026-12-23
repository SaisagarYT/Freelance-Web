import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { PageTransitionOverlay } from "@/components/PageTransitionOverlay";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteModalsProvider } from "@/components/SiteModalsProvider";
import { LiveDataProvider } from "@/components/LiveDataProvider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sagarsolves.pages.dev"),
  title: "sagarsolves — Projects, Content, Writing & Skills",
  description:
    "Personal brand hub for Sagar Sailada (@sagarsolves): developed web & AI projects, Instagram reels, YouTube @Telusu3D 3D simulations, Medium articles, and skills.",
  keywords: [
    "sagarsolves",
    "Sagar Sailada",
    "Telusu3D",
    "Design Engineer",
    "Next.js",
    "Blender 3D",
    "AI Workflows",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "sagarsolves",
    title: "sagarsolves — Projects, Content, Writing & Skills",
    description:
      "Developed projects, Instagram (@sagarsolves), YouTube (@Telusu3D), Medium articles, and design engineering skills.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "sagarsolves — Projects, Content, Writing & Skills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "sagarsolves — Projects, Content, Writing & Skills",
    description:
      "Developed projects, Instagram (@sagarsolves), YouTube (@Telusu3D), Medium articles, and skills.",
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
          <LiveDataProvider>
            <SmoothScroll>
              <Navbar />
              <PageTransitionOverlay />
              {children}
            </SmoothScroll>
          </LiveDataProvider>
        </SiteModalsProvider>
      </body>
    </html>
  );
}
