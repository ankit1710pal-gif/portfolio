"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import {
  PROJECTS,
  SKILL_GROUPS,
  type Project,
  type SkillGroup,
} from "@/data/portfolio";

type FilterProjectId = "all" | Project["id"];

function SpotlightSkillCard({
  group,
  selectedProject,
}: {
  group: SkillGroup;
  selectedProject: FilterProjectId;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const isPrimary = group.id === "frontend";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-200 ${
        isPrimary
          ? "border-[#c7d9f8] bg-gradient-to-br from-[#f6f9ff] via-white to-alabaster shadow-[0_14px_34px_-24px_rgba(19,68,178,0.28)]"
          : "border-stone-line bg-alabaster/75 hover:border-ink/18 hover:bg-white hover:shadow-[0_14px_34px_-22px_rgba(19,24,23,0.2)]"
      }`}
    >
      {/* Ultra-subtle cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, rgba(19,68,178,0.065), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-[1.65rem] leading-none text-ink">
            {group.label}
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
              isPrimary
                ? "bg-cobalt text-white"
                : "border border-stone-line bg-white text-ink-muted"
            }`}
          >
            {group.badge}
          </span>
        </div>

        <p className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
          {group.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {group.items.map((skill) => {
            const isMatch =
              selectedProject === "all" ||
              skill.usedIn.includes(selectedProject);
            const isHighlighted =
              selectedProject !== "all" &&
              skill.usedIn.includes(selectedProject);
            return (
              <span
                key={skill.name}
                className={`rounded-lg border px-2.5 py-1 text-[12.5px] font-medium transition-all duration-200 ${
                  isHighlighted
                    ? "border-cobalt/35 bg-[#eef4ff] text-cobalt shadow-[0_2px_8px_-4px_rgba(19,68,178,0.35)]"
                    : isMatch
                    ? "border-stone-line bg-white text-ink"
                    : "border-stone-line/60 bg-transparent text-ink-muted/35"
                }`}
              >
                {skill.name}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [selectedProject, setSelectedProject] = useState<FilterProjectId>("all");

  const filterOptions: { id: FilterProjectId; label: string }[] = [
    { id: "all", label: "All skills" },
    ...PROJECTS.map((p) => ({ id: p.id, label: p.name })),
  ];

  return (
    <section
      id="skills"
      className="relative w-full border-t border-stone-line bg-alabaster/55 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
              <Layers className="h-3.5 w-3.5" />
              Technical Stack
            </div>
            <h2 className="font-display mt-2.5 text-[2.75rem] leading-[1] text-ink sm:text-[3.5rem]">
              Frontend craft, full-stack fluency
            </h2>
          </div>

          {/* Interactive Project-Filter Pills with shared spring indicator */}
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-stone-line bg-white p-1.5 shadow-sm">
            {filterOptions.map((option) => {
              const active = selectedProject === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedProject(option.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 rounded-full ${
                        option.id === "all" ? "bg-ink" : "bg-cobalt"
                      }`}
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <SpotlightSkillCard
              key={group.id}
              group={group}
              selectedProject={selectedProject}
            />
          ))}

          {/* Why Frontend Teams Hire Me Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#d6e2f7] bg-gradient-to-br from-[#f4f8ff] via-white to-[#f6faf4] p-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
                Why Frontend Teams Value This
              </span>
              <h3 className="font-display mt-2 text-[1.7rem] leading-tight text-ink">
                No handoff wall between design, UI, and APIs.
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                I translate Figma ideas into accessible React &amp; Next.js
                components — and because I also build FastAPI, Express, and
                PostgreSQL backends, I ship end-to-end features without blockers.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-stone-line/80 pt-4 font-mono text-[11.5px] text-ink-muted">
              <span>ABV-IIITM Gwalior</span>
              <span className="text-cobalt">Frontend · React &amp; Next.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
