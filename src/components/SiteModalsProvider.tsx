"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Plus,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";

const KORA_EASE = [0.22, 1, 0.36, 1] as const;
const KORA_SPRING = { type: "spring", stiffness: 420, damping: 30, mass: 0.85 } as const;
const CONTACT_EMAIL = "saisagarsylada@gmail.com";

type ActiveModal =
  | { type: "waitlist"; toolkitName: string }
  | { type: "inquiry"; presetScope?: string }
  | null;

interface SiteModalsContextValue {
  openWaitlist: (toolkitName?: string) => void;
  openInquiry: (presetScope?: string) => void;
  closeModal: () => void;
}

const SiteModalsContext = createContext<SiteModalsContextValue>({
  openWaitlist: () => {},
  openInquiry: () => {},
  closeModal: () => {},
});

export function useSiteModals() {
  return useContext(SiteModalsContext);
}

const DEFAULT_SCOPES = [
  "Full SaaS Frontend",
  "Next.js Landing Page",
  "Custom UI Toolkit",
  "60 FPS Motion Polish",
];

const TIMELINE_OPTIONS = [
  { id: "asap", label: "ASAP · 2 wks" },
  { id: "month", label: "This Month" },
  { id: "flex", label: "Flexible" },
] as const;

const BUDGET_OPTIONS = ["$1k–3k", "$3k–6k", "$6k+", "Custom"] as const;

const DETAIL_STARTERS = [
  {
    label: "+ Animated Launch Site",
    text: "We need a high-converting Next.js marketing site with custom scroll choreography and interactive product demos. ",
  },
  {
    label: "+ SaaS UI & Flows",
    text: "Looking to upgrade our web app UI with responsive micro-interactions, command palettes, and consistent tokens. ",
  },
  {
    label: "+ Figma to Motion Code",
    text: "Have existing Figma screens ready — looking for clean React + Tailwind + Framer Motion implementation. ",
  },
];

const KIT_SUGGESTIONS = [
  "Core Motion Kit v1.0",
  "All Future Toolkits",
  "Billing & Pricing Pack",
  "AI Chat Interfaces",
] as const;

function fireMintConfetti() {
  try {
    confetti({
      particleCount: 42,
      spread: 62,
      origin: { y: 0.65 },
      colors: ["#5DC39B", "#242424", "#F5F5E9", "#8BE0BE"],
      disableForReducedMotion: true,
    });
  } catch {}
}

