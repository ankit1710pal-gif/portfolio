"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { PROFILE, STACK_RIBBON } from "@/data/portfolio";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Gentle editorial parallax depth on the dithered canyon artwork
  const artY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[780px] w-full flex-col justify-between overflow-hidden bg-white pt-20 sm:min-h-[94vh]"
    >
      {/* Full-resolution authentic dithered botanical canyon backdrop with scroll parallax */}
      <motion.div
        style={{ y: artY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-14 will-change-transform sm:top-16"
      >
        <img
          src="/images/hero-canyon-art.png"
          alt="Dithered botanical cliffs framing sunlit negative space"
          className="h-full w-full object-cover object-bottom"
        />
      </motion.div>

      {/* Centered Editorial Hero Content sitting cleanly inside the pure white canyon opening */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pt-10 pb-20 text-center sm:pt-14 sm:pb-24"
      >
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f7] bg-[#eff4ff]/95 px-4 py-1.5 text-[12.5px] font-medium text-cobalt shadow-[0_2px_12px_-4px_rgba(19,68,178,0.16)] transition-colors hover:bg-[#e5eeff]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
          </span>
          <span>Frontend Developer · React, Next.js &amp; TypeScript</span>
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-6 text-[3.55rem] leading-[0.94] text-ink sm:text-[5rem] md:text-[5.85rem]"
        >
          Crafting Interfaces
          <br />
          That Feel <span className="italic">Effortless.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-5 max-w-[34rem] text-[15.5px] leading-relaxed text-ink-muted sm:text-[17px]"
        >
          I&apos;m <strong className="font-semibold text-ink">Ankit Pal</strong>{" "}
          — a Computer Science undergraduate at ABV-IIITM Gwalior building fast,
          accessible React &amp; Next.js products with thoughtful motion, crisp
          architecture, and real full-stack fluency.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_28px_-8px_rgba(19,68,178,0.52)] transition-all hover:-translate-y-0.5 hover:bg-cobalt-hover"
          >
            Inspect live prototypes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href="#craft-lab"
            className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f7] bg-white/92 px-5 py-3.5 text-[14px] font-medium text-cobalt backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-[#f4f8ff]"
          >
            <Sparkles className="h-4 w-4" />
            Play in UI Lab
          </a>

          <a
            href={PROFILE.resumePath}
            download="Ankit-Pal-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-stone-line bg-white/92 px-5 py-3.5 text-[14px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-ink/25 hover:bg-alabaster"
          >
            <Download className="h-4 w-4 text-ink-muted" />
            Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Signature Frosted Atmospheric Stack Strip anchored cleanly along the cliff bases */}
      <div className="relative z-10 border-y border-black/[0.08] bg-gradient-to-r from-[#b8b774]/48 via-[#eef2f0]/74 to-[#b3b677]/48 backdrop-blur-md">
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
