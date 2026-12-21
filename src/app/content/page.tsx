"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Play, ThumbsUp, X } from "lucide-react";
import { Footer } from "@/components/Footer";
import { InstagramIcon } from "@/components/Icons";
import {
  BRAND,
  INSTAGRAM_REELS,
  TELUSU3D_VIDEOS,
  YOUTUBE_CONFIG,
  type InstagramReel,
} from "@/data/brand";
import { RisographCanvas, type RisoBlob } from "@/components/RisographCanvas";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

interface LiveVideo {
  id: string;
  title: string;
  published: string;
  isShort: boolean;
  thumbnail: string;
  href: string;
  metric: string;
  viewCount?: string;
  viewsNum?: number;
  likeCount?: string;
  commentCount?: string;
}

interface ChannelStats {
  subscribers: string;
  views: string;
  videos: string;
  isLive: boolean;
}

function formatCompact(n: string | number): string {
  const num = Number(n);
  if (Number.isNaN(num)) return String(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(num);
}

function parseIsoDurationSeconds(iso?: string): number {
  if (!iso) return 0;
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

function cleanVideoTitle(raw: string): string {
  return raw
    .replace(/#shorts/gi, "")
    .replace(/#telugu/gi, "")
    .replace(/#animation/gi, "")
    .replace(/#3danimation/gi, "")
    .replace(/#science/gi, "")
    .replace(/#facts/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const INITIAL_REAL_VIDEOS: LiveVideo[] = TELUSU3D_VIDEOS.map((v) => ({
  id: v.id,
  title: v.title,
  published: v.published,
  isShort: v.isShort,
  thumbnail: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  href: v.isShort
    ? `https://www.youtube.com/shorts/${v.id}`
    : `https://www.youtube.com/watch?v=${v.id}`,
  metric: v.published,
}));

const IG_PALETTES: { base: [number, number, number]; blobs: RisoBlob[] }[] = [
  {
    base: [28, 36, 48],
    blobs: [
      { x: 0.22, y: 0.22, radius: 1.02, color: [62, 102, 152] },
      { x: 0.85, y: 0.85, radius: 1.05, color: [52, 118, 104] },
      { x: 0.88, y: 0.14, radius: 0.65, color: [168, 186, 178] },
    ],
  },
  {
    base: [28, 46, 38],
    blobs: [
      { x: 0.82, y: 0.14, radius: 0.78, color: [212, 210, 192] },
      { x: 0.45, y: 0.52, radius: 1.06, color: [93, 195, 155] },
      { x: 0.14, y: 0.9, radius: 0.92, color: [28, 38, 34] },
    ],
  },
  {
    base: [58, 32, 28],
    blobs: [
      { x: 0.2, y: 0.24, radius: 0.96, color: [78, 116, 154] },
      { x: 0.78, y: 0.65, radius: 1.05, color: [168, 78, 58] },
      { x: 0.86, y: 0.96, radius: 0.72, color: [208, 148, 96] },
    ],
  },
  {
    base: [36, 38, 42],
    blobs: [
      { x: 0.22, y: 0.18, radius: 1.0, color: [68, 76, 84] },
      { x: 0.56, y: 0.58, radius: 1.0, color: [118, 98, 94] },
      { x: 0.56, y: 0.96, radius: 0.82, color: [192, 166, 134] },
    ],
  },
];

function ContentPageInner() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const platform: "youtube" | "instagram" =
    tabParam === "instagram" ? "instagram" : "youtube";

  const [videos, setVideos] = useState<LiveVideo[]>(INITIAL_REAL_VIDEOS);
  const [stats, setStats] = useState<ChannelStats>({
    subscribers: YOUTUBE_CONFIG.fallbackStats.subscribers,
    views: `${INITIAL_REAL_VIDEOS.length} videos`,
    videos: String(INITIAL_REAL_VIDEOS.length),
    isLive: false,
  });
  const [activeVideo, setActiveVideo] = useState<LiveVideo | null>(null);
  const [activeReel, setActiveReel] = useState<InstagramReel | null>(null);
  const [igCategory, setIgCategory] = useState("All");
  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  // Live refresh from @Telusu3D public RSS feed (no API key required!)
  // AND optional YouTube Data API v3 live view/sub counts when NEXT_PUBLIC_YOUTUBE_API_KEY is set.
  useEffect(() => {
    let cancelled = false;

    async function hydrateLive() {
      let currentIds = INITIAL_REAL_VIDEOS.map((v) => v.id);

      // 1. Live YouTube RSS via rss2json (zero API key, always fresh latest uploads)
      try {
        const rssRes = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
            YOUTUBE_CONFIG.rssFeedUrl
          )}`
        );
        if (rssRes.ok) {
          const data = await rssRes.json();
          if (!cancelled && data.status === "ok" && Array.isArray(data.items) && data.items.length > 0) {
            const fresh: LiveVideo[] = data.items
              .map((item: { guid?: string; link?: string; title?: string; pubDate?: string }) => {
                const vid =
                  (item.guid || "").replace("yt:video:", "") ||
                  (item.link || "").match(/v=([^&]+)/)?.[1] ||
                  "";
                if (!vid) return null;
                const cleanTitle = (item.title || "")
                  .replace(/#shorts/gi, "")
                  .replace(/#telugu/gi, "")
                  .replace(/#animation/gi, "")
                  .replace(/#3danimation/gi, "")
                  .replace(/#science/gi, "")
                  .replace(/#facts/gi, "")
                  .replace(/\s{2,}/g, " ")
                  .trim();
                const isShort = /#shorts/i.test(item.title || "") || (item.link || "").includes("/shorts/");
                const pub = (item.pubDate || "").slice(0, 10);
                return {
                  id: vid,
                  title: cleanTitle || item.title || "Telusu3D Video",
                  published: pub,
                  isShort,
                  thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
                  href: isShort
                    ? `https://www.youtube.com/shorts/${vid}`
                    : `https://www.youtube.com/watch?v=${vid}`,
                  metric: pub,
                };
              })
              .filter(Boolean) as LiveVideo[];

            if (fresh.length > 0) {
              currentIds = fresh.map((v) => v.id);
              setVideos(fresh);
              setStats((prev) => ({
                ...prev,
                videos: String(fresh.length),
                views: prev.isLive ? prev.views : `${fresh.length} live uploads`,
              }));
            }
          }
        }
      } catch {
        // Keep exact verified initial real videos
      }

      // 2. YouTube Data API v3: fetch ALL uploads (up to 50) + live channel & per-video views/likes/duration
      const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
      if (!apiKey || cancelled) return;

      try {
        const chRes = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=statistics,contentDetails&id=${YOUTUBE_CONFIG.channelId}&key=${apiKey}`
        );
        if (!chRes.ok) return;
        const chData = await chRes.json();
        const chItem = chData.items?.[0];
        const chStats = chItem?.statistics;
        if (!cancelled && chStats) {
          setStats({
            subscribers: formatCompact(chStats.subscriberCount),
            views: formatCompact(chStats.viewCount),
            videos: String(chStats.videoCount),
            isLive: true,
          });
        }

        const uploadsPlaylistId =
          chItem?.contentDetails?.relatedPlaylists?.uploads ||
          YOUTUBE_CONFIG.channelId.replace(/^UC/, "UU");

        // Fetch ALL published videos (max 50 in 1 quota unit!)
        const plRes = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${apiKey}`
        );
        if (plRes.ok && !cancelled) {
          const plData = await plRes.json();
          const plItems = plData.items || [];
          const allIds = plItems
            .map((i: { snippet?: { resourceId?: { videoId?: string } } }) => i.snippet?.resourceId?.videoId)
            .filter(Boolean) as string[];

          if (allIds.length > 0) {
            const vidRes = await fetch(
              `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${allIds.join(",")}&key=${apiKey}`
            );
            const metaMap: Record<
              string,
              {
                viewCount?: string;
                viewsNum?: number;
                likeCount?: string;
                commentCount?: string;
                durationSec?: number;
              }
            > = {};

            if (vidRes.ok) {
              const vidData = await vidRes.json();
              (vidData.items || []).forEach(
                (item: {
                  id: string;
                  statistics?: {
                    viewCount?: string;
                    likeCount?: string;
                    commentCount?: string;
                  };
                  contentDetails?: { duration?: string };
                }) => {
                  metaMap[item.id] = {
                    viewCount: item.statistics
                      ? formatCompact(item.statistics.viewCount || 0)
                      : undefined,
                    viewsNum: item.statistics
                      ? Number(item.statistics.viewCount || 0)
                      : undefined,
                    likeCount: item.statistics
                      ? formatCompact(item.statistics.likeCount || 0)
                      : undefined,
                    commentCount: item.statistics
                      ? formatCompact(item.statistics.commentCount || 0)
                      : undefined,
                    durationSec: parseIsoDurationSeconds(
                      item.contentDetails?.duration
                    ),
                  };
                }
              );
            }

            const fullList: LiveVideo[] = plItems
              .map(
                (i: {
                  snippet?: {
                    resourceId?: { videoId?: string };
                    title?: string;
                    publishedAt?: string;
                  };
                }) => {
                  const vid = i.snippet?.resourceId?.videoId;
                  if (!vid) return null;
                  const rawTitle = i.snippet?.title || "Telusu3D Video";
                  const meta = metaMap[vid];
                  const isShort =
                    /#shorts/i.test(rawTitle) ||
                    (typeof meta?.durationSec === "number" &&
                      meta.durationSec > 0 &&
                      meta.durationSec <= 65);
                  const pub = (i.snippet?.publishedAt || "").slice(0, 10);
                  return {
                    id: vid,
                    title: cleanVideoTitle(rawTitle) || rawTitle,
                    published: pub,
                    isShort,
                    thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
                    href: isShort
                      ? `https://www.youtube.com/shorts/${vid}`
                      : `https://www.youtube.com/watch?v=${vid}`,
                    metric: meta?.viewCount ? `${meta.viewCount} views` : pub,
                    viewCount: meta?.viewCount,
                    viewsNum: meta?.viewsNum,
                    likeCount: meta?.likeCount,
                    commentCount: meta?.commentCount,
                  };
                }
              )
              .filter(Boolean) as LiveVideo[];

            if (!cancelled && fullList.length > 0) {
              setVideos(fullList);
              return;
            }
          }
        }

        // Fallback: batch-fetch stats for RSS items only if playlist call failed
        const activeIds = currentIds.join(",");
        if (!activeIds || cancelled) return;

        const vidRes = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${activeIds}&key=${apiKey}`
        );
        if (!vidRes.ok) return;
        const vidData = await vidRes.json();
        const statsMap: Record<
          string,
          { viewCount?: string; viewsNum?: number; likeCount?: string; commentCount?: string }
        > = {};

        (vidData.items || []).forEach(
          (item: {
            id: string;
            statistics?: {
              viewCount?: string;
              likeCount?: string;
              commentCount?: string;
            };
          }) => {
            if (item.statistics) {
              statsMap[item.id] = {
                viewCount: formatCompact(item.statistics.viewCount || 0),
                viewsNum: Number(item.statistics.viewCount || 0),
                likeCount: formatCompact(item.statistics.likeCount || 0),
                commentCount: formatCompact(item.statistics.commentCount || 0),
              };
            }
          }
        );

        if (!cancelled) {
          setVideos((prev) =>
            prev.map((v) =>
              statsMap[v.id]
                ? {
                    ...v,
                    viewCount: statsMap[v.id].viewCount,
                    viewsNum: statsMap[v.id].viewsNum,
                    likeCount: statsMap[v.id].likeCount,
                    commentCount: statsMap[v.id].commentCount,
                    metric: `${statsMap[v.id].viewCount} views`,
                  }
                : v
            )
          );
        }
      } catch {
        // Silent fallback
      }
    }

    hydrateLive();
    return () => {
      cancelled = true;
    };
  }, []);

  const isYT = platform === "youtube";
  const longFormAll = videos.filter((v) => !v.isShort);
  const longCount = longFormAll.length;

  // Auto-advance the Long-Form hero banner carousel every 4.8s (pauses on hover)
  useEffect(() => {
    if (!isYT || longCount <= 1 || bannerPaused) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % longCount);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isYT, longCount, bannerPaused]);

  const safeBannerIdx = longCount > 0 ? bannerIdx % longCount : 0;

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans overflow-x-clip">
      <section className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-24">
        {/* Clean Platform Header */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`header-${platform}`}
            initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(5px)" }}
            transition={{ duration: 0.28, ease: KORA_EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#242424]/[0.08]"
          >
            <div className="flex items-center gap-4">
              <img
                src={isYT ? "/images/telusu3d_avatar.jpg" : BRAND.avatar}
                alt={isYT ? "Telusu3D" : "Sagar Solves"}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover object-top border border-black/10 shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#1E7B5A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5DC39B] animate-pulse" />
                  {isYT
                    ? `YouTube · Live Feed (${videos.length})`
                    : "Instagram · Reels & Carousels"}
                </div>
                <h1 className="text-[clamp(2rem,4.4vw,3.4rem)] font-semibold tracking-[-0.04em] leading-[1.02] text-[#242424]">
                  {isYT ? YOUTUBE_CONFIG.handle : BRAND.handle}
                  <span className="text-[#5DC39B]">.</span>
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={isYT ? YOUTUBE_CONFIG.channelUrl : BRAND.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="group h-11 pl-5 pr-1.5 rounded-full bg-[#242424] hover:bg-[#141414] matte-surface-dark text-[#FFFFFA] text-xs sm:text-sm font-medium inline-flex items-center gap-3 transition-all active:scale-95"
              >
                <span>{isYT ? "Subscribe on YouTube" : "Open Instagram"}</span>
                <span className="w-8 h-8 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center transition-transform group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* YOUTUBE: Organized Section-by-Section (Live Stats Strip -> Featured Banner -> Long-Form -> Exact 9:16 Shorts) */}
        {isYT && (() => {
          const longFormVideos = videos.filter((v) => !v.isShort);
          const shortsVideos = videos
            .filter((v) => v.isShort)
            .sort((a, b) => (b.viewsNum ?? -1) - (a.viewsNum ?? -1));
          const activeBanner = longFormVideos[safeBannerIdx] ?? longFormVideos[0];

          return (
            <div className="pt-7 space-y-12">
              {/* TOP LIVE CHANNEL STATS STRIP */}
              <div className="rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2">
                <div className="rounded-[20px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#242424]/[0.08]">
                  {[
                    {
                      label: "Total Views",
                      value: stats.isLive ? stats.views : "—",
                      hint: "Lifetime channel views",
                    },
                    {
                      label: "Subscribers",
                      value: stats.isLive ? stats.subscribers : "—",
                      hint: "Telusu3D community",
                    },
                    {
                      label: "Published Videos",
                      value: stats.videos,
                      hint: `${shortsVideos.length} Shorts · ${longFormVideos.length} Long`,
                    },
                    {
                      label: "Feed Status",
                      value: stats.isLive ? "Live" : "Syncing",
                      hint: stats.isLive ? "YouTube Data API v3" : "Public RSS fallback",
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
                          <span
                            className={`w-2.5 h-2.5 rounded-full bg-[#5DC39B] shrink-0 ${
                              stats.isLive ? "animate-pulse" : ""
                            }`}
                          />
                        )}
                        <span>{item.value}</span>
                      </div>
                      <div className="text-xs text-[#616161]">{item.hint}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              {/* SECTION 1: AUTO-ROTATING LONG-FORM BANNER CAROUSEL (Exact 16:9) */}
              {activeBanner && (
                <div
                  className="space-y-4"
                  onMouseEnter={() => setBannerPaused(true)}
                  onMouseLeave={() => setBannerPaused(false)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#242424]">
                      Long-Form Videos
                    </h2>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#616161] tabular-nums">
                        {safeBannerIdx + 1} / {longFormVideos.length}
                      </span>
                      {longFormVideos.length > 1 && (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setBannerIdx(
                                (prev) =>
                                  (prev - 1 + longFormVideos.length) %
                                  longFormVideos.length
                              )
                            }
                            aria-label="Previous long-form video"
                            className="w-8 h-8 rounded-full bg-[#F4F3EE] hover:bg-[#242424] text-[#242424] hover:text-[#FCFCFA] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setBannerIdx(
                                (prev) => (prev + 1) % longFormVideos.length
                              )
                            }
                            aria-label="Next long-form video"
                            className="w-8 h-8 rounded-full bg-[#F4F3EE] hover:bg-[#242424] text-[#242424] hover:text-[#FCFCFA] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-[30px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2.5 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBanner.id}
                        initial={{ opacity: 0, x: 24, filter: "blur(4px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: -24, filter: "blur(4px)" }}
                        transition={{ duration: 0.36, ease: KORA_EASE }}
                        className="rounded-[22px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                      >
                        {/* Exact 16:9 Thumbnail — Zero Cropping */}
                        <button
                          type="button"
                          onClick={() => setActiveVideo(activeBanner)}
                          className="group lg:col-span-7 relative aspect-video w-full rounded-[18px] overflow-hidden bg-[#1E211F] cursor-pointer"
                        >
                          <img
                            src={`https://i.ytimg.com/vi/${activeBanner.id}/maxresdefault.jpg`}
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (!img.src.includes("hqdefault")) {
                                img.src = `https://i.ytimg.com/vi/${activeBanner.id}/hqdefault.jpg`;
                              }
                            }}
                            alt={activeBanner.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/25 transition-colors">
                            <span className="w-16 h-16 rounded-full bg-[#FCFCFA] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center shadow-xl transition-all group-hover:scale-105">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </span>
                        </button>

                        {/* Clean Details Column */}
                        <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:pr-2">
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="px-3 py-1 rounded-full bg-[#242424] text-[#FCFCFA] text-[11px] font-medium">
                                Long-Form
                              </span>
                              <span className="text-xs font-mono text-[#616161]">
                                {activeBanner.published}
                              </span>
                              {activeBanner.viewCount && (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#242424] tabular-nums">
                                  <Eye className="w-3.5 h-3.5 text-[#1E7B5A]" />
                                  {activeBanner.viewCount} views
                                </span>
                              )}
                              {activeBanner.likeCount && (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#616161] tabular-nums">
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                  {activeBanner.likeCount}
                                </span>
                              )}
                            </div>

                            <h3 className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.22] text-[#242424]">
                              {activeBanner.title}
                            </h3>

                            <p className="text-[14px] leading-[1.6] text-[#616161]">
                              Full widescreen 3D simulation &amp; storytelling on{" "}
                              <strong className="text-[#242424]">
                                {YOUTUBE_CONFIG.handle}
                              </strong>
                              .
                            </p>

                            <div className="pt-1 flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => setActiveVideo(activeBanner)}
                                className="h-11 px-6 rounded-full bg-[#5DC39B] hover:bg-[#4eb48c] matte-surface-mint text-[#242424] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                              >
                                <Play className="w-4 h-4 fill-current" />
                                <span>Watch Here</span>
                              </button>
                              <a
                                href={activeBanner.href}
                                target="_blank"
                                rel="noreferrer"
                                className="h-11 px-5 rounded-full bg-[#F4F3EE] hover:bg-[#EAE8E0] text-[#242424] text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                              >
                                <span>YouTube</span>
                                <ArrowUpRight className="w-4 h-4" />
                              </a>
                            </div>
                          </div>

                          {/* Dot Indicators for Switching Long-Form Videos */}
                          {longFormVideos.length > 1 && (
                            <div className="flex items-center gap-2 pt-2">
                              {longFormVideos.map((vid, idx) => {
                                const active = idx === safeBannerIdx;
                                return (
                                  <button
                                    key={vid.id}
                                    type="button"
                                    onClick={() => setBannerIdx(idx)}
                                    aria-label={`Show video ${idx + 1}`}
                                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                      active
                                        ? "w-8 bg-[#5DC39B]"
                                        : "w-2 bg-[#242424]/18 hover:bg-[#242424]/40"
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* SECTION 3: SHORTS (Exact 9:16 Vertical Containers — Never Stretched!) */}
              {shortsVideos.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-t border-[#242424]/[0.08] pt-8">
                    <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#242424]">
                      Shorts
                    </h2>
                    <span className="text-xs font-mono uppercase tracking-[0.1em] text-[#616161]">
                      {shortsVideos.length} Vertical · 9:16
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {shortsVideos.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveVideo(item)}
                        className="group rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-1.5 text-left flex flex-col cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                      >
                        {/* Clean 9:16 Thumbnail — Zero Text Overlay */}
                        <div className="relative aspect-[9/16] w-full rounded-[17px] overflow-hidden bg-[#1E211F]">
                          <img
                            src={`https://i.ytimg.com/vi/${item.id}/oar2.jpg`}
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (!img.src.includes("hqdefault")) {
                                img.src = `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`;
                                img.classList.add("scale-[1.85]");
                              }
                            }}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                          <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity">
                            <span className="w-11 h-11 rounded-full bg-[#FCFCFA] text-[#242424] flex items-center justify-center shadow-lg">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </span>
                          </span>
                        </div>

                        {/* Dedicated Matte Card Footer (Title + Date/Views + Play) */}
                        <div className="flex-1 mt-1.5 rounded-[16px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light px-3 py-3 flex flex-col justify-between gap-2.5">
                          <h3 className="text-[12.5px] font-semibold leading-[1.38] tracking-[-0.01em] text-[#242424] line-clamp-2">
                            {item.title}
                          </h3>

                          <div className="pt-2 border-t border-[#242424]/[0.07] flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0 text-[10.5px] font-mono text-[#616161] tabular-nums">
                              {item.viewCount ? (
                                <>
                                  <span className="inline-flex items-center gap-1 text-[#242424] font-medium">
                                    <Eye className="w-3 h-3 text-[#1E7B5A]" />
                                    {item.viewCount}
                                  </span>
                                  {item.likeCount && (
                                    <span className="inline-flex items-center gap-1">
                                      <ThumbsUp className="w-2.5 h-2.5" />
                                      {item.likeCount}
                                    </span>
                                  )}
                                </>
                              ) : (
                                <span className="truncate">{item.published}</span>
                              )}
                            </div>
                            <span className="w-6 h-6 rounded-full bg-[#F4F3EE] group-hover:bg-[#5DC39B] text-[#242424] flex items-center justify-center shrink-0 transition-colors">
                              <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* INSTAGRAM: Real @sagarsolves Reels Wall (Sorted Highest -> Lowest Views, Playable Embed Modal) */}
        {!isYT && (() => {
          const categories = [
            "All",
            ...Array.from(new Set(INSTAGRAM_REELS.map((r) => r.category))),
          ];
          const filteredReels =
            igCategory === "All"
              ? INSTAGRAM_REELS
              : INSTAGRAM_REELS.filter((r) => r.category === igCategory);
          const totalIgViews = INSTAGRAM_REELS.reduce((s, r) => s + r.views, 0);

          return (
            <div className="pt-7 space-y-8">
              {/* Stats Strip */}
              <div className="rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2">
                <div className="rounded-[20px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light grid grid-cols-2 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#242424]/[0.08]">
                  <div className="px-6 py-5 flex flex-col gap-1">
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]">
                      Featured Reels
                    </span>
                    <span className="text-[32px] font-semibold tracking-[-0.04em] leading-none text-[#242424] tabular-nums">
                      {INSTAGRAM_REELS.length}
                    </span>
                    <span className="text-xs text-[#616161]">Reels only · no slides</span>
                  </div>
                  <div className="px-6 py-5 flex flex-col gap-1">
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]">
                      Visible Views
                    </span>
                    <span className="text-[32px] font-semibold tracking-[-0.04em] leading-none text-[#242424] tabular-nums">
                      {formatCompact(totalIgViews)}
                    </span>
                    <span className="text-xs text-[#616161]">Sorted highest → lowest</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 px-6 py-5 flex flex-col gap-1">
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]">
                      Playback
                    </span>
                    <span className="text-[32px] font-semibold tracking-[-0.04em] leading-none text-[#1E7B5A]">
                      Inline
                    </span>
                    <span className="text-xs text-[#616161]">Click any reel to watch</span>
                  </div>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const active = igCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setIgCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#5DC39B] text-[#242424] matte-surface-mint"
                          : "bg-[#F4F3EE] text-[#616161] hover:text-[#242424] hover:bg-[#EAE8E0]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* 9:16 Matte Reels Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredReels.map((reel, idx) => {
                  const pal = IG_PALETTES[idx % IG_PALETTES.length];
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReel(reel)}
                      className="group rounded-[24px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-1.5 text-left flex flex-col cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                    >
                      {/* Clean 9:14 Real Thumbnail Cover (Zero Hotlink Breakage) */}
                      <div className="relative aspect-[9/14] w-full rounded-[17px] overflow-hidden bg-[#1E211F]">
                        {reel.thumbnail ? (
                          <img
                            src={reel.thumbnail}
                            alt={reel.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        ) : (
                          <RisographCanvas
                            baseColor={pal.base}
                            blobs={pal.blobs}
                            seed={700 + idx * 31}
                            className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        )}
                        <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/22 transition-opacity">
                          <span className="w-11 h-11 rounded-full bg-[#FCFCFA] text-[#242424] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </span>
                        </span>
                      </div>

                      {/* Dedicated Matte Card Footer (Title + Views + Play) */}
                      <div className="flex-1 mt-1.5 rounded-[16px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light px-3 py-3 flex flex-col justify-between gap-2.5">
                        <h3 className="text-[12.5px] font-semibold leading-[1.38] tracking-[-0.01em] text-[#242424] line-clamp-2">
                          {reel.title}
                        </h3>
                        <div className="pt-2 border-t border-[#242424]/[0.07] flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#242424] font-medium tabular-nums">
                            <Eye className="w-3 h-3 text-[#1E7B5A]" />
                            {reel.views} views
                          </span>
                          <span className="text-[10px] font-mono text-[#616161]">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Playable YouTube Modal Player */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.24, ease: KORA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-[28px] bg-[#1E211F] border border-white/10 p-3 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-3 pb-3">
                <span className="text-sm font-medium text-[#FFFFFA] truncate">
                  {activeVideo.title}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeVideo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="h-8 px-3 rounded-full bg-[#5DC39B] text-[#242424] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFFFA] flex items-center justify-center cursor-pointer"
                    aria-label="Close player"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative aspect-video w-full rounded-[18px] overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                  title={activeVideo.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playable Instagram Reel Modal Embed */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.24, ease: KORA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-[28px] bg-[#1E211F] border border-white/10 p-3 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-2 pb-3">
                <span className="text-sm font-medium text-[#FFFFFA] truncate">
                  {activeReel.title}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeReel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="h-8 px-3 rounded-full bg-[#5DC39B] text-[#242424] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFFFA] flex items-center justify-center cursor-pointer"
                    aria-label="Close reel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative h-[620px] max-h-[75vh] w-full rounded-[18px] overflow-hidden bg-white">
                <iframe
                  src={`https://www.instagram.com/reel/${activeReel.id}/embed/`}
                  title={activeReel.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}

export default function ContentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FCFCFA]" />}>
      <ContentPageInner />
    </Suspense>
  );
}
