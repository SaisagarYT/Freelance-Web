export type ToolkitStatus = "live" | "coming-soon";

export interface ToolkitComponentItem {
  id: string;
  cat: string;
  title: string;
  desc: string;
  file: string;
  wide?: boolean;
  height: number;
  sampleCode?: string;
}

export interface ToolkitCategory {
  id: string;
  label: string;
}

export interface ToolkitChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface ToolkitFaqItem {
  q: string;
  a: string;
}

export interface ToolkitMeta {
  slug: string;
  number: string;
  name: string;
  version: string;
  status: ToolkitStatus;
  badge: string;
  tagline: string;
  description: string;
  price: number;
  licenseLabel: string;
  /** Leave empty while payment verification is pending to route CTA to Waitlist Modal. */
  checkoutUrl?: string;
  techStack: string[];
  categories: ToolkitCategory[];
  components: ToolkitComponentItem[];
  packageTree: string[];
  changelog: ToolkitChangelogEntry[];
  faqs: ToolkitFaqItem[];
}
