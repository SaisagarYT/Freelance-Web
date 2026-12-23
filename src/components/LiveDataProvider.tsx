"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  GITHUB_PROJECTS_CONFIG,
  MEDIUM_ARCHIVE_POSTS,
  MEDIUM_CONFIG,
  YOUTUBE_CONFIG,
} from "@/data/brand";

const CACHE_PREFIX = "sagarsolves_cache_v1_";
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export interface LiveYouTubeStats {
  views: string;
  viewsNum: number;
  subs: string;
  videos: string;
  isLive: boolean;
}

export interface CachedGitHubRepo {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  default_branch: string;
}

export interface LiveDataContextValue {
  ytStats: LiveYouTubeStats | null;
  ytLoading: boolean;
  githubRepos: CachedGitHubRepo[];
  githubLoading: boolean;
  mediumCount: number;
  mediumLive: boolean;
  refreshAll: () => void;
}

export function formatCompact(n: string | number): string {
  const num = Number(n);
  if (Number.isNaN(num)) return String(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(num);
}

function readCache<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: T };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function extractPostId(url: string): string {
  const clean = url.split("?")[0];
  const match =
    clean.match(/-([a-f0-9]{10,16})$/i) || clean.match(/\/p\/([a-f0-9]{10,16})/i);
  return match ? match[1] : clean;
}

// Module-level deduplication so concurrent mounts never double-fetch
let ytPromise: Promise<LiveYouTubeStats | null> | null = null;
let ghPromise: Promise<CachedGitHubRepo[]> | null = null;
let mediumPromise: Promise<number | null> | null = null;

async function fetchYouTubeStats(force = false): Promise<LiveYouTubeStats | null> {
  if (!force) {
    const cached = readCache<LiveYouTubeStats>("yt_stats");
    if (cached) return cached;
  }
  const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  if (!apiKey) return null;

  if (!ytPromise || force) {
    ytPromise = (async () => {
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${YOUTUBE_CONFIG.channelId}&key=${apiKey}`
        );
        if (!res.ok) return null;
        const data = await res.json();
        const s = data.items?.[0]?.statistics;
        if (!s) return null;
        const stats: LiveYouTubeStats = {
          views: formatCompact(s.viewCount || 0),
          viewsNum: Number(s.viewCount || 0),
          subs: formatCompact(s.subscriberCount || 0),
          videos: String(s.videoCount || 0),
          isLive: true,
        };
        writeCache("yt_stats", stats);
        return stats;
      } catch {
        return null;
      } finally {
        ytPromise = null;
      }
    })();
  }
  return ytPromise;
}

async function fetchGitHubRepos(force = false): Promise<CachedGitHubRepo[]> {
  if (!force) {
    const cached = readCache<CachedGitHubRepo[]>("gh_repos");
    if (cached) return cached;
  }

  if (!ghPromise || force) {
    ghPromise = (async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_PROJECTS_CONFIG.username}/repos?per_page=100&sort=updated`
        );
        if (!res.ok) return [];
        const data: CachedGitHubRepo[] = await res.json();
        const clean = data
          .filter((r) => !r.fork && !r.archived)
          .sort((a, b) => {
            const aFeat = GITHUB_PROJECTS_CONFIG.featuredRepos.indexOf(a.name);
            const bFeat = GITHUB_PROJECTS_CONFIG.featuredRepos.indexOf(b.name);
            if (aFeat !== -1 && bFeat !== -1) return aFeat - bFeat;
            if (aFeat !== -1) return -1;
            if (bFeat !== -1) return 1;
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          });
        writeCache("gh_repos", clean);
        return clean;
      } catch {
        return [];
      } finally {
        ghPromise = null;
      }
    })();
  }
  return ghPromise;
}

async function fetchMediumCount(force = false): Promise<number | null> {
  if (!force) {
    const cached = readCache<number>("medium_count");
    if (cached !== null) return cached;
  }

  if (!mediumPromise || force) {
    mediumPromise = (async () => {
      try {
        const res = await fetch(MEDIUM_CONFIG.rssUrl);
        if (!res.ok) return null;
        const data = await res.json();
        if (data.status !== "ok" || !Array.isArray(data.items)) return null;
        const ids = new Set<string>(MEDIUM_ARCHIVE_POSTS.map((p) => p.id));
        data.items.forEach((item: { guid?: string; link?: string }) => {
          const raw = (item.guid || item.link || "").split("?")[0];
          if (raw) ids.add(extractPostId(raw));
        });
        const count = ids.size;
        writeCache("medium_count", count);
        return count;
      } catch {
        return null;
      } finally {
        mediumPromise = null;
      }
    })();
  }
  return mediumPromise;
}

const LiveDataContext = createContext<LiveDataContextValue>({
  ytStats: null,
  ytLoading: true,
  githubRepos: [],
  githubLoading: true,
  mediumCount: MEDIUM_ARCHIVE_POSTS.length,
  mediumLive: false,
  refreshAll: () => {},
});

export function LiveDataProvider({ children }: { children: React.ReactNode }) {
  const [ytStats, setYtStats] = useState<LiveYouTubeStats | null>(null);
  const [ytLoading, setYtLoading] = useState(true);
  const [githubRepos, setGithubRepos] = useState<CachedGitHubRepo[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [mediumCount, setMediumCount] = useState<number>(MEDIUM_ARCHIVE_POSTS.length);
  const [mediumLive, setMediumLive] = useState(false);

  const hydrate = (force = false) => {
    let cancelled = false;

    fetchYouTubeStats(force).then((res) => {
      if (cancelled) return;
      if (res) setYtStats(res);
      setYtLoading(false);
    });

    fetchGitHubRepos(force).then((res) => {
      if (cancelled) return;
      if (res.length > 0) setGithubRepos(res);
      setGithubLoading(false);
    });

    fetchMediumCount(force).then((count) => {
      if (cancelled) return;
      if (count !== null) {
        setMediumCount(count);
        setMediumLive(true);
      }
    });

    return () => {
      cancelled = true;
    };
  };

  useEffect(() => {
    // Seed synchronously from fresh cache on mount to prevent any loading flash
    const cachedYt = readCache<LiveYouTubeStats>("yt_stats");
    const cachedGh = readCache<CachedGitHubRepo[]>("gh_repos");
    const cachedMed = readCache<number>("medium_count");

    if (cachedYt) {
      setYtStats(cachedYt);
      setYtLoading(false);
    }
    if (cachedGh && cachedGh.length > 0) {
      setGithubRepos(cachedGh);
      setGithubLoading(false);
    }
    if (cachedMed !== null) {
      setMediumCount(cachedMed);
      setMediumLive(true);
    }

    if (cachedYt && cachedGh && cachedMed !== null) {
      return;
    }

    return hydrate(false);
  }, []);

  return (
    <LiveDataContext.Provider
      value={{
        ytStats,
        ytLoading,
        githubRepos,
        githubLoading,
        mediumCount,
        mediumLive,
        refreshAll: () => {
          setYtLoading(true);
          setGithubLoading(true);
          hydrate(true);
        },
      }}
    >
      {children}
    </LiveDataContext.Provider>
  );
}

export function useLiveData() {
  return useContext(LiveDataContext);
}
