"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  FileText,
  Lock,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";

/* --- Bespoke interactive mini-previews grounded in each project's architecture --- */

function DocSensePreview() {
  const [mode, setMode] = useState<"hybrid" | "semantic" | "keyword">("hybrid");

  const modeCopy = {
    hybrid: {
      score: "0.94 fused",
      latency: "FastAPI · pgvector + BM25",
      snippet:
        "Cohere dense vectors surfaced conceptually matching clauses while lexical search locked onto exact section identifiers.",
      sources: ["architecture-spec.pdf · p.4", "rag-notes.pdf · p.11"],
    },
    semantic: {
      score: "0.91 cosine",
      latency: "Cohere embed-v3 · pgvector",
      snippet:
        "Retrieved conceptually related passages across uploaded documents even when wording differed from the query.",
      sources: ["architecture-spec.pdf · p.4", "design-review.pdf · p.2"],
    },
    keyword: {
      score: "Exact match",
      latency: "PostgreSQL full-text index",
      snippet:
        "Matched literal technical terms, policy codes, and exact phrases with instant deterministic ranking.",
      sources: ["rag-notes.pdf · p.11", "api-contract.pdf · p.7"],
    },
  }[mode];

  return (
    <div className="rounded-2xl border border-[#dce6f7] bg-gradient-to-br from-[#f6f9ff] via-white to-[#f2f6fb] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Search className="h-3.5 w-3.5 text-cobalt" />
          <span>Interactive Retrieval Mode</span>
        </div>
        <div className="inline-flex rounded-lg border border-stone-line bg-white p-0.5 text-[11px]">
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

      <div className="mt-4 rounded-xl border border-stone-line bg-white p-4 shadow-[0_6px_20px_-14px_rgba(19,68,178,0.2)]">
        <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-muted">
          <span>{modeCopy.latency}</span>
          <span className="rounded bg-[#eef4ff] px-2 py-0.5 font-medium text-cobalt">
            {modeCopy.score}
          </span>
        </div>
        <p className="mt-2.5 text-[13px] leading-relaxed text-ink">
          {modeCopy.snippet}
        </p>
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
            <Sparkles className="h-3 w-3 text-cobalt" />
            Citations:
          </span>
          {modeCopy.sources.map((src) => (
            <span
              key={src}
              className="inline-flex items-center gap-1 rounded-md border border-stone-line bg-alabaster px-2 py-0.5 font-mono text-[10.5px] text-ink"
            >
              <FileText className="h-2.5 w-2.5 text-cobalt" />
              {src}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrickBasketPreview() {
  const [role, setRole] = useState<
    "Admin" | "Engineer" | "Contractor" | "Customer"
  >("Admin");

  const permissions = {
    Admin: {
      scope: "Full project governance & payment allocation",
      access: [
        "Approve & allocate milestone payments",
        "Manage all 4 user role assignments",
        "Audit Supabase progress photo logs",
      ],
      milestones: [
        { name: "Foundation & Excavation", pct: 100 },
        { name: "Structural Framing", pct: 78 },
        { name: "MEP & Finishing", pct: 32 },
      ],
    },
    Engineer: {
      scope: "Site verification & milestone sign-off",
      access: [
        "Upload timestamped site photographs",
        "Submit structural progress milestones",
        "Restricted from billing ledger edits",
      ],
      milestones: [
        { name: "Foundation & Excavation", pct: 100 },
        { name: "Structural Framing", pct: 78 },
        { name: "MEP & Finishing", pct: 32 },
      ],
    },
    Contractor: {
      scope: "Assigned work orders & site deliverables",
      access: [
        "View assigned project milestones only",
        "Log daily crew progress updates",
        "Server-checked scope isolation active",
      ],
      milestones: [
        { name: "Foundation & Excavation", pct: 100 },
        { name: "Structural Framing", pct: 78 },
        { name: "MEP & Finishing", pct: 32 },
      ],
    },
    Customer: {
      scope: "Transparent progress & payment schedule",
      access: [
        "Track real-time build photos via Supabase",
        "Review recorded payment allocations",
        "Read-only milestone timeline access",
      ],
      milestones: [
        { name: "Foundation & Excavation", pct: 100 },
        { name: "Structural Framing", pct: 78 },
        { name: "MEP & Finishing", pct: 32 },
      ],
    },
  }[role];

  return (
    <div className="rounded-2xl border border-[#efe2cf] bg-gradient-to-br from-[#fffaf2] via-white to-[#f9f6f0] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <ShieldCheck className="h-3.5 w-3.5 text-[#b45309]" />
          <span>Server-Side RBAC Simulator</span>
        </div>
        <div className="inline-flex flex-wrap rounded-lg border border-stone-line bg-white p-0.5 text-[11px]">
          {(["Admin", "Engineer", "Contractor", "Customer"] as const).map(
            (r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  role === r
                    ? "bg-[#b45309] text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {r}
              </button>
            )
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-line bg-white p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#b45309]">
            <Lock className="h-3 w-3" />
            <span>NextAuth · {role} Policy</span>
          </div>
          <p className="mt-1.5 text-[12px] font-medium text-ink">
            {permissions.scope}
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {permissions.access.map((line) => (
              <li
                key={line}
                className="flex items-start gap-1.5 text-[11.5px] text-ink-muted"
              >
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#b45309]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-stone-line bg-white p-3.5">
          <div className="font-mono text-[10.5px] text-ink-muted">
            Milestone Payment Allocation
          </div>
          <div className="mt-3 space-y-2.5">
            {permissions.milestones.map((m) => (
              <div key={m.name}>
                <div className="flex justify-between text-[11.5px]">
                  <span className="font-medium text-ink">{m.name}</span>
                  <span className="font-mono text-ink-muted">{m.pct}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-alabaster">
                  <div
                    className="h-full rounded-full bg-[#b45309]/80 transition-all duration-300"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FinoraPreview() {
  const [view, setView] = useState<"analytics" | "receipts" | "cron">(
    "analytics"
  );

  const bars = [
    { month: "Oct", income: 76, spend: 44 },
    { month: "Nov", income: 82, spend: 49 },
    { month: "Dec", income: 90, spend: 53 },
    { month: "Jan", income: 84, spend: 41 },
    { month: "Feb", income: 94, spend: 46 },
  ];

  return (
    <div className="rounded-2xl border border-[#d6eadc] bg-gradient-to-br from-[#f3faf5] via-white to-[#f6faf7] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Receipt className="h-3.5 w-3.5 text-[#15803d]" />
          <span>Finora Engine Preview</span>
        </div>
        <div className="inline-flex rounded-lg border border-stone-line bg-white p-0.5 text-[11px]">
          {(
            [
              { id: "analytics", label: "Aggregations" },
              { id: "receipts", label: "AI Receipts" },
              { id: "cron", label: "Cron Reports" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                view === item.id
                  ? "bg-[#15803d] text-white"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {view === "analytics" && (
        <div className="mt-4 rounded-xl border border-stone-line bg-white p-4">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-muted">
            <span>MongoDB $group · Date-range cash flow</span>
            <span className="text-[#15803d]">Income vs Expense</span>
          </div>
          <div className="mt-4 flex h-28 items-end justify-between gap-3 px-2">
            {bars.map((b) => (
              <div
                key={b.month}
                className="flex flex-1 flex-col items-center gap-1.5"
              >
                <div className="flex h-20 w-full items-end justify-center gap-1.5">
                  <div
                    className="w-3.5 rounded-t bg-[#15803d]/80"
                    style={{ height: `${b.income}%` }}
                  />
                  <div
                    className="w-3.5 rounded-t bg-[#cbd5ce]"
                    style={{ height: `${b.spend}%` }}
                  />
                </div>
                <span className="font-mono text-[10.5px] text-ink-muted">
                  {b.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === "receipts" && (
        <div className="mt-4 rounded-xl border border-stone-line bg-white p-4">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-muted">
            <span>AI Receipt OCR + Bulk CSV Importer</span>
            <span className="rounded bg-[#edf9f0] px-2 py-0.5 text-[#15803d]">
              Parsed · Validated
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[12px]">
            <div className="flex items-center justify-between rounded-lg bg-alabaster px-3 py-2">
              <span className="font-medium text-ink">
                Merchant &amp; Category Extraction
              </span>
              <span className="font-mono text-[11px] text-[#15803d]">
                Groceries · Auto-tagged
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-alabaster px-3 py-2">
              <span className="font-medium text-ink">
                CSV Statement Batch Sync
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                Deduplicated · MongoDB
              </span>
            </div>
          </div>
        </div>
      )}

      {view === "cron" && (
        <div className="mt-4 rounded-xl border border-stone-line bg-white p-4">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-muted">
            <span>Scheduled Automation Jobs</span>
            <span className="text-[#15803d]">JWT Secured</span>
          </div>
          <div className="mt-3 space-y-2 text-[12px]">
            <div className="flex items-center justify-between rounded-lg bg-alabaster px-3 py-2">
              <span className="font-medium text-ink">
                Recurring Transaction Engine
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                0 0 1 * * · Active
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-alabaster px-3 py-2">
              <span className="font-medium text-ink">
                Automated Monthly Email Digest
              </span>
              <span className="font-mono text-[11px] text-[#15803d]">
                Delivered on 1st
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectPreview({ id }: { id: Project["id"] }) {
  if (id === "docsense-ai") return <DocSensePreview />;
  if (id === "brick-basket") return <BrickBasketPreview />;
  return <FinoraPreview />;
}

export function CaseStudies() {
  return (
    <section
      id="work"
      className="relative w-full border-t border-stone-line bg-alabaster py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
            <Cpu className="h-3.5 w-3.5" />
            Selected Case Studies
          </div>
          <h2 className="font-display mt-3 text-[2.85rem] leading-[0.98] text-ink sm:text-[3.85rem]">
            Three architectures built from first principles
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
            Each project below represents an end-to-end production problem —
            spanning hybrid RAG document intelligence, multi-role construction
            governance, and automated financial analytics.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mt-14 space-y-10">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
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

                    <p className="mt-4 text-[14.5px] leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>

                    {/* Engineering highlights verbatim from resume */}
                    <ul className="mt-6 space-y-2.5">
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

                  <div className="mt-8 border-t border-stone-line pt-5">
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
                        Discuss architecture
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right architecture & interactive simulator column */}
                <div className="flex flex-col justify-between border-t border-stone-line bg-alabaster/55 p-7 sm:p-9 lg:col-span-6 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Interactive System Preview
                    </div>
                    <ProjectPreview id={project.id} />
                  </div>

                  {/* 4-Stage Pipeline Flow */}
                  <div className="mt-7">
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      System Flow &amp; Pipeline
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
