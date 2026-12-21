"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GitFork, RefreshCw, Star } from "lucide-react";
import { Footer } from "@/components/Footer";
import { GithubIcon } from "@/components/Icons";
import { RisographCanvas, type RisoBlob } from "@/components/RisographCanvas";
import { GITHUB_PROJECTS_CONFIG } from "@/data/brand";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;

interface GitHubRepo {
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

const FALLBACK_PALETTES: { base: [number, number, number]; blobs: RisoBlob[] }[] = [
  {
    base: [28, 36, 48],
    blobs: [
      { x: 0.22, y: 0.22, radius: 1.02, color: [62, 102, 152] },
      { x: 0.85, y: 0.85, radius: 1.05, color: [52, 118, 104] },
      { x: 0.88, y: 0.14, radius: 0.65, color: [168, 186, 178] },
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
    base: [28, 46, 38],
    blobs: [
      { x: 0.82, y: 0.14, radius: 0.78, color: [212, 210, 192] },
      { x: 0.45, y: 0.52, radius: 1.06, color: [93, 195, 155] },
      { x: 0.14, y: 0.9, radius: 0.92, color: [28, 38, 34] },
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

function extractReadmeImageUrl(
  markdown: string,
  username: string,
  repo: string,
  branch: string
): string | null {
  const candidates: string[] = [];

  const mdRegex = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match: RegExpExecArray | null;
  while ((match = mdRegex.exec(markdown)) !== null) {
    candidates.push(match[1]);
  }

  const htmlRegex = /<img[^>]+src=["']([^"']+)["']/gi;
  while ((match = htmlRegex.exec(markdown)) !== null) {
    candidates.push(match[1]);
  }

  const badPatterns = [
    "shields.io",
    "badgen.net",
    "badge",
    "github.com/actions",
    "komarev.com",
    "github-readme-stats",
    "streak-stats",
    "vercel.app/api",
    "img.shields",
    "opencollective",
    "buymeacoffee",
    "ko-fi",
  ];

  for (const raw of candidates) {
    const lower = raw.toLowerCase();
    if (badPatterns.some((p) => lower.includes(p))) continue;
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    const clean = raw.replace(/^\.\//, "").replace(/^\/+/, "");
    return `https://raw.githubusercontent.com/${username}/${repo}/${branch}/${clean}`;
  }

  return null;
}

export default function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [thumbnails, setThumbnails] = useState<Record<string, string | null>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scope, setScope] = useState<"featured" | "all">("featured");
  const [langFilter, setLangFilter] = useState<string>("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const isScrollingRef = React.useRef(false);
  const scrollIdleRef = React.useRef<number | null>(null);

  // Suppress hover preview pop-ups while actively scrolling for silky 60 FPS
  useEffect(() => {
    const onScroll = () => {
      isScrollingRef.current = true;
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setHoveredId(null);
      if (scrollIdleRef.current !== null) {
        window.clearTimeout(scrollIdleRef.current);
      }
      scrollIdleRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
      }, 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (scrollIdleRef.current !== null) window.clearTimeout(scrollIdleRef.current);
    };
  }, []);

  const handleRowEnter = (id: number) => {
    if (isScrollingRef.current) return;
    if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      if (!isScrollingRef.current) setHoveredId(id);
    }, 35);
  };

  const handleListLeave = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredId(null);
  };

  useEffect(() => {
    let cancelled = false;

    async function loadRepos() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_PROJECTS_CONFIG.username}/repos?per_page=100&sort=updated`
        );
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        const data: GitHubRepo[] = await res.json();
        if (cancelled) return;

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

        setRepos(clean);
        setLoading(false);

        const targets = clean.filter(
          (r) =>
            GITHUB_PROJECTS_CONFIG.featuredRepos.includes(r.name) &&
            !GITHUB_PROJECTS_CONFIG.overrides[r.name]?.image
        );

        await Promise.allSettled(
          targets.map(async (repo) => {
            try {
              const branch = repo.default_branch || "main";
              const r = await fetch(
                `https://raw.githubusercontent.com/${GITHUB_PROJECTS_CONFIG.username}/${repo.name}/${branch}/README.md`
              );
              if (!r.ok) return;
              const md = await r.text();
              const imgUrl = extractReadmeImageUrl(
                md,
                GITHUB_PROJECTS_CONFIG.username,
                repo.name,
                branch
              );
              if (!cancelled && imgUrl) {
                setThumbnails((prev) => ({ ...prev, [repo.name]: imgUrl }));
              }
            } catch {
              // Silent fallback to procedural risograph canvas
            }
          })
        );
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load GitHub repositories.");
          setLoading(false);
        }
      }
    }

    loadRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  const scopedRepos = useMemo(() => {
    if (scope === "featured") {
      const set = new Set(GITHUB_PROJECTS_CONFIG.featuredRepos);
      const featured = repos.filter((r) => set.has(r.name));
      return featured.length > 0 ? featured : repos.slice(0, 12);
    }
    return repos;
  }, [repos, scope]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    scopedRepos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ["All", ...Array.from(set).sort()];
  }, [scopedRepos]);

  const visibleRepos = useMemo(() => {
    if (langFilter === "All") return scopedRepos;
    return scopedRepos.filter((r) => r.language === langFilter);
  }, [scopedRepos, langFilter]);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans overflow-x-clip">
      <section className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        {/* Matte Stone Outer Bezel (Matches Homepage Cards & Hero Framing) */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: KORA_EASE }}
          className="rounded-[34px] sm:rounded-[40px] bg-[#F4F3EE] border border-[#242424]/[0.07] matte-surface-stone p-2 sm:p-2.5 shadow-[0_20px_60px_rgba(36,36,36,0.06)]"
        >
          <div className="rounded-[26px] sm:rounded-[30px] bg-[#FCFCFA] border border-[#242424]/[0.05] matte-surface-light p-6 sm:p-10 lg:p-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8">
          <div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#242424] text-[#FCFCFA] text-[11px] font-medium tracking-[-0.01em] mb-4">
              Selected Works · {loading ? "—" : visibleRepos.length}
            </span>
            <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] font-semibold tracking-[-0.045em] leading-[0.98] text-[#242424]">
              Projects<span className="text-[#5DC39B]">.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="rounded-[20px] bg-[#F4F3EE] border border-[#242424]/[0.06] matte-surface-stone px-5 py-3">
              <div className="text-[22px] font-semibold tracking-[-0.03em] text-[#242424] tabular-nums leading-none">
                {loading ? "—" : repos.length}
              </div>
              <div className="mt-1 text-[11px] text-[#616161]">Repos</div>
            </div>
            <div className="rounded-[20px] bg-[#F4F3EE] border border-[#242424]/[0.06] matte-surface-stone px-5 py-3">
              <div className="text-[22px] font-semibold tracking-[-0.03em] text-[#242424] tabular-nums leading-none">
                {loading ? "—" : totalStars}
              </div>
              <div className="mt-1 text-[11px] text-[#616161]">Stars</div>
            </div>
            <a
              href={`https://github.com/${GITHUB_PROJECTS_CONFIG.username}`}
              target="_blank"
              rel="noreferrer"
              className="group h-[56px] pl-2 pr-2 rounded-full bg-[#242424] hover:bg-[#141414] border border-white/[0.08] matte-surface-dark text-[#FFFFFA] text-sm font-medium inline-flex items-center gap-3 transition-all active:scale-95"
            >
              <img
                src={`https://github.com/${GITHUB_PROJECTS_CONFIG.username}.png?size=80`}
                alt={GITHUB_PROJECTS_CONFIG.username}
                className="w-10 h-10 rounded-full object-cover border border-white/15 shrink-0"
              />
              <span>@{GITHUB_PROJECTS_CONFIG.username}</span>
              <span className="w-9 h-9 rounded-full bg-[#5DC39B] matte-surface-mint text-[#242424] flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </span>
            </a>
          </div>
        </div>

        {/* Minimal Filter Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-t border-b border-[#242424]/[0.08]">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.07] self-start">
            {(
              [
                { id: "featured", label: "Featured" },
                { id: "all", label: `All (${repos.length || "—"})` },
              ] as const
            ).map((opt) => {
              const active = scope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setScope(opt.id);
                    setLangFilter("All");
                    setExpandedId(null);
                  }}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    active ? "text-[#FCFCFA]" : "text-[#616161] hover:text-[#242424]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="indexScopePill"
                      transition={{ type: "spring", stiffness: 280, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#242424] z-0"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {languages.map((lang) => {
              const active = langFilter === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setLangFilter(lang);
                    setExpandedId(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#5DC39B] text-[#242424] matte-surface-mint"
                      : "bg-[#F4F3EE] text-[#616161] hover:text-[#242424] hover:bg-[#EAE8E0]"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Column Header Row */}
        <div className="hidden md:grid grid-cols-[56px_1fr_190px_110px_72px_36px] items-center gap-4 px-2 pt-5 pb-3 text-[11px] font-mono uppercase tracking-[0.12em] text-[#616161]/80 border-b border-[#242424]/10">
          <span>No.</span>
          <span>Project</span>
          <span>Category</span>
          <span>Stats</span>
          <span>Year</span>
          <span />
        </div>

        {/* Error State */}
        {error && (
          <div className="py-16 text-center border-b border-[#242424]/10">
            <p className="text-sm text-[#616161]">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 h-10 px-5 rounded-full bg-[#242424] text-[#FCFCFA] text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton Rows */}
        {loading && !error && (
          <div className="divide-y divide-[#242424]/10">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="py-8 flex items-center justify-between gap-6 animate-pulse"
              >
                <div className="flex items-center gap-6 flex-1">
                  <div className="h-3 w-6 rounded-full bg-[#242424]/[0.08]" />
                  <div className="h-8 sm:h-10 w-56 sm:w-80 rounded-lg bg-[#242424]/[0.08]" />
                </div>
                <div className="hidden md:block h-3.5 w-28 rounded-full bg-[#242424]/[0.06]" />
                <div className="h-3.5 w-12 rounded-full bg-[#242424]/[0.06]" />
              </div>
            ))}
          </div>
        )}

        {/* Editorial Index Table with Dimming & Right-Side Row Preview */}
        {!loading && !error && (
          <div
            className="divide-y divide-[#242424]/12 border-b border-[#242424]/12"
            onMouseLeave={handleListLeave}
          >
            {visibleRepos.map((repo, idx) => {
              const override = GITHUB_PROJECTS_CONFIG.overrides[repo.name];
              const displayTitle = override?.title || repo.name.replace(/[-_]+/g, " ");
              const displayDesc =
                override?.description ||
                repo.description ||
                "Open-source project built and maintained on GitHub.";
              const category = override?.category || repo.language || "Project";
              const liveUrl =
                override?.liveUrl ||
                (repo.homepage?.startsWith("http") ? repo.homepage : undefined);
              const candidateImg = override?.image || thumbnails[repo.name] || null;
              const showImg = Boolean(candidateImg && !failedImages[repo.name]);
              const palette = FALLBACK_PALETTES[idx % FALLBACK_PALETTES.length];
              const year = new Date(repo.updated_at).getFullYear();
              const isHovered = hoveredId === repo.id;
              const isDimmed = hoveredId !== null && !isHovered;
              const isExpanded = expandedId === repo.id;

              return (
                <div
                  key={repo.id}
                  onMouseEnter={() => handleRowEnter(repo.id)}
                  className="relative transition-opacity duration-200 will-change-[opacity]"
                  style={{ opacity: isDimmed ? 0.3 : 1 }}
                >
                  {/* Row-Anchored Right-Side Hover Preview Card (Instant GPU, Zero Scroll Jitter) */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 z-30 w-[290px] rounded-[22px] bg-[#F4F3EE] border border-[#242424]/10 matte-surface-stone p-1.5 shadow-[0_24px_56px_rgba(24,22,18,0.2)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
                      isHovered && !isExpanded
                        ? "opacity-100 scale-100 translate-x-0"
                        : "opacity-0 scale-95 translate-x-3"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#1E211F]">
                      {showImg && candidateImg ? (
                        <img
                          src={candidateImg}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover contrast-[0.94] saturate-[0.88]"
                        />
                      ) : (
                        <>
                          <RisographCanvas
                            baseColor={palette.base}
                            blobs={palette.blobs}
                            seed={repo.id % 1000}
                          />
                          <div className="absolute inset-0 bg-black/18 flex items-end p-3.5">
                            <span className="text-[16px] font-semibold tracking-[-0.025em] text-[#FFFFFA] truncate">
                              {displayTitle}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : repo.id)}
                    className="group w-full text-left py-6 sm:py-8 px-2 grid grid-cols-[42px_1fr_54px_28px] md:grid-cols-[56px_1fr_190px_110px_72px_36px] items-center gap-3 sm:gap-4 cursor-pointer"
                  >
                    <span className="text-xs font-mono text-[#616161] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-[clamp(1.5rem,3.3vw,3rem)] font-medium tracking-[-0.035em] leading-[1.08] text-[#242424] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 truncate">
                      {displayTitle}
                    </h2>

                    <span className="hidden md:block text-[13.5px] text-[#616161] truncate">
                      {category}
                    </span>

                    <span className="hidden md:flex items-center gap-3 text-[12.5px] text-[#616161] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3 h-3" />
                        {repo.forks_count}
                      </span>
                    </span>

                    <span className="text-[12.5px] font-mono text-[#616161] tabular-nums">
                      {year}
                    </span>

                    <span className="flex justify-end">
                      <ArrowUpRight
                        className={`w-5 h-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? "rotate-90 text-[#5DC39B]"
                            : "text-[#242424]/70 group-hover:text-[#5DC39B] group-hover:translate-x-1 group-hover:-translate-y-1"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Click-to-Expand Inline Details Drawer (Desktop + Mobile friendly) */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: KORA_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 pb-8 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          <div className="md:col-span-5 md:pl-[56px]">
                            <div className="rounded-[22px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-1.5">
                              <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#1E211F]">
                                {showImg && candidateImg ? (
                                  <img
                                    src={candidateImg}
                                    alt={displayTitle}
                                    onError={() =>
                                      setFailedImages((prev) => ({
                                        ...prev,
                                        [repo.name]: true,
                                      }))
                                    }
                                    className="w-full h-full object-cover contrast-[0.95] saturate-[0.9]"
                                  />
                                ) : (
                                  <RisographCanvas
                                    baseColor={palette.base}
                                    blobs={palette.blobs}
                                    seed={repo.id % 1000}
                                  />
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="md:col-span-7 space-y-4">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.1em] text-[#616161]">
                              <span>{category}</span>
                              {repo.language && (
                                <>
                                  <span>·</span>
                                  <span>{repo.language}</span>
                                </>
                              )}
                              <span>·</span>
                              <span>{year}</span>
                            </div>

                            <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#242424]/85 max-w-xl">
                              {displayDesc}
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              {liveUrl && (
                                <a
                                  href={liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="h-10 px-5 rounded-full bg-[#5DC39B] hover:bg-[#4eb48c] text-[#242424] text-xs sm:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <span>Visit Live</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <a
                                href={repo.html_url}
                                target="_blank"
                                rel="noreferrer"
                                className="h-10 px-5 rounded-full bg-[#242424] hover:bg-[#141414] text-[#FCFCFA] text-xs sm:text-[13px] font-medium inline-flex items-center gap-2 transition-colors"
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                                <span>View Source</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
