"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Copy, Lock, Plus, Trash2, ArrowUpRight } from "lucide-react";

type ReelStage = "Idea" | "Scripted" | "Rendered" | "Posted";

interface ReelItem {
  id: string;
  component: string;
  keyword: string;
  hook: string;
  stage: ReelStage;
}

const DEFAULT_REELS: ReelItem[] = [
  { id: "01", component: "Spring Tab Bar", keyword: "TAB", hook: "Stop using boring CSS tabs — add real spring physics.", stage: "Idea" },
  { id: "02", component: "Morphing Status Pill", keyword: "PILL", hook: "One click → full deployment wave animation.", stage: "Idea" },
  { id: "03", component: "Pricing Table + Ticker", keyword: "PRICE", hook: "Rolling digit pricing that feels like Stripe.", stage: "Idea" },
  { id: "04", component: "Command Menu (⌘K)", keyword: "CMD", hook: "Build a Raycast-level Cmd+K palette in React.", stage: "Idea" },
  { id: "05", component: "Morphing Card → Modal", keyword: "CARD", hook: "Shared-element FLIP transitions without page reloads.", stage: "Idea" },
  { id: "06", component: "Toast Stack", keyword: "TOAST", hook: "Swipe-to-dismiss notifications with hover pause.", stage: "Idea" },
  { id: "07", component: "Hold to Confirm", keyword: "HOLD", hook: "Stop accidental deletes with a haptic hold button.", stage: "Idea" },
  { id: "08", component: "Verification Input", keyword: "OTP", hook: "Clerk-grade 2FA OTP input with error shake.", stage: "Idea" },
  { id: "09", component: "Floating Dock", keyword: "DOCK", hook: "60 FPS macOS magnification dock in React.", stage: "Idea" },
  { id: "10", component: "Filter Bar", keyword: "FILTER", hook: "Linear-style faceted filter chips with smooth reflow.", stage: "Idea" },
];

const STAGES: ReelStage[] = ["Idea", "Scripted", "Rendered", "Posted"];
const FILTER_TABS: Array<"All" | ReelStage> = ["All", "Idea", "Scripted", "Rendered", "Posted"];
const STUDIO_PIN = "2026";