export function SiteModalsProvider({ children }: { children: React.ReactNode }) {
  const [modal, setModal] = useState<ActiveModal>(null);

  // Waitlist state
  const [wlName, setWlName] = useState("");
  const [wlEmail, setWlEmail] = useState("");
  const [wlInterest, setWlInterest] = useState<string>("Core Motion Kit v1.0");
  const [wlCustomRequest, setWlCustomRequest] = useState("");
  const [wlSubmitted, setWlSubmitted] = useState(false);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Full SaaS Frontend"]);
  const [customScopeInput, setCustomScopeInput] = useState("");
  const [showCustomScope, setShowCustomScope] = useState(false);
  const [inqTimeline, setInqTimeline] = useState<string>("This Month");
  const [inqBudget, setInqBudget] = useState<string>("$3k–6k");
  const [customBudget, setCustomBudget] = useState("");
  const [inqNotes, setInqNotes] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [inqSubmitted, setInqSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const openWaitlist = (toolkitName = "Core Motion Kit (v1.0)") => {
    setWlSubmitted(false);
    setWlInterest(toolkitName);
    setModal({ type: "waitlist", toolkitName });
  };

  const openInquiry = (presetScope?: string) => {
    setInqSubmitted(false);
    setCopiedSummary(false);
    if (presetScope) {
      setSelectedScopes((prev) =>
        prev.includes(presetScope) ? prev : [presetScope, ...prev.slice(0, 2)]
      );
    }
    setModal({ type: "inquiry", presetScope });
  };

  const closeModal = () => setModal(null);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal]);

  const isInqEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inqEmail.trim());
  const isWlEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(wlEmail.trim());
  const firstName = inqName.trim().split(" ")[0];

  const effectiveBudget =
    inqBudget === "Custom"
      ? customBudget.trim() || "Custom (to discuss)"
      : inqBudget;

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const addCustomScope = () => {
    const clean = customScopeInput.trim();
    if (!clean) return;
    if (!selectedScopes.includes(clean)) {
      setSelectedScopes((prev) => [...prev, clean]);
    }
    setCustomScopeInput("");
    setShowCustomScope(false);
  };

  const buildInquiryText = () =>
    [
      `Project Brief for @sagarsolves`,
      `Name: ${inqName.trim() || "Not provided"}`,
      `Email: ${inqEmail.trim()}`,
      `Focus: ${selectedScopes.join(", ")}`,
      `Timeline: ${inqTimeline}`,
      `Budget: ${effectiveBudget}`,
      `Details: ${inqNotes.trim() || "No extra notes"}`,
    ].join("\n");

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wlEmail.trim() || !modal || modal.type !== "waitlist") return;
    try {
      const existing = JSON.parse(localStorage.getItem("sagarsolves_waitlist") || "[]");
      existing.push({
        name: wlName.trim(),
        email: wlEmail.trim(),
        interest: wlInterest,
        customRequest: wlCustomRequest.trim(),
        ts: new Date().toISOString(),
      });
      localStorage.setItem("sagarsolves_waitlist", JSON.stringify(existing));
    } catch {}
    setWlSubmitted(true);
    fireMintConfetti();
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inqEmail.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem("sagarsolves_inquiries") || "[]");
      existing.push({
        name: inqName.trim(),
        email: inqEmail.trim(),
        scopes: selectedScopes,
        timeline: inqTimeline,
        budget: effectiveBudget,
        notes: inqNotes.trim(),
        ts: new Date().toISOString(),
      });
      localStorage.setItem("sagarsolves_inquiries", JSON.stringify(existing));
    } catch {}
    setInqSubmitted(true);
    fireMintConfetti();
  };

  const inquiryMailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Custom Sprint] ${selectedScopes[0] || "Project"} — ${inqName.trim() || "New Inquiry"}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const waitlistMailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Early Access Request: ${wlInterest}`
  )}&body=${encodeURIComponent(
    `Hi Sagar,\n\nPlease notify me as soon as ${wlInterest} checkout opens.\n\nName: ${wlName.trim() || "-"}\nEmail: ${wlEmail.trim()}\nRequested Component / Kit: ${wlCustomRequest.trim() || "Standard release"}`
  )}`;

  const allScopeChoices = Array.from(new Set([...DEFAULT_SCOPES, ...selectedScopes]));

  return (
    <SiteModalsContext.Provider value={{ openWaitlist, openInquiry, closeModal }}>
      {children}

      <AnimatePresence>
        {modal && (
          <motion.div
            key="site-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
            className="fixed inset-0 z-[90] bg-[#141414]/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          >
            {modal.type === "inquiry" ? (
              /* =========================================================== */
              /* INTERACTIVE KORA PROJECT STUDIO MODAL (Split Live Brief)    */
              /* =========================================================== */
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Start a project with Sagar"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.34, ease: KORA_EASE }}
                className="relative w-full max-w-[920px] my-auto rounded-[34px] sm:rounded-[40px] bg-[#F5F5E9] border border-white/60 matte-surface-stone p-[10px] shadow-[0_32px_90px_rgba(0,0,0,0.34)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[10px] items-stretch">
                  {/* LEFT STAGE (#FFFFFA Interactive Builder) */}
                  <div className="lg:col-span-7 flex flex-col gap-[10px]">
                    <div className="relative flex-1 rounded-[26px] sm:rounded-[30px] bg-[#FFFFFA] border border-[#242424]/[0.06] matte-surface-light p-5 sm:p-8 text-[#242424]">
                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close modal"
                        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5E9] hover:bg-[#EAE8DC] text-[#242424] flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <AnimatePresence mode="wait">
                        {inqSubmitted ? (
                          <motion.div
                            key="inquiry-done"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.28, ease: KORA_EASE }}
                            className="space-y-5 py-2"
                          >
                            <motion.div
                              initial={{ scale: 0.6 }}
                              animate={{ scale: 1 }}
                              transition={KORA_SPRING}
                              className="w-12 h-12 rounded-2xl bg-[#5DC39B] matte-surface-mint text-[#242424] flex items-center justify-center"
                            >
                              <Check className="w-6 h-6 stroke-[2.5]" />
                            </motion.div>

                            <div>
                              <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.03em]">
                                Brief locked in{firstName ? `, ${firstName}` : ""}
                              </h3>
                              <p className="text-sm text-[#616161] mt-1.5 leading-relaxed">
                                Your structured spec is ready. Send it in 1 click via your mail app to{" "}
                                <span className="font-medium text-[#242424]">{CONTACT_EMAIL}</span> or copy the summary below.
                              </p>
                            </div>

                            <pre className="rounded-2xl bg-[#F5F5E9] border border-[#242424]/[0.07] p-4 text-xs text-[#242424] whitespace-pre-wrap font-mono leading-relaxed">
                              {buildInquiryText()}
                            </pre>

                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              <a
                                href={inquiryMailtoHref}
                                className="inline-flex items-center gap-2 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] px-6 py-3 text-sm font-semibold transition-all active:scale-95"
                              >
                                <Mail className="w-4 h-4" />
                                Send via Email App
                              </a>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(buildInquiryText());
                                  setCopiedSummary(true);
                                  setTimeout(() => setCopiedSummary(false), 1800);
                                }}
                                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5E9] hover:bg-[#EAE8DC] text-[#242424] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                              >
                                {copiedSummary ? (
                                  <Check className="w-4 h-4 text-[#1E7B5A]" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                                {copiedSummary ? "Copied" : "Copy Brief"}
                              </button>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.form
                            key="inquiry-form"
                            id="kora-inquiry-form"
                            onSubmit={handleInquirySubmit}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-5"
                          >
                            {/* Top Meta + Dynamic Greeting */}
                            <div className="pr-10">
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5E9] text-[#242424] text-xs font-medium mb-2.5">
                                <span className="w-2 h-2 rounded-full bg-[#5DC39B] animate-pulse" />
                                Custom Engineering Sprint
                              </div>
                              <h3 className="text-2xl sm:text-[28px] font-normal tracking-[-0.03em] leading-tight">
                                Start a project
                                <AnimatePresence mode="wait">
                                  {firstName ? (
                                    <motion.span
                                      key={firstName}
                                      initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                      exit={{ opacity: 0, y: -6 }}
                                      transition={{ duration: 0.2 }}
                                      className="text-[#1E7B5A]"
                                    >
                                      , {firstName}
                                    </motion.span>
                                  ) : (
                                    <span key="sagar"> with Sagar</span>
                                  )}
                                </AnimatePresence>
                              </h3>
                            </div>

                            {/* Interactive Identity Inputs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <motion.div
                                animate={{
                                  borderColor:
                                    focusedField === "name"
                                      ? "rgba(93, 195, 155, 0.9)"
                                      : "rgba(36, 36, 36, 0.1)",
                                  y: focusedField === "name" ? -1 : 0,
                                }}
                                transition={{ duration: 0.18 }}
                                className="rounded-2xl bg-[#F5F5E9] border px-3.5 py-2.5"
                              >
                                <div className="flex items-center justify-between mb-0.5">
                                  <label
                                    htmlFor="inq-name"
                                    className="text-[11px] font-medium text-[#616161]"
                                  >
                                    Your Name *
                                  </label>
                                  {inqName.trim().length >= 2 && (
                                    <motion.span
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={KORA_SPRING}
                                      className="w-4 h-4 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center"
                                    >
                                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                                    </motion.span>
                                  )}
                                </div>
                                <input
                                  id="inq-name"
                                  type="text"
                                  required
                                  value={inqName}
                                  onFocus={() => setFocusedField("name")}
                                  onBlur={() => setFocusedField(null)}
                                  onChange={(e) => setInqName(e.target.value)}
                                  placeholder="e.g. Alex Rivera"
                                  className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none"
                                />
                              </motion.div>

                              <motion.div
                                animate={{
                                  borderColor:
                                    focusedField === "email"
                                      ? "rgba(93, 195, 155, 0.9)"
                                      : "rgba(36, 36, 36, 0.1)",
                                  y: focusedField === "email" ? -1 : 0,
                                }}
                                transition={{ duration: 0.18 }}
                                className="rounded-2xl bg-[#F5F5E9] border px-3.5 py-2.5"
                              >
                                <div className="flex items-center justify-between mb-0.5">
                                  <label
                                    htmlFor="inq-email"
                                    className="text-[11px] font-medium text-[#616161]"
                                  >
                                    Work Email *
                                  </label>
                                  {isInqEmailValid && (
                                    <motion.span
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={KORA_SPRING}
                                      className="w-4 h-4 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center"
                                    >
                                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                                    </motion.span>
                                  )}
                                </div>
                                <input
                                  id="inq-email"
                                  type="email"
                                  required
                                  value={inqEmail}
                                  onFocus={() => setFocusedField("email")}
                                  onBlur={() => setFocusedField(null)}
                                  onChange={(e) => setInqEmail(e.target.value)}
                                  placeholder="you@startup.com"
                                  className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none"
                                />
                              </motion.div>
                            </div>

                            {/* Multi-select Scope Chips + Dynamic "+ Custom Scope" */}
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium text-[#616161]">
                                  What are we building? (select 1 or more)
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {allScopeChoices.map((opt) => {
                                  const active = selectedScopes.includes(opt);
                                  return (
                                    <motion.button
                                      key={opt}
                                      type="button"
                                      layout
                                      whileTap={{ scale: 0.94 }}
                                      onClick={() => toggleScope(opt)}
                                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                        active
                                          ? "bg-[#242424] text-[#FCFCFA]"
                                          : "bg-[#F5F5E9] text-[#616161] hover:text-[#242424]"
                                      }`}
                                    >
                                      {active && (
                                        <Check className="w-3 h-3 text-[#5DC39B] stroke-[3]" />
                                      )}
                                      {opt}
                                    </motion.button>
                                  );
                                })}

                                {!showCustomScope ? (
                                  <button
                                    type="button"
                                    onClick={() => setShowCustomScope(true)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-dashed border-[#242424]/25 text-xs font-medium text-[#242424] hover:bg-[#F5F5E9] transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    Add custom
                                  </button>
                                ) : (
                                  <div className="inline-flex items-center gap-1 rounded-full bg-[#F5F5E9] border border-[#5DC39B] pl-3 pr-1 py-0.5">
                                    <input
                                      type="text"
                                      autoFocus
                                      value={customScopeInput}
                                      onChange={(e) => setCustomScopeInput(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          addCustomScope();
                                        }
                                      }}
                                      placeholder="e.g. WebGL Hero"
                                      className="w-28 bg-transparent text-xs text-[#242424] outline-none"
                                    />
                                    <button
                                      type="button"
                                      onClick={addCustomScope}
                                      className="px-2 py-0.5 rounded-full bg-[#5DC39B] text-[#242424] text-[11px] font-semibold cursor-pointer"
                                    >
                                      Add
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Segmented Spring Timeline + Budget */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <div className="text-xs font-medium text-[#616161] mb-2">
                                  Target Timeline
                                </div>
                                <div className="inline-flex w-full p-1 rounded-full bg-[#F5F5E9] border border-[#242424]/[0.05]">
                                  {TIMELINE_OPTIONS.map((t) => {
                                    const active = inqTimeline === t.label;
                                    return (
                                      <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setInqTimeline(t.label)}
                                        className={`relative flex-1 py-1.5 px-2 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                          active ? "text-[#FCFCFA]" : "text-[#616161] hover:text-[#242424]"
                                        }`}
                                      >
                                        {active && (
                                          <motion.span
                                            layoutId="inq-timeline-pill"
                                            transition={KORA_SPRING}
                                            className="absolute inset-0 rounded-full bg-[#242424]"
                                          />
                                        )}
                                        <span className="relative z-10">{t.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div>
                                <div className="text-xs font-medium text-[#616161] mb-2">
                                  Estimated Budget
                                </div>
                                <div className="inline-flex w-full p-1 rounded-full bg-[#F5F5E9] border border-[#242424]/[0.05]">
                                  {BUDGET_OPTIONS.map((b) => {
                                    const active = inqBudget === b;
                                    return (
                                      <button
                                        key={b}
                                        type="button"
                                        onClick={() => setInqBudget(b)}
                                        className={`relative flex-1 py-1.5 px-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                          active ? "text-[#242424] font-semibold" : "text-[#616161] hover:text-[#242424]"
                                        }`}
                                      >
                                        {active && (
                                          <motion.span
                                            layoutId="inq-budget-pill"
                                            transition={KORA_SPRING}
                                            className="absolute inset-0 rounded-full bg-[#5DC39B] matte-surface-mint"
                                          />
                                        )}
                                        <span className="relative z-10">{b}</span>
                                      </button>
                                    );
                                  })}
                                </div>

                                <AnimatePresence>
                                  {inqBudget === "Custom" && (
                                    <motion.input
                                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                      animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                      type="text"
                                      value={customBudget}
                                      onChange={(e) => setCustomBudget(e.target.value)}
                                      placeholder="Enter custom range (e.g. $8k)"
                                      className="w-full rounded-xl bg-[#F5F5E9] border border-[#5DC39B] px-3 py-1.5 text-xs text-[#242424] outline-none"
                                    />
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>

                            {/* Interactive Project Notes + One-Click Prompt Starters */}
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span className="text-xs font-medium text-[#616161] inline-flex items-center gap-1">
                                  <Wand2 className="w-3 h-3 text-[#1E7B5A]" />
                                  Tell your story (or tap a starter)
                                </span>
                                <span className="text-[11px] font-mono text-[#616161]">
                                  {inqNotes.length} chars
                                </span>
                              </div>

                              <div className="flex flex-wrap gap-1.5 mb-2">
                                {DETAIL_STARTERS.map((st) => (
                                  <button
                                    key={st.label}
                                    type="button"
                                    onClick={() =>
                                      setInqNotes((prev) =>
                                        prev.includes(st.text.trim()) ? prev : prev + st.text
                                      )
                                    }
                                    className="px-2.5 py-1 rounded-full bg-[#F5F5E9] hover:bg-[#EAE8DC] text-[11px] font-medium text-[#242424] transition-colors cursor-pointer active:scale-95"
                                  >
                                    {st.label}
                                  </button>
                                ))}
                              </div>

                              <motion.div
                                animate={{
                                  borderColor:
                                    focusedField === "notes"
                                      ? "rgba(93, 195, 155, 0.9)"
                                      : "rgba(36, 36, 36, 0.1)",
                                }}
                                className="rounded-2xl bg-[#F5F5E9] border p-3"
                              >
                                <textarea
                                  rows={3}
                                  value={inqNotes}
                                  onFocus={() => setFocusedField("notes")}
                                  onBlur={() => setFocusedField(null)}
                                  onChange={(e) => setInqNotes(e.target.value)}
                                  placeholder="Drop your product link, goal, or what makes your project unique..."
                                  className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none resize-none leading-relaxed"
                                />
                              </motion.div>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Separate Full-Width Kora Mint CTA outside the #FFFFFA stage */}
                    {!inqSubmitted && (
                      <motion.button
                        whileTap={{ scale: 0.985 }}
                        type="submit"
                        form="kora-inquiry-form"
                        className="group h-[56px] w-full rounded-[30px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>Review &amp; Send Project Brief</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.button>
                    )}
                  </div>

                  {/* RIGHT STAGE (Matte Pixel-Textured Architectural Visual Frame + Frosted Kora Badge) */}
                  <div className="lg:col-span-5 relative min-h-[260px] rounded-[26px] sm:rounded-[30px] overflow-hidden bg-[#181A19] border border-white/[0.08] matte-surface-dark flex flex-col justify-end">
                    <motion.img
                      src="/images/inquiry-visual.jpg"
                      alt="Architectural frosted glass and matte hardware"
                      animate={{ scale: [1, 1.035, 1] }}
                      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
                    />
                    {/* Fine Pixel-Matrix + Matte Vignette Patina */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.22]"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255, 255, 250, 0.36) 0.75px, transparent 0.75px)",
                        backgroundSize: "5px 5px",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121413]/90 via-transparent to-black/15"
                    />

                    {/* Subtle Frosted Kora Founder Badge */}
                    <div className="relative z-10 p-4 sm:p-5">
                      <div className="rounded-[20px] bg-[#1D201E]/70 backdrop-blur-md border border-white/15 p-4 text-[#FCFCFA] space-y-3 shadow-[0_14px_36px_rgba(0,0,0,0.35)]">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            {[0, 1, 2, 3, 4].map((dot) => (
                              <span
                                key={dot}
                                className="w-1.5 h-1.5 rounded-full bg-[#5DC39B]"
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#5DC39B]">
                            Direct Sprint
                          </span>
                        </div>

                        <p className="text-[13px] text-[#FCFCFA]/90 leading-[1.45] font-normal">
                          &ldquo;Bespoke SaaS UI, 60 FPS motion systems, and clean TypeScript shipped directly with Sagar.&rdquo;
                        </p>

                        <div className="flex items-center gap-2.5 pt-0.5">
                          <img
                            src="/images/sagar_brand_avatar.jpg"
                            alt="Sagar Sailada"
                            className="w-8 h-8 rounded-full object-cover border border-white/20"
                          />
                          <div>
                            <div className="text-[12px] font-medium text-[#FCFCFA] leading-tight">
                              Sagar Sailada
                            </div>
                            <div className="text-[10.5px] text-white/60">
                              Replies within 24h · @sagarsolves
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* =========================================================== */
              /* INTERACTIVE KORA WAITLIST / TOOLKIT ACCESS MODAL            */
              /* =========================================================== */
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Get notified for ${modal.toolkitName}`}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.32, ease: KORA_EASE }}
                className="relative w-full max-w-[540px] my-auto rounded-[36px] bg-[#F5F5E9] border border-white/60 matte-surface-stone p-[10px] shadow-[0_32px_90px_rgba(0,0,0,0.34)]"
              >
                <div className="flex flex-col gap-[10px]">
                  <div className="relative rounded-[28px] bg-[#FFFFFA] border border-[#242424]/[0.06] matte-surface-light p-6 sm:p-8 text-[#242424]">
                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label="Close modal"
                      className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5E9] hover:bg-[#EAE8DC] text-[#242424] flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {wlSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 py-2"
                      >
                        <motion.div
                          initial={{ scale: 0.6 }}
                          animate={{ scale: 1 }}
                          transition={KORA_SPRING}
                          className="w-12 h-12 rounded-2xl bg-[#5DC39B] matte-surface-mint text-[#242424] flex items-center justify-center"
                        >
                          <Check className="w-6 h-6 stroke-[2.5]" />
                        </motion.div>
                        <h3 className="text-2xl font-normal tracking-[-0.025em]">
                          You&apos;re on the early-access list
                        </h3>
                        <p className="text-sm text-[#616161] leading-relaxed">
                          Dodo Payments checkout for <strong>{wlInterest}</strong> is in final verification. Confirm via email below so we send your instant launch link first.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <a
                            href={waitlistMailtoHref}
                            className="inline-flex items-center gap-2 rounded-full bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] px-5 py-3 text-sm font-semibold transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                            Confirm via Email
                          </a>
                          <button
                            type="button"
                            onClick={closeModal}
                            className="rounded-full bg-[#F5F5E9] hover:bg-[#EAE8DC] text-[#242424] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                          >
                            Done
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <form id="kora-waitlist-form" onSubmit={handleWaitlistSubmit} className="space-y-4 pr-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5E9] text-[#242424] text-xs font-medium">
                          <Sparkles className="w-3.5 h-3.5 text-[#1E7B5A]" />
                          Early Access · Checkout Opening Soon
                        </div>

                        <div className="pr-8">
                          <h3 className="text-2xl font-normal tracking-[-0.025em]">
                            Notify me when live
                          </h3>
                          <p className="text-sm text-[#616161] mt-1 leading-relaxed">
                            Pick which toolkit you want first — or request a custom component to be included.
                          </p>
                        </div>

                        {/* Interactive Kit Interest Selector */}
                        <div className="flex flex-wrap gap-1.5">
                          {KIT_SUGGESTIONS.map((kit) => {
                            const active = wlInterest === kit;
                            return (
                              <motion.button
                                key={kit}
                                type="button"
                                whileTap={{ scale: 0.94 }}
                                onClick={() => setWlInterest(kit)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#242424] text-[#FCFCFA]"
                                    : "bg-[#F5F5E9] text-[#616161] hover:text-[#242424]"
                                }`}
                              >
                                {kit}
                              </motion.button>
                            );
                          })}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-2xl bg-[#F5F5E9] border border-[#242424]/10 px-3.5 py-2.5">
                            <label className="block text-[11px] font-medium text-[#616161] mb-0.5">
                              Your Name
                            </label>
                            <input
                              type="text"
                              value={wlName}
                              onChange={(e) => setWlName(e.target.value)}
                              placeholder="Alex"
                              className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none"
                            />
                          </div>
                          <div className="rounded-2xl bg-[#F5F5E9] border border-[#242424]/10 px-3.5 py-2.5">
                            <div className="flex items-center justify-between mb-0.5">
                              <label className="text-[11px] font-medium text-[#616161]">
                                Email *
                              </label>
                              {isWlEmailValid && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={KORA_SPRING}
                                  className="w-4 h-4 rounded-full bg-[#5DC39B] text-[#242424] flex items-center justify-center"
                                >
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </motion.span>
                              )}
                            </div>
                            <input
                              type="email"
                              required
                              value={wlEmail}
                              onChange={(e) => setWlEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none"
                            />
                          </div>
                        </div>

                        {/* Custom Component Suggestion Input */}
                        <div className="rounded-2xl bg-[#F5F5E9] border border-[#242424]/10 px-3.5 py-2.5">
                          <label className="block text-[11px] font-medium text-[#616161] mb-0.5">
                            Request a component / toolkit (optional)
                          </label>
                          <input
                            type="text"
                            value={wlCustomRequest}
                            onChange={(e) => setWlCustomRequest(e.target.value)}
                            placeholder="e.g. Multi-step onboarding wizard, Bento pricing grid..."
                            className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#616161]/55 outline-none"
                          />
                        </div>
                      </form>
                    )}
                  </div>

                  {!wlSubmitted && (
                    <motion.button
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      form="kora-waitlist-form"
                      className="group h-[54px] w-full rounded-[30px] bg-[#5DC39B] hover:bg-[#52b58e] matte-surface-mint text-[#242424] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Join Launch List</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </SiteModalsContext.Provider>
  );
}
