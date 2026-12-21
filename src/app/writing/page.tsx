"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Eye,
  Heart,
  LayoutGrid,
  MessageSquare,
  Rows3,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { MEDIUM_ARCHIVE_POSTS, MEDIUM_CONFIG } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

interface MediumPost {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  publication: string;
  presentations: number;
  views: number;
  reads: number;
  claps: number;
  responses: number;
  thumbnail: string | null;
  topic: string;
  excerpt: string;
  readTime: string;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function extractPostId(url: string): string {
  const clean = url.split("?")[0];
  const match = clean.match(/-([a-f0-9]{10,16})$/i) || clean.match(/\/p\/([a-f0-9]{10,16})/i);
  return match ? match[1] : clean;
}

function inferPublication(url: string): string {
  if (url.includes("/the-capricorn/")) return "The Capricorn";
  if (url.includes("/pen-with-paper/")) return "Pen With Paper";
  return "Personal";
}

function inferTopic(title: string, categories: string[]): string {
  const joined = `${title} ${categories.join(" ")}`.toLowerCase();
  if (/hack|cyber|scam|firewall|chip|security|password/.test(joined)) return "Cybersecurity";
  if (/automate|reverse engineer|coding|developer|microsoft|space|career|job/.test(joined))
    return "Engineering";
  return "AI";
}

const INITIAL_POSTS: MediumPost[] = MEDIUM_ARCHIVE_POSTS.map((p) => ({
  id: p.id,
  title: p.title,
  link: p.link,
  pubDate: p.pubDate,
  publication: p.publication,
  presentations: p.presentations,
  views: p.views,
  reads: p.reads,
  claps: p.claps,
  responses: p.responses,
  thumbnail: p.thumbnail,
  topic: p.topic,
  excerpt: p.excerpt || `Published in ${p.publication} on Medium.`,
  readTime: p.readTime,
}));

export default function WritingPage() {
  const [posts, setPosts] = useState<MediumPost[]>(INITIAL_POSTS);
  const [isLive, setIsLive] = useState(false);
  const [filter, setFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  // Merge live Medium RSS posts (latest 10 + full excerpts) onto the verified 29-story lifetime stats archive
  useEffect(() => {
    let cancelled = false;

    async function hydrateLive() {
      try {
        const res = await fetch(MEDIUM_CONFIG.rssUrl);
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || data.status !== "ok" || !Array.isArray(data.items)) return;

        const byId = new Map<string, MediumPost>(INITIAL_POSTS.map((p) => [p.id, p]));

        data.items.forEach(
          (item: {
            title?: string;
            link?: string;
            guid?: string;
            pubDate?: string;
            thumbnail?: string;
            description?: string;
            content?: string;
            categories?: string[];
          }) => {
            const rawLink = (item.link || "").split("?")[0];
            if (!rawLink) return;
            const id = extractPostId(item.guid || rawLink);
            const rawHtml = item.description || item.content || "";
            const imgMatch = rawHtml.match(/<img[^>]+src="([^"]+)"/i);
            const cleanText = stripHtml(rawHtml);
            const existing = byId.get(id);
            const categories = Array.isArray(item.categories) ? item.categories : [];
            const title = item.title || existing?.title || "Medium Story";

            byId.set(id, {
              id,
              title,
              link: rawLink,
              pubDate: (item.pubDate || existing?.pubDate || "").slice(0, 10),
              publication: existing?.publication || inferPublication(rawLink),
              presentations: existing?.presentations ?? 0,
              views: existing?.views ?? 0,
              reads: existing?.reads ?? 0,
              claps: existing?.claps ?? 0,
              responses: existing?.responses ?? 0,
              thumbnail:
                existing?.thumbnail ||
                item.thumbnail ||
                (imgMatch ? imgMatch[1] : null),
              topic: existing?.topic || inferTopic(title, categories),
              excerpt:
                cleanText.length > 0
                  ? cleanText.slice(0, 185) + (cleanText.length > 185 ? "…" : "")
                  : existing?.excerpt || "",
              readTime: existing?.readTime || "Read on Medium",
            });
          }
        );

        const merged = Array.from(byId.values());
        if (!cancelled) {
          setPosts(merged);
          setIsLive(true);
        }
      } catch {
        // Keep verified 29-story lifetime stats archive
      }
    }

    hydrateLive();
    return () => {
      cancelled = true;
    };
  }, []);

