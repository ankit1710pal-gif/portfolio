"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const items: PaletteItem[] = useMemo(
    () => [
      ...PROJECTS.map((p) => ({
        id: p.id,
        label: `${p.name} — ${p.subtitle}`,
        group: "Projects",
        hint: p.stack.slice(0, 3).join(" · "),
        action: () => {
          onClose();
          document
            .getElementById(`project-${p.id}`)
            ?.scrollIntoView({ behavior: "smooth" });
        },
      })),
      {
        id: "nav-lab",
        label: "Interactive Frontend Craft Lab",
        group: "Sections",
        hint: "Spring physics, responsive & a11y demos",
        action: () => {
          onClose();
          document
            .getElementById("craft-lab")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-skills",
        label: "Technical Stack & Skills",
        group: "Sections",
        hint: "React, Next.js, TypeScript, Tailwind",
        action: () => {
          onClose();
          document
            .getElementById("skills")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-journey",
        label: "Education, Coursework & Hackathons",
        group: "Sections",
        hint: "ABV-IIITM Gwalior",
        action: () => {
          onClose();
          document
            .getElementById("journey")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact / Log Off",
        group: "Sections",
        hint: "Reach out to Ankit",
        action: () => {
          onClose();
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "action-email",
        label: copied ? "Copied ankit1710pal@gmail.com!" : "Copy Ankit's Email",
        group: "Quick Actions",
        hint: PROFILE.email,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "action-resume",
        label: "Download Resume (PDF)",
        group: "Quick Actions",
        hint: "Ankit-Pal-Resume.pdf",
        action: () => {
          window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-github",
        label: "Open GitHub Profile",
        group: "Quick Actions",
        hint: `github.com/${PROFILE.githubHandle}`,
        action: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [copied, onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-stone-line bg-white shadow-[0_32px_80px_-20px_rgba(15,23,42,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-line px-4 py-3.5">
          <Search className="h-4 w-4 text-ink-muted" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, sections, resume, or email..."
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted/70"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-ink-muted hover:bg-alabaster hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-ink-muted">
              No matching command found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-alabaster"
              >
                <div>
                  <div className="text-[13.5px] font-medium text-ink">
                    {item.label}
                  </div>
                  <div className="text-[11.5px] text-ink-muted">
                    {item.group} · {item.hint}
                  </div>
                </div>
                {item.id === "action-email" ? (
                  copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-muted" />
                  )
                ) : item.id === "action-resume" ? (
                  <Download className="h-3.5 w-3.5 text-ink-muted" />
                ) : item.id === "action-github" ? (
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                )}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-stone-line bg-alabaster px-4 py-2 text-[11px] text-ink-muted">
          <span>Ankit Pal · Portfolio Navigator</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
