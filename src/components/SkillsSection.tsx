"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { PROJECTS, SKILL_GROUPS, type Project } from "@/data/portfolio";

type FilterProjectId = "all" | Project["id"];

export function SkillsSection() {
  const [selectedProject, setSelectedProject] = useState<FilterProjectId>("all");

  return (
    <section
      id="skills"
      className="relative w-full border-t border-stone-line bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
              <Layers className="h-3.5 w-3.5" />
              Technical Stack
            </div>
            <h2 className="font-display mt-2.5 text-[2.75rem] leading-[1] text-ink sm:text-[3.5rem]">
              Tools proven in shipped systems
            </h2>
          </div>

          {/* Interactive Project-Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-stone-line bg-alabaster p-1.5">
            <button
              type="button"
              onClick={() => setSelectedProject("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                selectedProject === "all"
                  ? "bg-ink text-white shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              All skills
            </button>
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedProject === project.id
                    ? "bg-cobalt text-white shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {project.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-line bg-alabaster/75 p-6 transition-all hover:border-ink/18 hover:bg-white hover:shadow-[0_14px_34px_-22px_rgba(19,24,23,0.22)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[1.65rem] leading-none text-ink">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {group.items.length}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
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
                            : "border-stone-line/60 bg-transparent text-ink-muted/40"
                        }`}
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

          {/* Engineering Focus Card completing the 6-cell editorial grid */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#d6e2f7] bg-gradient-to-br from-[#f4f8ff] via-white to-[#f6faf4] p-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
                Engineering Ethos
              </span>
              <h3 className="font-display mt-2 text-[1.7rem] leading-tight text-ink">
                Built end-to-end, never half-wired.
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                Every project pairs strict auth and relational or vector data
                modeling with crisp frontend ergonomics — from MongoDB
                aggregations and NextAuth RBAC to hybrid pgvector retrieval.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-stone-line/80 pt-4 font-mono text-[11.5px] text-ink-muted">
              <span>ABV-IIITM Gwalior</span>
              <span className="text-cobalt">CSE · 2024–Present</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
