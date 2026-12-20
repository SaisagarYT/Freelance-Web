import { CORE_MOTION_V1 } from "./core-motion-v1";
import type { ToolkitMeta } from "./types";

/**
 * Master Toolkit Registry
 * -----------------------
 * To publish a new toolkit:
 * 1. Add preview HTMLs/covers under `public/toolkits/<slug>/`
 * 2. Create `src/data/toolkits/<slug>/index.ts` exporting your `ToolkitMeta`
 * 3. Import & append it to `ALL_TOOLKITS` below.
 *
 * Directory `/ui-kit`, per-toolkit `/ui-kit/<slug>`, Homepage counts, and Sitemap update automatically.
 */
export const ALL_TOOLKITS: ToolkitMeta[] = [CORE_MOTION_V1];

export const LIVE_TOOLKITS: ToolkitMeta[] = ALL_TOOLKITS.filter(
  (kit) => kit.status === "live"
);

export function getToolkitBySlug(slug: string): ToolkitMeta | undefined {
  return ALL_TOOLKITS.find((kit) => kit.slug === slug);
}

export function getFeaturedToolkit(): ToolkitMeta {
  return LIVE_TOOLKITS[0] ?? ALL_TOOLKITS[0];
}

export function getTotalToolkitCount(): number {
  return LIVE_TOOLKITS.length;
}

export function getTotalComponentCount(): number {
  return LIVE_TOOLKITS.reduce((sum, kit) => sum + kit.components.length, 0);
}

export type {
  ToolkitMeta,
  ToolkitComponentItem,
  ToolkitCategory,
  ToolkitChangelogEntry,
  ToolkitFaqItem,
} from "./types";
