import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Work — Sagar Solves",
  description:
    "Selected case studies and production design engineering showcase by @sagarsolves (coming soon).",
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
