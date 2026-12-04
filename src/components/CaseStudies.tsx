"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Cpu,
  FileText,
  Lock,
  Receipt,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";

/* --- Shared crisp browser frame wrapper for live UI prototypes --- */
function BrowserFrame({
  url,
  badge,
  children,
}: {
  url: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-line bg-white shadow-[0_18px_40px_-28px_rgba(19,24,23,0.22)]">
      <div className="flex items-center justify-between gap-2 border-b border-stone-line bg-alabaster px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e7e1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e7e1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e2e7e1]" />
          <span className="ml-2 rounded-md border border-stone-line bg-white px-2.5 py-0.5 font-mono text-[10.5px] text-ink-muted">
            {url}
          </span>
        </div>
        <span className="font-mono text-[10px] font-medium text-cobalt">
          {badge}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/* --- 1. Finora Interactive Finance Dashboard Prototype --- */
const FINORA_SERIES = {
  "30D": [
    { label: "W1", income: 72, spend: 40, net: "+₹18.4k" },
    { label: "W2", income: 85, spend: 46, net: "+₹22.1k" },
    { label: "W3", income: 68, spend: 38, net: "+₹16.5k" },
    { label: "W4", income: 92, spend: 44, net: "+₹26.9k" },
  ],
  "90D": [
    { label: "Dec", income: 84, spend: 52, net: "+₹41.2k" },
    { label: "Jan", income: 78, spend: 44, net: "+₹44.8k" },
    { label: "Feb", income: 94, spend: 48, net: "+₹53.6k" },
  ],
  YTD: [
    { label: "Q1", income: 76, spend: 45, net: "+₹1.1L" },
    { label: "Q2", income: 83, spend: 49, net: "+₹1.3L" },
    { label: "Q3", income: 89, spend: 46, net: "+₹1.5L" },
    { label: "Q4", income: 96, spend: 50, net: "+₹1.8L" },
  ],
} as const;

function FinoraPrototype() {
  const [tab, setTab] = useState<"analytics" | "receipts" | "cron">("analytics");
  const [range, setRange] = useState<keyof typeof FINORA_SERIES>("30D");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);

  const series = FINORA_SERIES[range];

  const triggerScan = () => {
    if (scanning) return;
    setScanning(true);
    setScanned(false);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 700);
  };

  return (
    <BrowserFrame url="finora.app/dashboard" badge="Interactive UI">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-stone-line">
        <div className="inline-flex rounded-lg border border-stone-line bg-alabaster p-0.5 text-[11px]">
          {(
            [
              { id: "analytics", label: "Charts" },
              { id: "receipts", label: "AI Receipt Scan" },
              { id: "cron", label: "Cron & Mail" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                tab === item.id
                  ? "bg-[#15803d] text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "analytics" && (
          <div className="inline-flex rounded-lg border border-stone-line bg-white p-0.5 font-mono text-[10.5px]">
            {(["30D", "90D", "YTD"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`rounded px-2 py-0.5 transition-colors ${
                  range === r
                    ? "bg-ink text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "analytics" && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-mono text-ink-muted">
              MongoDB $group · Hover bars to inspect
            </span>
            <span className="font-mono font-semibold text-[#15803d]">
              {hoveredIdx !== null ? series[hoveredIdx].net : "Income vs Spend"}
            </span>
          </div>

          <div className="mt-4 flex h-32 items-end justify-between gap-3 rounded-xl border border-stone-line bg-alabaster/70 px-4 pt-5 pb-3">
            {series.map((b, idx) => (
              <div
                key={`${range}-${b.label}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group flex flex-1 cursor-pointer flex-col items-center gap-1.5"
              >
                <div className="flex h-20 w-full items-end justify-center gap-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${b.income}%` }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className={`w-4 rounded-t transition-colors ${
                      hoveredIdx === idx ? "bg-[#15803d]" : "bg-[#15803d]/78"
                    }`}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${b.spend}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 24,
                      delay: 0.04,
                    }}
                    className="w-4 rounded-t bg-[#c7d2ca]"
                  />
                </div>
                <span className="font-mono text-[10.5px] text-ink-muted group-hover:text-ink">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "receipts" && (
        <div className="mt-4 space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-dashed border-[#15803d]/40 bg-[#f3faf5] p-3.5">
            {scanning && (
              <motion.div
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-x-0 h-0.5 bg-[#15803d] shadow-[0_0_12px_#15803d]"
              />
            )}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <Receipt className="h-4 w-4 text-[#15803d]" />
                <span>coffee-roasters-receipt.jpg</span>
              </div>
              <button
                type="button"
                onClick={triggerScan}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#15803d] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#166534]"
              >
                <ScanLine className="h-3 w-3" />
                {scanning ? "Scanning..." : scanned ? "Rescan" : "Scan receipt"}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {scanned ? (
              <motion.div
                key="parsed"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-3 gap-2 rounded-xl border border-stone-line bg-alabaster p-3 text-[11.5px]"
              >
                <div>
                  <div className="text-[10px] text-ink-muted">Merchant</div>
                  <div className="font-semibold text-ink">Blue Tokai</div>
                </div>
                <div>
                  <div className="text-[10px] text-ink-muted">Category</div>
                  <div className="font-semibold text-[#15803d]">Dining</div>
                </div>
                <div>
                  <div className="text-[10px] text-ink-muted">Total</div>
                  <div className="font-mono font-semibold text-ink">₹480.00</div>
                </div>
              </motion.div>
            ) : (
              <div className="rounded-xl border border-stone-line bg-alabaster/70 px-3.5 py-2.5 text-[11.5px] text-ink-muted">
                Click <strong>Scan receipt</strong> to preview AI field extraction &amp; CSV ledger sync.
              </div>
            )}
          </AnimatePresence>
        </div>
      )}

      {tab === "cron" && (
        <div className="mt-4 space-y-2 text-[12px]">
          <div className="flex items-center justify-between rounded-xl border border-stone-line bg-alabaster px-3.5 py-2.5">
            <span className="font-medium text-ink">Recurring Rent &amp; SaaS Rules</span>
            <span className="rounded bg-[#edf9f0] px-2 py-0.5 font-mono text-[10.5px] text-[#15803d]">
              0 0 1 * * · Active
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-stone-line bg-alabaster px-3.5 py-2.5">
            <span className="font-medium text-ink">Automated Monthly Email Digest</span>
            <span className="font-mono text-[10.5px] text-ink-muted">
              JWT Verified · Dispatched
            </span>
          </div>
        </div>
      )}
    </BrowserFrame>
  );
}

/* --- 2. DocSense AI Interactive Hybrid Search & Citation Prototype --- */
const DOCSENSE_QUERIES = [
  {
    id: "rag",
    prompt: "How does hybrid retrieval rank chunks?",
    answer:
      "DocSense combines Cohere dense embeddings in PostgreSQL pgvector with lexical keyword matching, fusing both scores so technical identifiers and conceptual queries rank accurately.",
    citations: [
      {
        id: 1,
        file: "rag-pipeline.pdf · p.4",
        excerpt:
          "Dense 1024-dim Cohere vectors are indexed in pgvector with cosine similarity search.",
      },
      {
        id: 2,
        file: "search-architecture.pdf · p.9",
        excerpt:
          "Hybrid retrieval blends semantic similarity with PostgreSQL full-text keyword matches.",
      },
    ],
  },
  {
    id: "auth",
    prompt: "How are user documents isolated?",
    answer:
      "Every FastAPI endpoint verifies signed JWT sessions before querying PostgreSQL, ensuring uploaded documents, vector chunks, and chat histories stay strictly scoped per account.",
    citations: [
      {
        id: 1,
        file: "security-spec.pdf · p.2",
        excerpt:
          "JWT bearer tokens protect document ingestion, search, and session persistence routes.",
      },
      {
        id: 2,
        file: "schema.sql · line 44",
        excerpt:
          "Foreign keys bind every document chunk and conversation thread to authenticated user IDs.",
      },
    ],
  },
] as const;

function DocSensePrototype() {
  const [mode, setMode] = useState<"hybrid" | "semantic" | "keyword">("hybrid");
  const [queryIdx, setQueryIdx] = useState(0);
  const [activeCite, setActiveCite] = useState<number>(1);

  const activeQuery = DOCSENSE_QUERIES[queryIdx];

  return (
    <BrowserFrame url="docsense.ai/chat" badge="Live Citation UX">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
          <Search className="h-3.5 w-3.5 text-cobalt" />
          <span>Retrieval Mode</span>
        </div>
        <div className="inline-flex rounded-lg border border-stone-line bg-alabaster p-0.5 text-[11px]">
          {(["hybrid", "semantic", "keyword"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`rounded-md px-2.5 py-1 font-medium capitalize transition-colors ${
                mode === item
                  ? "bg-cobalt text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Prompt selector pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {DOCSENSE_QUERIES.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              setQueryIdx(idx);
              setActiveCite(1);
            }}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              queryIdx === idx
                ? "border-cobalt/35 bg-[#eef4ff] text-cobalt"
                : "border-stone-line bg-white text-ink-muted hover:text-ink"
            }`}
          >
            &ldquo;{q.prompt}&rdquo;
          </button>
        ))}
      </div>

      {/* Cited AI answer */}
      <div className="mt-3 rounded-xl border border-[#dce6f7] bg-[#f7faff] p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-cobalt">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            {mode.toUpperCase()} · FastAPI + pgvector
          </span>
          <span>Click [1] or [2]</span>
        </div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-ink">
          {activeQuery.answer}{" "}
          {activeQuery.citations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCite(c.id)}
              className={`ml-1 inline-flex items-center rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                activeCite === c.id
                  ? "bg-cobalt text-white"
                  : "bg-white text-cobalt border border-cobalt/25 hover:bg-[#eef4ff]"
              }`}
            >
              [{c.id}]
            </button>
          ))}
        </p>
      </div>

      {/* Highlighted source cards */}
      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {activeQuery.citations.map((cite) => (
          <button
            key={cite.id}
            type="button"
            onClick={() => setActiveCite(cite.id)}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              activeCite === cite.id
                ? "border-cobalt bg-white shadow-[0_6px_18px_-12px_rgba(19,68,178,0.45)]"
                : "border-stone-line bg-alabaster/70 opacity-75 hover:opacity-100"
            }`}
          >
            <div className="flex items-center gap-1 font-mono text-[10px] font-semibold text-cobalt">
              <FileText className="h-3 w-3" />
              <span>
                [{cite.id}] {cite.file}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {cite.excerpt}
            </p>
          </button>
        ))}
      </div>
    </BrowserFrame>
  );
}

