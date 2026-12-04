"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Zap } from "lucide-react";
import { PROFILE, STACK_RIBBON } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[760px] w-full flex-col justify-between overflow-hidden bg-white pt-20 sm:min-h-[92vh]"
    >
      {/* Full-resolution authentic dithered botanical canyon backdrop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-14 sm:top-16">
        <img
          src="/images/hero-canyon-art.png"
          alt="Dithered botanical cliffs framing sunlit negative space"
          className="h-full w-full object-cover object-bottom"
        />
      </div>

      {/* Centered Editorial Hero Content sitting cleanly inside the pure white canyon opening */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pt-12 pb-20 text-center sm:pt-16 sm:pb-28">
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f7] bg-[#eff4ff]/95 px-4 py-1.5 text-[12.5px] font-medium text-cobalt shadow-[0_2px_12px_-4px_rgba(19,68,178,0.16)] transition-colors hover:bg-[#e5eeff]"
        >
          <Zap className="h-3.5 w-3.5 fill-cobalt text-cobalt" />
          <span>B.Tech CSE @ ABV-IIITM Gwalior · Open for Internships</span>
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="font-display mt-6 text-[3.5rem] leading-[0.95] text-ink sm:text-[4.85rem] md:text-[5.65rem]"
        >
          Building Systems.
          <br />
          That Think <span className="italic">&amp;</span> Ship.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-5 max-w-[33rem] text-[15.5px] leading-relaxed text-ink-muted sm:text-[17px]"
        >
          I&apos;m <strong className="font-semibold text-ink">Ankit Pal</strong>{" "}
          — a full-stack &amp; AI systems engineer crafting hybrid RAG search
          engines, multi-role web platforms, and automated financial software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-cobalt px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_28px_-8px_rgba(19,68,178,0.52)] transition-all hover:-translate-y-0.5 hover:bg-cobalt-hover"
          >
            Explore selected work
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.resumePath}
            download="Ankit-Pal-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-stone-line bg-white/90 px-6 py-3.5 text-[14px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-ink/25 hover:bg-alabaster"
          >
            <Download className="h-4 w-4 text-ink-muted" />
            Download resume
          </a>
        </motion.div>
      </div>

      {/* Signature Frosted Atmospheric Stack Strip anchored cleanly along the cliff bases */}
      <div className="relative z-10 border-y border-black/[0.08] bg-gradient-to-r from-[#b8b774]/48 via-[#eef2f0]/72 to-[#b3b677]/48 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 sm:justify-between">
            {STACK_RIBBON.map((tool) => (
              <span
                key={tool}
                className="font-mono text-[12.5px] font-medium tracking-tight text-ink/75 transition-colors hover:text-ink"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