  // Top banner = #1 highest real lifetime views from medium.com/me/stats
  const topStory = useMemo(() => {
    if (posts.length === 0) return null;
    return [...posts].sort(
      (a, b) =>
        b.views - a.views ||
        b.reads - a.reads ||
        b.pubDate.localeCompare(a.pubDate)
    )[0];
  }, [posts]);

  const filterOptions = useMemo(
    () => ["All", "The Capricorn", "Pen With Paper", "AI", "Engineering", "Cybersecurity"],
    []
  );

  // Remaining stories below the top banner, sorted highest -> lowest views
  const remainingPosts = useMemo(() => {
    const base =
      filter === "All"
        ? posts.filter((p) => p.id !== topStory?.id)
        : posts.filter((p) => p.publication === filter || p.topic === filter);
    return base.sort(
      (a, b) =>
        b.views - a.views ||
        b.reads - a.reads ||
        b.pubDate.localeCompare(a.pubDate)
    );
  }, [posts, filter, topStory]);

  const totalViews = useMemo(() => posts.reduce((s, p) => s + p.views, 0), [posts]);
  const totalReads = useMemo(() => posts.reduce((s, p) => s + p.reads, 0), [posts]);
  const totalPresentations = useMemo(
    () => posts.reduce((s, p) => s + p.presentations, 0),
    [posts]
  );

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans overflow-x-clip">
      <section className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-24">
        {/* Clean Editorial Header with Real Medium Profile */}
        <motion.div
          initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.35, ease: KORA_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#242424]/[0.08]"
        >
          <div className="flex items-center gap-4">
            <img
              src={MEDIUM_CONFIG.avatar}
              alt={MEDIUM_CONFIG.name}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover object-top border border-black/10 shrink-0"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#1E7B5A] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B] animate-pulse" />
                {isLive
                  ? `Medium · Live Stats + RSS (${posts.length})`
                  : `Medium · Verified Stats (${posts.length})`}
              </div>
              <h1 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold tracking-[-0.04em] leading-[1.02] text-[#242424]">
                {MEDIUM_CONFIG.name}
                <span className="text-[#5DC39B]">.</span>
              </h1>
              <p className="text-xs sm:text-[13px] text-[#616161] mt-1 font-mono">
                {MEDIUM_CONFIG.handle} · {MEDIUM_CONFIG.followers} followers ·{" "}
                {MEDIUM_CONFIG.subscribers} subscribers
              </p>
            </div>
          </div>

          <a
            href={MEDIUM_CONFIG.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="group h-11 pl-5 pr-1.5 rounded-full bg-[#242424] hover:bg-[#141414] matte-surface-dark text-[#FFFFFA] text-xs sm:text-sm font-medium inline-flex items-center gap-3 self-start sm:self-auto transition-all active:scale-95"
          >
            <BookOpen className="w-4 h-4 text-[#5DC39B]" />
            <span>Follow on Medium</span>
            <span className="w-8 h-8 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center transition-transform group-hover:scale-105">
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </span>
          </a>
        </motion.div>

        <div className="pt-7 space-y-12">
          {/* REAL LIFETIME STATS STRIP (From medium.com/me/stats) */}
          <div className="rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2">
            <div className="rounded-[20px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#242424]/[0.08]">
              {[
                {
                  label: "Total Views",
                  value: totalViews.toLocaleString(),
                  hint: "Lifetime story views",
                },
                {
                  label: "Total Reads",
                  value: totalReads.toLocaleString(),
                  hint: `${totalViews > 0 ? Math.round((totalReads / totalViews) * 100) : 0}% read ratio`,
                },
                {
                  label: "Presentations",
                  value: totalPresentations.toLocaleString(),
                  hint: `${posts.length} published stories`,
                },
                {
                  label: "Top Story",
                  value: topStory ? `${topStory.views}` : "—",
                  hint: "Views on #1 article",
                  accent: true,
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: KORA_EASE }}
                  className="px-6 py-5 sm:px-7 sm:py-6 flex flex-col justify-between gap-1.5"
                >
                  <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]">
                    {item.label}
                  </div>
                  <div
                    className={`text-[30px] sm:text-[38px] font-semibold tracking-[-0.04em] leading-none tabular-nums inline-flex items-center gap-2.5 ${
                      item.accent ? "text-[#1E7B5A]" : "text-[#242424]"
                    }`}
                  >
                    {item.accent && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#5DC39B] shrink-0 animate-pulse" />
                    )}
                    <span>{item.value}</span>
                  </div>
                  <div className="text-xs text-[#616161]">{item.hint}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* TOP BANNER: #1 Highest Viewed Story */}
          {topStory && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#242424] inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#1E7B5A]" />
                  <span>Top Viewed Story</span>
                </h2>
                <span className="text-xs font-mono text-[#616161]">
                  Lifetime views · #1
                </span>
              </div>

              <a
                href={topStory.link}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
              >
                <div className="rounded-[22px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Clean 16:10 Cover — Zero Overlaid Text */}
                  <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-[#1E211F]">
                    {topStory.thumbnail && (
                      <img
                        src={topStory.thumbnail}
                        alt={topStory.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Story Details Column */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:pr-2">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full bg-[#242424] text-[#FCFCFA] text-[11px] font-medium">
                          {topStory.publication}
                        </span>
                        <span className="text-xs font-mono text-[#616161]">
                          {topStory.pubDate}
                        </span>
                        <span className="text-xs font-mono text-[#616161]">
                          · {topStory.readTime}
                        </span>
                      </div>

                      <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-semibold tracking-[-0.03em] leading-[1.18] text-[#242424] group-hover:text-[#1E7B5A] transition-colors">
                        {topStory.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1.5 text-[#242424] font-semibold">
                          <Eye className="w-4 h-4 text-[#1E7B5A]" />
                          {topStory.views} views
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#1E7B5A] font-semibold">
                          <BookOpen className="w-4 h-4" />
                          {topStory.reads} reads
                        </span>
                        <span className="text-xs text-[#616161]">
                          {topStory.presentations} presentations
                        </span>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-3">
                        <span className="h-11 px-6 rounded-full bg-[#5DC39B] group-hover:bg-[#4eb48c] matte-surface-mint text-[#242424] text-sm font-semibold inline-flex items-center gap-2 transition-colors">
                          <span>Read on Medium</span>
                          <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          )}

          {/* REMAINING STORIES BELOW (Sorted Highest -> Lowest Views) */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#242424]/[0.08] pt-8">
              <div className="flex items-center gap-3">
                <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#242424]">
                  {filter === "All" ? "All Stories" : filter}
                </h2>
                <span className="text-xs font-mono text-[#616161] tabular-nums">
                  {remainingPosts.length}
                </span>
              </div>

              {/* Filter Pills + Box/List View Toggle */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {filterOptions.map((opt) => {
                    const active = filter === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFilter(opt)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#5DC39B] text-[#242424] matte-surface-mint"
                            : "bg-[#F4F3EE] text-[#616161] hover:text-[#242424] hover:bg-[#EAE8E0]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Grid / Full-Width Row View Toggle */}
                <div
                  role="group"
                  aria-label="Article layout view"
                  className="inline-flex items-center p-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.07] shrink-0"
                >
                  {[
                    { id: "grid" as const, label: "Box", icon: LayoutGrid },
                    { id: "list" as const, label: "List", icon: Rows3 },
                  ].map(({ id, label, icon: Icon }) => {
                    const active = viewMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setViewMode(id)}
                        aria-pressed={active}
                        title={`${label} view`}
                        className={`relative h-7 px-3 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          active ? "text-[#FCFCFA]" : "text-[#616161] hover:text-[#242424]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="writingViewPill"
                            transition={{ type: "spring", stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-[#242424]"
                          />
                        )}
                        <Icon className="relative z-10 w-3.5 h-3.5" />
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {viewMode === "grid" ? (
                <motion.div
                  key="grid-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KORA_EASE }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
                >
                  {remainingPosts.map((post, idx) => (
                    <motion.a
                      key={post.id}
                      href={post.link}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.36,
                        delay: (idx % 3) * 0.04,
                        ease: KORA_EASE,
                      }}
                      className="group rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-1.5 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                    >
                      {/* Clean 16:10 Thumbnail — Zero Overlaid Text */}
                      <div className="relative aspect-[16/10] w-full rounded-[17px] overflow-hidden bg-[#1E211F]">
                        {post.thumbnail && (
                          <img
                            src={post.thumbnail}
                            alt={post.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        )}
                      </div>

                      {/* Matte Card Footer */}
                      <div className="flex-1 mt-1.5 rounded-[16px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light px-4 py-4 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#616161]">
                            <span className="truncate">{post.publication}</span>
                            <span className="shrink-0 tabular-nums">{post.readTime}</span>
                          </div>
                          <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-[1.28] text-[#242424] group-hover:text-[#1E7B5A] transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                        </div>

                        <div className="pt-2.5 border-t border-[#242424]/[0.07] flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-3 text-[11px] font-mono text-[#616161] tabular-nums">
                            <span className="inline-flex items-center gap-1 text-[#242424] font-medium">
                              <Eye className="w-3 h-3 text-[#1E7B5A]" />
                              {post.views}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="w-3 h-3" />
                              {post.reads}
                            </span>
                            {post.claps > 0 && (
                              <span className="inline-flex items-center gap-1 text-[#1E7B5A] font-medium">
                                <Heart className="w-3 h-3 fill-[#5DC39B] text-[#1E7B5A]" />
                                {post.claps}
                              </span>
                            )}
                            {post.responses > 0 && (
                              <span className="inline-flex items-center gap-1 text-[#242424] font-medium">
                                <MessageSquare className="w-3 h-3" />
                                {post.responses}
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#242424]">
                            <span>Read</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#5DC39B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="list-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KORA_EASE }}
                  className="rounded-[26px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-1.5"
                >
                  <div className="rounded-[20px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light divide-y divide-[#242424]/[0.08] overflow-hidden">
                    {remainingPosts.map((post) => (
                      <a
                        key={post.id}
                        href={post.link}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-4 sm:gap-5 px-4 py-3 sm:px-5 sm:py-3.5 hover:bg-[#F4F3EE]/60 transition-colors"
                      >
                        {/* Compact Thumbnail */}
                        <div className="w-24 sm:w-32 aspect-[16/10] rounded-[12px] overflow-hidden bg-[#1E211F] shrink-0">
                          {post.thumbnail && (
                            <img
                              src={post.thumbnail}
                              alt={post.title}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            />
                          )}
                        </div>

                        {/* Title + Meta */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-mono text-[#616161]">
                            <span className="font-medium text-[#242424]">{post.publication}</span>
                            <span>·</span>
                            <span className="tabular-nums">{post.pubDate}</span>
                            <span className="hidden sm:inline">·</span>
                            <span className="hidden sm:inline">{post.readTime}</span>
                          </div>
                          <h3 className="text-[15px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-[1.28] text-[#242424] group-hover:text-[#1E7B5A] transition-colors line-clamp-1 sm:line-clamp-2">
                            {post.title}
                          </h3>
                        </div>

                        {/* Views / Reads + Action */}
                        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                          <div className="hidden sm:flex items-center gap-3.5 text-[11px] font-mono text-[#616161] tabular-nums">
                            <span className="inline-flex items-center gap-1 text-[#242424] font-medium">
                              <Eye className="w-3.5 h-3.5 text-[#1E7B5A]" />
                              {post.views}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5" />
                              {post.reads}
                            </span>
                            {post.claps > 0 && (
                              <span className="inline-flex items-center gap-1 text-[#1E7B5A] font-medium">
                                <Heart className="w-3.5 h-3.5 fill-[#5DC39B] text-[#1E7B5A]" />
                                {post.claps}
                              </span>
                            )}
                          </div>
                          <span className="w-9 h-9 rounded-full bg-[#F4F3EE] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4 stroke-[2.2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
