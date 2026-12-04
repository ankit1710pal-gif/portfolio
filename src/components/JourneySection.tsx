"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Trophy } from "lucide-react";
import { COURSEWORK, EDUCATION, HACKATHONS } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative w-full border-t border-stone-line bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-cobalt">
            <BookOpen className="h-3.5 w-3.5" />
            Field Notes &amp; Foundations
          </div>
          <h2 className="font-display mt-3 text-[2.85rem] leading-[0.98] text-ink sm:text-[3.85rem]">
            Academic rigor &amp; hackathon sprints
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
            Grounded in computer science fundamentals at ABV-IIITM Gwalior and
            sharpened by rapid, collaborative shipping in national hackathons.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Education & Core CS Coursework */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-[24px] border border-stone-line bg-alabaster/75 p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                <GraduationCap className="h-4 w-4 text-cobalt" />
                <span>Education</span>
              </div>

              <div className="mt-6 space-y-6">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={`${
                      idx !== 0 ? "border-t border-stone-line pt-6" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[1.85rem] leading-tight text-ink">
                        {edu.shortName}
                      </h3>
                      <span className="font-mono text-xs text-cobalt">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[14.5px] font-medium text-ink">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-[13px] text-ink-muted">
                      {edu.institution}
                    </p>
                    {edu.metric && (
                      <div className="mt-3 inline-flex items-center rounded-full border border-stone-line bg-white px-3 py-1 font-mono text-[11.5px] font-medium text-ink">
                        {edu.metric}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Coursework Card */}
            <div className="rounded-[24px] border border-stone-line bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-[1.75rem] leading-none text-ink">
                  Relevant Coursework
                </h3>
                <span className="font-mono text-[11px] text-ink-muted">
                  8 Core Subjects
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
                    Core CS
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COURSEWORK.coreCS.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-lg border border-stone-line bg-alabaster px-3 py-1.5 text-[12.5px] font-medium text-ink"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
                    Systems &amp; Theory
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COURSEWORK.systems.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-lg border border-stone-line bg-alabaster px-3 py-1.5 text-[12.5px] font-medium text-ink"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Hackathons & Competitions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border border-stone-line bg-alabaster/75 p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                <Trophy className="h-4 w-4 text-cobalt" />
                <span>Hackathons &amp; Challenges</span>
              </div>

              <div className="mt-6 space-y-4">
                {HACKATHONS.map((hack) => (
                  <div
                    key={hack.name}
                    className="rounded-2xl border border-stone-line bg-white p-5 transition-all hover:border-cobalt/30 hover:shadow-[0_12px_28px_-20px_rgba(19,68,178,0.28)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[15px] font-semibold leading-snug text-ink">
                        {hack.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#eef4ff] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-cobalt">
                        {hack.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {hack.role}
                    </p>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-ink-muted">
                      {hack.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#d6e2f7] bg-[#f4f8ff] p-4 text-[13px] text-ink-muted">
              Always excited to team up on high-agency engineering problems,
              internships, and open-source AI tooling.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