/* --- 3. Brick Basket Interactive RBAC & Payment Allocator Prototype --- */
function BrickBasketPrototype() {
  const [role, setRole] = useState<
    "Admin" | "Engineer" | "Contractor" | "Customer"
  >("Admin");
  const [paymentLakhs, setPaymentLakhs] = useState(3.4);

  // Cascade payment across 3 milestones totaling 5.0L (2.0L, 1.5L, 1.5L)
  const m1 = Math.min(100, Math.round((paymentLakhs / 2.0) * 100));
  const m2 = Math.min(
    100,
    Math.max(0, Math.round(((paymentLakhs - 2.0) / 1.5) * 100))
  );
  const m3 = Math.min(
    100,
    Math.max(0, Math.round(((paymentLakhs - 3.5) / 1.5) * 100))
  );

  const roleConfig = {
    Admin: {
      canAllocate: true,
      canUpload: true,
      note: "Full governance · Can allocate recorded payments across milestones",
    },
    Engineer: {
      canAllocate: false,
      canUpload: true,
      note: "Site verification · Can upload Supabase progress photos & verify work",
    },
    Contractor: {
      canAllocate: false,
      canUpload: true,
      note: "Scoped deliverables · Views assigned milestones & submits daily updates",
    },
    Customer: {
      canAllocate: false,
      canUpload: false,
      note: "Read-only transparency · Tracks milestone status & site photo logs",
    },
  }[role];

  const milestones = [
    { name: "01 · Foundation (₹2.0L)", pct: m1 },
    { name: "02 · Structural Frame (₹1.5L)", pct: m2 },
    { name: "03 · Interiors & MEP (₹1.5L)", pct: m3 },
  ];

  return (
    <BrowserFrame url="brickbasket.app/projects/site-04" badge="4-Role RBAC UI">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
          <ShieldCheck className="h-3.5 w-3.5 text-[#b45309]" />
          <span>Active Role</span>
        </div>
        <div className="inline-flex flex-wrap rounded-lg border border-stone-line bg-alabaster p-0.5 text-[11px]">
          {(["Admin", "Engineer", "Contractor", "Customer"] as const).map(
            (r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`relative rounded-md px-2.5 py-1 font-medium transition-colors ${
                  role === r ? "text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {role === r && (
                  <motion.span
                    layoutId="brick-role-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#b45309]"
                  />
                )}
                <span className="relative z-10">{r}</span>
              </button>
            )
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#efe2cf] bg-[#fffaf2] px-3 py-2 text-[11.5px]">
        <span className="inline-flex items-center gap-1.5 text-ink">
          <Lock className="h-3 w-3 shrink-0 text-[#b45309]" />
          {roleConfig.note}
        </span>
      </div>

      {/* Live interactive payment allocator */}
      <div className="mt-3.5 rounded-xl border border-stone-line bg-alabaster/70 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-ink">
            Recorded Payment Allocation
          </span>
          <span className="font-mono font-semibold text-[#b45309]">
            ₹{paymentLakhs.toFixed(1)}L / ₹5.0L
          </span>
        </div>

        <input
          type="range"
          min={0.5}
          max={5.0}
          step={0.1}
          disabled={!roleConfig.canAllocate}
          value={paymentLakhs}
          onChange={(e) => setPaymentLakhs(parseFloat(e.target.value))}
          aria-label="Recorded payment amount"
          className="mt-2 w-full accent-[#b45309] disabled:cursor-not-allowed disabled:opacity-45"
        />
        {!roleConfig.canAllocate && (
          <p className="mt-1 font-mono text-[10px] text-ink-muted">
            Slider locked — switch to <strong>Admin</strong> to test payment allocation.
          </p>
        )}

        <div className="mt-3 space-y-2">
          {milestones.map((m) => (
            <div key={m.name}>
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-ink">{m.name}</span>
                <span className="font-mono text-ink-muted">{m.pct}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white">
                <motion.div
                  animate={{ width: `${m.pct}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="h-full rounded-full bg-[#b45309]/85"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-stone-line pt-2.5 text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Camera className="h-3 w-3 text-[#b45309]" />
            Supabase Storage Photos
          </span>
          <span className="font-mono text-[10.5px] text-ink">
            {roleConfig.canUpload ? "Upload Enabled" : "View Only"}
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ProjectPrototype({ id }: { id: Project["id"] }) {
  if (id === "finora") return <FinoraPrototype />;
  if (id === "docsense-ai") return <DocSensePrototype />;
  return <BrickBasketPrototype />;
}

export function CaseStudies() {
  return (
    <section
      id="work"
      className="relative w-full border-t border-stone-line bg-alabaster py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
              <Cpu className="h-3.5 w-3.5" />
              Selected Interactive Work
            </div>
            <h2 className="font-display mt-3 text-[2.85rem] leading-[0.98] text-ink sm:text-[3.85rem]">
              Real products, playable right here
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
              Every case study pairs the real production architecture from my
              resume with a live, interactive browser preview so you can inspect
              the frontend UX firsthand.
            </p>
          </div>

          <span className="font-mono text-xs text-ink-muted">
            03 Shipped Builds · React, Next.js &amp; TypeScript
          </span>
        </div>

        {/* Project Cards */}
        <div className="mt-14 space-y-10">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-[26px] border border-stone-line bg-white shadow-[0_20px_50px_-34px_rgba(19,24,23,0.22)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left editorial column */}
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-muted">
                        0{index + 1} / {project.category}
                      </span>
                      <span className="rounded-full border border-stone-line bg-alabaster px-3 py-0.5 font-mono text-[11px] font-medium text-ink">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-[2.5rem] leading-[1] text-ink sm:text-[3rem]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cobalt">
                      {project.subtitle}
                    </p>

                    {/* Explicit Frontend Focus Callout */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.frontendSkills.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-medium text-cobalt"
                        >
                          <Check className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-[14.5px] leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-stone-line pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-stone-line bg-alabaster px-2.5 py-1 font-mono text-[11.5px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                      >
                        View on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-line px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
                      >
                        Walk me through the UI
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right interactive browser prototype & architecture flow */}
                <div className="flex flex-col justify-between border-t border-stone-line bg-alabaster/60 p-7 sm:p-9 lg:col-span-6 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      <span>Interactive Product Preview</span>
                      <span className="text-cobalt">Try controls ↓</span>
                    </div>
                    <ProjectPrototype id={project.id} />
                  </div>

                  {/* 4-Stage Architecture Flow */}
                  <div className="mt-7">
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Frontend-to-Backend Flow
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {project.pipeline.map((node) => (
                        <div
                          key={node.stage}
                          className="rounded-xl border border-stone-line bg-white p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-medium text-cobalt">
                              {node.stage}
                            </span>
                            <span className="font-mono text-[10px] text-ink-muted">
                              {node.tech}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[12px] leading-relaxed text-ink-muted">
                            {node.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