export default function StudioPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinErr, setPinErr] = useState(false);

  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS);
  const [stageFilter, setStageFilter] = useState<"All" | ReelStage>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newKeyword, setNewKeyword] = useState("");

  useEffect(() => {
    if (localStorage.getItem("sagar_studio_auth") === "1") setUnlocked(true);
    const saved = localStorage.getItem("sagar_studio_reels_v1");
    if (saved) {
      try {
        setReels(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const saveReels = (next: ReelItem[]) => {
    setReels(next);
    localStorage.setItem("sagar_studio_reels_v1", JSON.stringify(next));
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === STUDIO_PIN) {
      setUnlocked(true);
      localStorage.setItem("sagar_studio_auth", "1");
      setPinErr(false);
    } else {
      setPinErr(true);
    }
  };

  const cycleStage = (id: string) => {
    saveReels(
      reels.map((r) =>
        r.id === id
          ? { ...r, stage: STAGES[(STAGES.indexOf(r.stage) + 1) % STAGES.length] }
          : r
      )
    );
  };

  const copyCaption = (item: ReelItem) => {
    const caption = `${item.hook}\n\nComment "${item.keyword}" and I'll send you the React + Framer Motion code + live demo link.\n\nGet all 10 components → sagarsolves.pages.dev/ui-kit`;
    navigator.clipboard.writeText(caption);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const addReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: ReelItem = {
      id: String(Date.now()),
      component: newTitle.trim(),
      keyword: (newKeyword.trim() || "UI").toUpperCase(),
      hook: `How to build ${newTitle.trim()} in React + Framer Motion.`,
      stage: "Idea",
    };
    saveReels([item, ...reels]);
    setNewTitle("");
    setNewKeyword("");
  };

  const removeReel = (id: string) => {
    saveReels(reels.filter((r) => r.id !== id));
  };

  const visibleReels =
    stageFilter === "All" ? reels : reels.filter((r) => r.stage === stageFilter);

  return (
    <main className="min-h-screen bg-[#FCFCFA] text-[#242424] flex flex-col font-sans">
      {!unlocked ? (
        <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-16">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleUnlock}
            className="w-full max-w-[380px] rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.08] p-7 space-y-5 shadow-[0_12px_36px_rgba(36,36,36,0.06)]"
          >
            <div className="w-11 h-11 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.08] flex items-center justify-center">
              <Lock className="w-4 h-4 text-[#242424]" />
            </div>
            <div>
              <h1 className="text-2xl font-medium tracking-[-0.025em] text-[#242424]">
                Creator Studio
              </h1>
              <p className="text-sm font-normal text-[#616161] mt-1">
                Enter your PIN to manage Instagram Reels &amp; UI Kit pipeline.
              </p>
            </div>
            <input
              type="password"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setPinErr(false);
              }}
              placeholder="Enter studio passcode"
              className="w-full rounded-full bg-[#FCFCFA] border border-[#242424]/10 px-4 py-3 text-sm text-[#242424] placeholder:text-[#616161]/70 outline-none focus:border-[#242424]/30 transition-colors"
            />
            {pinErr && (
              <p className="text-xs font-medium text-red-600 px-1">
                Incorrect passcode.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-[#5DC39B] text-[#242424] font-semibold py-3 text-sm tracking-[-0.01em] hover:brightness-95 active:scale-[0.99] transition-all cursor-pointer"
            >
              Unlock Studio
            </button>
          </motion.form>
        </div>
      ) : (
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 pt-32 pb-20 space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-7 border-b border-[#242424]/10"
          >
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F3EE] text-[#616161] text-xs font-medium mb-3">
                Internal Pipeline
              </span>
              <h1 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#242424]">
                @sagarsolves Studio
              </h1>
              <p className="text-sm font-normal text-[#616161] mt-1.5">
                Manage your Instagram Reel pipeline, ManyChat keywords, and UI Kit links.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                href="/ui-kit"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#242424]/[0.08] bg-[#F4F3EE] px-4 py-2 text-xs font-medium text-[#242424] hover:bg-[#EAE8E0] transition-colors"
              >
                UI Kit <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#242424]/[0.08] bg-[#F4F3EE] px-4 py-2 text-xs font-medium text-[#242424] hover:bg-[#EAE8E0] transition-colors"
              >
                Bio Links <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Add New Reel Idea */}
          <form
            onSubmit={addReel}
            className="flex flex-col sm:flex-row gap-3 rounded-[28px] bg-[#F4F3EE] border border-[#242424]/[0.07] p-4 sm:p-5"
          >
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New Reel / Component idea..."
              className="flex-1 rounded-full bg-[#FCFCFA] border border-[#242424]/10 px-4 py-2.5 text-sm text-[#242424] placeholder:text-[#616161]/70 outline-none focus:border-[#242424]/30 transition-colors"
            />
            <input
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="DM Keyword (e.g. UI)"
              className="sm:w-48 rounded-full bg-[#FCFCFA] border border-[#242424]/10 px-4 py-2.5 text-sm text-[#242424] placeholder:text-[#616161]/70 outline-none focus:border-[#242424]/30 transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#5DC39B] text-[#FFFFFA] px-6 py-2.5 text-sm font-medium hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </form>

          {/* Stage Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#F4F3EE] border border-[#242424]/[0.06]">
              {FILTER_TABS.map((tab) => {
                const active = stageFilter === tab;
                const count =
                  tab === "All"
                    ? reels.length
                    : reels.filter((r) => r.stage === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStageFilter(tab)}
                    className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active ? "text-[#FFFFFA]" : "text-[#616161] hover:text-[#242424]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studio-stage-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#242424]"
                      />
                    )}
                    <span className="relative z-10">
                      {tab} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pipeline Cards */}
          <div className="grid grid-cols-1 gap-3.5">
            {visibleReels.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-[#F4F3EE] border border-[#242424]/[0.07] p-5 hover:border-[#242424]/15 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[15px] font-medium tracking-[-0.015em] text-[#242424]">
                      {item.component}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FCFCFA] border border-[#242424]/[0.08] text-[#616161]">
                      DM &quot;{item.keyword}&quot;
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-normal text-[#616161] mt-1 truncate">
                    {item.hook}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => cycleStage(item.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                      item.stage === "Posted"
                        ? "bg-[#5DC39B] border-[#5DC39B] text-[#FFFFFA]"
                        : item.stage === "Rendered"
                        ? "bg-[#242424] border-[#242424] text-[#FFFFFA]"
                        : item.stage === "Scripted"
                        ? "bg-[#FCFCFA] border-[#242424]/20 text-[#242424]"
                        : "bg-[#FCFCFA] border-[#242424]/[0.08] text-[#616161] hover:text-[#242424]"
                    }`}
                  >
                    {item.stage}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyCaption(item)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#242424]/[0.08] bg-[#FCFCFA] px-4 py-1.5 text-xs font-medium text-[#242424] hover:bg-[#EAE8E0] transition-colors cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#5DC39B]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#616161]" /> Caption
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeReel(item.id)}
                    aria-label="Delete"
                    className="rounded-full p-2 text-[#616161] hover:text-red-600 hover:bg-[#FCFCFA] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
