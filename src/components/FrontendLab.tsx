"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  Monitor,
  RefreshCw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Zap,
} from "lucide-react";

/* --- Lab 01: Spring Physics & Shared Layout --- */
const SPRING_PRESETS = {
  snappy: { label: "Snappy", stiffness: 460, damping: 32, mass: 0.9 },
  editorial: { label: "Editorial", stiffness: 230, damping: 28, mass: 1.0 },
  playful: { label: "Bouncy", stiffness: 360, damping: 16, mass: 0.95 },
} as const;

type SpringKey = keyof typeof SPRING_PRESETS;

const MOTION_TABS = [
  { id: "overview", label: "Overview", note: "Zero layout-shift shared indicator" },
  { id: "tokens", label: "Tokens", note: "Consistent spacing & type rhythm" },
  { id: "a11y", label: "Focus", note: "Keyboard-navigable controls" },
  { id: "perf", label: "60 fps", note: "GPU-composited transform-only motion" },
];

function SpringPhysicsLab() {
  const [preset, setPreset] = useState<SpringKey>("snappy");
  const [activeTab, setActiveTab] = useState(MOTION_TABS[0].id);

  const spring = SPRING_PRESETS[preset];
  const current = MOTION_TABS.find((t) => t.id === activeTab) ?? MOTION_TABS[0];

  return (
    <div className="flex flex-col justify-between rounded-[24px] border border-stone-line bg-white p-6 shadow-[0_16px_40px_-28px_rgba(19,24,23,0.18)] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cobalt">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            01 · Motion &amp; Physics
          </span>
          <div className="inline-flex rounded-full border border-stone-line bg-alabaster p-0.5 text-[11px]">
            {(Object.keys(SPRING_PRESETS) as SpringKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`rounded-full px-2.5 py-0.5 font-medium transition-colors ${
                  preset === key
                    ? "bg-ink text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {SPRING_PRESETS[key].label}
              </button>
            ))}
          </div>
        </div>

        <h3 className="font-display mt-3 text-[1.85rem] leading-tight text-ink">
          Interruptible spring transitions
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
          Click rapidly across tabs and switch curves — shared{" "}
          <code className="rounded bg-alabaster px-1.5 py-0.5 font-mono text-[11.5px] text-ink">
            layoutId
          </code>{" "}
          springs redirect mid-flight without visual snaps.
        </p>

        {/* Interactive shared-layout dock */}
        <div className="mt-5 rounded-2xl border border-stone-line bg-alabaster p-4">
          <div
            className="grid grid-cols-4 gap-1 rounded-xl border border-stone-line bg-white p-1"
            role="tablist"
            aria-label="Spring motion playground tabs"
          >
            {MOTION_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                    selected ? "text-white" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lab-spring-pill"
                      transition={{
                        type: "spring",
                        stiffness: spring.stiffness,
                        damping: spring.damping,
                        mass: spring.mass,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-cobalt shadow-[0_4px_12px_-3px_rgba(19,68,178,0.45)]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 min-h-[54px] overflow-hidden rounded-xl border border-stone-line bg-white px-3.5 py-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${preset}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  type: "spring",
                  stiffness: spring.stiffness,
                  damping: spring.damping,
                }}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-[12.5px] font-medium text-ink">
                  {current.note}
                </span>
                <span className="shrink-0 font-mono text-[10.5px] text-cobalt">
                  k={spring.stiffness} · d={spring.damping}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Lab 02: Fluid Responsive Container Inspector --- */
const VIEWPORTS = {
  desktop: { label: "Desktop", widthClass: "w-full", cols: "grid-cols-3", px: "1024px+" },
  tablet: { label: "Tablet", widthClass: "w-[74%]", cols: "grid-cols-2", px: "768px" },
  mobile: { label: "Mobile", widthClass: "w-[50%]", cols: "grid-cols-1", px: "375px" },
} as const;

type ViewportKey = keyof typeof VIEWPORTS;

function ResponsiveContainerLab() {
  const [viewport, setViewport] = useState<ViewportKey>("desktop");
  const cfg = VIEWPORTS[viewport];

  const stats = [
    { label: "Cash Flow", value: "+₹42.8k" },
    { label: "Saved", value: "38.4%" },
    { label: "Bills", value: "4 synced" },
  ];

  return (
    <div className="flex flex-col justify-between rounded-[24px] border border-stone-line bg-white p-6 shadow-[0_16px_40px_-28px_rgba(19,24,23,0.18)] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cobalt">
            <Monitor className="h-3.5 w-3.5" />
            02 · Adaptive Layout
          </span>
          <div className="inline-flex rounded-full border border-stone-line bg-alabaster p-0.5 text-[11px]">
            {(
              [
                { id: "desktop", Icon: Monitor },
                { id: "tablet", Icon: Tablet },
                { id: "mobile", Icon: Smartphone },
              ] as const
            ).map(({ id, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium capitalize transition-colors ${
                  viewport === id
                    ? "bg-ink text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Icon className="h-3 w-3" />
                <span className="hidden sm:inline">{id}</span>
              </button>
            ))}
          </div>
        </div>

        <h3 className="font-display mt-3 text-[1.85rem] leading-tight text-ink">
          Responsive reflow without friction
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
          Switch breakpoints to preview how cards, hierarchy, and grid columns
          adapt cleanly from desktop dashboards down to 375px phones.
        </p>

        {/* Live morphing viewport preview */}
        <div className="mt-5 flex flex-col items-center rounded-2xl border border-stone-line bg-alabaster p-4">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className={`${cfg.widthClass} min-w-[170px] rounded-xl border border-stone-line bg-white p-3 shadow-sm`}
          >
            <div className="flex items-center justify-between border-b border-stone-line pb-2 font-mono text-[10px] text-ink-muted">
              <span>Finora Widget</span>
              <span className="text-cobalt">{cfg.px}</span>
            </div>

            <motion.div
              layout
              className={`mt-2.5 grid gap-2 ${cfg.cols}`}
            >
              {stats.map((s) => (
                <motion.div
                  layout
                  key={s.label}
                  className="rounded-lg border border-stone-line bg-alabaster/80 px-2.5 py-2"
                >
                  <div className="text-[10px] text-ink-muted">{s.label}</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-ink">
                    {s.value}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* --- Lab 03: Accessible Tokens & WCAG Contrast --- */
const SURFACES = [
  {
    id: "paper",
    name: "Gallery Paper",
    bg: "#FFFFFF",
    fg: "#131817",
    accent: "#1344B2",
    ratio: "17.8 : 1",
    grade: "WCAG AAA",
    token: "--color-paper / --color-ink",
  },
  {
    id: "alabaster",
    name: "Warm Alabaster",
    bg: "#FAFBF8",
    fg: "#131817",
    accent: "#1344B2",
    ratio: "17.1 : 1",
    grade: "WCAG AAA",
    token: "--color-alabaster / --color-ink",
  },
  {
    id: "cobalt",
    name: "Primary Cobalt",
    bg: "#1344B2",
    fg: "#FFFFFF",
    accent: "#DBEAFE",
    ratio: "8.7 : 1",
    grade: "WCAG AAA",
    token: "--color-cobalt / #FFFFFF",
  },
  {
    id: "meadow",
    name: "Deep Ink",
    bg: "#131817",
    fg: "#FAFBF8",
    accent: "#93C5FD",
    ratio: "17.1 : 1",
    grade: "WCAG AAA",
    token: "--color-ink / --color-alabaster",
  },
] as const;

function AccessibilityTokensLab() {
  const [surfaceId, setSurfaceId] = useState<(typeof SURFACES)[number]["id"]>("paper");
  const surface = SURFACES.find((s) => s.id === surfaceId) ?? SURFACES[0];

  return (
    <div className="flex flex-col justify-between rounded-[24px] border border-stone-line bg-white p-6 shadow-[0_16px_40px_-28px_rgba(19,24,23,0.18)] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cobalt">
            <Eye className="h-3.5 w-3.5" />
            03 · Accessibility &amp; Tokens
          </span>
          <span className="rounded-full bg-[#edf9f0] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#15803d]">
            {surface.grade} · {surface.ratio}
          </span>
        </div>

        <h3 className="font-display mt-3 text-[1.85rem] leading-tight text-ink">
          Contrast-verified design tokens
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
          Every surface pair in this portfolio meets AAA legibility with
          semantic CSS custom properties and visible keyboard focus states.
        </p>

        <div className="mt-5 rounded-2xl border border-stone-line bg-alabaster p-4">
          <div className="flex flex-wrap gap-1.5">
            {SURFACES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSurfaceId(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium transition-all ${
                  surfaceId === item.id
                    ? "border-cobalt bg-white text-ink shadow-sm"
                    : "border-stone-line bg-white/60 text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: item.bg }}
                />
                {item.name}
              </button>
            ))}
          </div>

          <div
            className="mt-3.5 rounded-xl border border-black/10 p-4 transition-colors duration-300"
            style={{ backgroundColor: surface.bg, color: surface.fg }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-xl leading-none">
                Readable typography at every scale
              </span>
              <span
                className="rounded-md px-2 py-0.5 font-mono text-[10.5px] font-medium"
                style={{
                  backgroundColor: `${surface.fg}14`,
                  color: surface.fg,
                }}
              >
                {surface.ratio}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] opacity-75">
              {surface.token}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Lab 04: Optimistic UI & Async State Machine --- */
type MutationState = "idle" | "optimistic" | "confirmed" | "rolled-back";

function OptimisticStateLab() {
  const [simulateError, setSimulateError] = useState(false);
  const [state, setState] = useState<MutationState>("idle");
  const [allocated, setAllocated] = useState(72);

  const runMutation = () => {
    if (state === "optimistic") return;
    const prev = allocated;
    const next = Math.min(100, prev + 14);

    // 1. Immediate optimistic UI feedback
    setState("optimistic");
    setAllocated(next);

    // 2. Simulated Server Action / REST confirmation or rollback
    setTimeout(() => {
      if (simulateError) {
        setAllocated(prev);
        setState("rolled-back");
      } else {
        setState("confirmed");
      }
    }, 850);
  };

  const reset = () => {
    setAllocated(72);
    setState("idle");
  };

  return (
    <div className="flex flex-col justify-between rounded-[24px] border border-stone-line bg-white p-6 shadow-[0_16px_40px_-28px_rgba(19,24,23,0.18)] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cobalt">
            <Zap className="h-3.5 w-3.5" />
            04 · Async UX Patterns
          </span>
          <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium text-ink-muted">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => {
                setSimulateError(e.target.checked);
                setState("idle");
              }}
              className="h-3.5 w-3.5 accent-cobalt"
            />
            Simulate failure
          </label>
        </div>

        <h3 className="font-display mt-3 text-[1.85rem] leading-tight text-ink">
          Optimistic updates &amp; clean rollbacks
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
          Inspired by Brick Basket Server Actions — UI updates immediately on
          click and recovers gracefully if the server rejects the mutation.
        </p>

        <div className="mt-5 rounded-2xl border border-stone-line bg-alabaster p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-ink">
              Structural Milestone Funded
            </span>
            <span className="font-mono font-semibold text-cobalt">
              {allocated}%
            </span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white border border-stone-line">
            <motion.div
              animate={{ width: `${allocated}%` }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className={`h-full rounded-full ${
                state === "rolled-back"
                  ? "bg-amber-500"
                  : state === "confirmed"
                  ? "bg-emerald-600"
                  : "bg-cobalt"
              }`}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={runMutation}
                disabled={state === "optimistic" || allocated >= 100}
                className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt-hover disabled:opacity-55"
              >
                {state === "optimistic" ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Check className="h-3 w-3" />
                    Allocate +14%
                  </>
                )}
              </button>

              {allocated > 72 && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Reset
                </button>
              )}
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[10.5px]">
              {state === "idle" && (
                <span className="text-ink-muted">State: idle</span>
              )}
              {state === "optimistic" && (
                <span className="text-cobalt">Optimistic UI applied...</span>
              )}
              {state === "confirmed" && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Server confirmed
                </span>
              )}
              {state === "rolled-back" && (
                <span className="inline-flex items-center gap-1 text-amber-700">
                  <AlertCircle className="h-3 w-3" />
                  500 error · Rolled back
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FrontendLab() {
  return (
    <section
      id="craft-lab"
      className="relative w-full border-t border-stone-line bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Frontend Craft Lab
            </div>
            <h2 className="font-display mt-3 text-[2.85rem] leading-[0.98] text-ink sm:text-[3.85rem]">
              Don&apos;t take my word for it — test the craft
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
              Great frontend engineering lives in the details users feel before
              they consciously notice them: interruptible motion, fluid layouts,
              accessible contrast, and resilient async states.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-stone-line bg-alabaster px-4 py-2 font-mono text-[11.5px] text-ink-muted md:self-end">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            4 live React components · zero static screenshots
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SpringPhysicsLab />
          <ResponsiveContainerLab />
          <AccessibilityTokensLab />
          <OptimisticStateLab />
        </div>
      </div>
    </section>
  );
}
