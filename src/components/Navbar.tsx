"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Command, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "craft-lab", label: "UI Lab", href: "#craft-lab" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 260) {
        setActiveId("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-stone-line/85 bg-white/88 backdrop-blur-xl shadow-[0_8px_28px_-16px_rgba(15,23,42,0.14)]"
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      {/* Spring-driven scroll reading hairline */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-cobalt"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand mark */}
        <a href="#top" className="group inline-flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cobalt text-white transition-transform duration-300 group-hover:scale-105">
            <span className="h-2.5 w-1.5 rounded-full bg-white" />
          </span>
          <span className="font-display text-[1.75rem] leading-none tracking-tight text-ink">
            Ankit Pal
          </span>
        </a>

        {/* Centered links with Framer Motion shared layoutId active pill */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive ? "text-cobalt" : "text-ink/72 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#eef4ff]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command menu (Cmd+K)"
            title="Quick jump (⌘K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#f3f4f2] px-3 text-xs font-medium text-ink transition-colors hover:bg-[#e7eae6]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">K</span>
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f4f2] px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:bg-[#e7eae6]"
          >
            Resume
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-line bg-white text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-line bg-white/98 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1.5 text-[15px] font-medium ${
                  activeId === item.id ? "text-cobalt" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2.5 border-t border-stone-line pt-3">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-stone-line bg-alabaster px-4 py-2 text-center text-sm font-medium text-ink"
              >
                Resume PDF
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-cobalt px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Say hello
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
