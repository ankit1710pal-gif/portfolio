"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function PastoralFooter() {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name || "Visitor"}`
    )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Please check all fields and try again.",
        });
      } else {
        setFeedback({
          type: "success",
          text: data.message,
          mailtoHref: data.deliveredVia === "resend" ? undefined : mailtoHref,
        });
        if (data.deliveredVia === "resend") {
          setName("");
          setEmail("");
          setMessage("");
        }
      }
    } catch {
      setFeedback({
        type: "success",
        text: "Ready to send directly via your mail client.",
        mailtoHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#4081cb] text-white"
    >
      {/* Full-bleed sky & sunlit CRT meadow backdrop */}
      <div className="pointer-events-none absolute inset-0">
        {/* Continuous top sky fill matching image zenith */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3b7cc8] via-[#5394da] to-[#8ac2ef]" />
        <img
          src="/images/footer-crt-hill.jpg"
          alt="Vintage CRT computer glowing with SMPTE color bars on a sunlit grassy hilltop"
          className="absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom"
        />
        {/* Subtle top sky glaze to guarantee high legibility for white editorial links */}
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#3372be]/78 via-[#4484ce]/38 to-transparent" />

        {/* Subtle drifting dandelion seed motes */}
        <span
          className="animate-seed absolute bottom-[24%] left-[18%] h-1.5 w-1.5 rounded-full bg-white/80 blur-[0.5px]"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="animate-seed absolute bottom-[20%] left-[28%] h-1 w-1 rounded-full bg-white/75 blur-[0.5px]"
          style={{ animationDelay: "2.8s" }}
        />
        <span
          className="animate-seed absolute bottom-[22%] right-[24%] h-1.5 w-1.5 rounded-full bg-white/80 blur-[0.5px]"
          style={{ animationDelay: "5.2s" }}
        />
      </div>

      {/* Upper Navigation & Identity Block (Offline-inspired airy layout) */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-8 sm:px-8 sm:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Poetic Tagline */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display inline-block text-[2.85rem] leading-none text-white"
            >
              Ankit Pal
            </a>
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/86">
              Everything you need to know before you reach out — let&apos;s
              build something thoughtful together.
            </p>

            {/* Functional Quick-Contact Controls */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-[0_8px_22px_-6px_rgba(12,34,68,0.35)] transition-transform hover:-translate-y-0.5"
              >
                <MessageSquare className="h-3.5 w-3.5 text-cobalt" />
                Send a note
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/24"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#dcfce7]" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-8 text-xs text-white/70">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
          </div>

          {/* 3 Clean Columns echoing Offline */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-display text-[1.45rem] leading-none text-white">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/82">
                <li>
                  <a href="#work" className="transition-colors hover:text-white">
                    Live Prototypes
                  </a>
                </li>
                <li>
                  <a href="#craft-lab" className="transition-colors hover:text-white">
                    Frontend UI Lab
                  </a>
                </li>
                <li>
                  <a href="#skills" className="transition-colors hover:text-white">
                    Technical Stack
                  </a>
                </li>
                <li>
                  <a href="#journey" className="transition-colors hover:text-white">
                    Education &amp; Hackathons
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[1.45rem] leading-none text-white">
                Selected Work
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/82">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a
                      href={`#project-${project.id}`}
                      className="transition-colors hover:text-white"
                    >
                      {project.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Resume (PDF)
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[1.45rem] leading-none text-white">
                Direct
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/82">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 opacity-80" />
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 opacity-80" />
                    {PROFILE.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Generous unobstructed pastoral meadow & vintage CRT centerpiece */}
      <div className="relative z-10 flex min-h-[340px] items-end justify-center px-5 pb-6 sm:min-h-[430px] md:min-h-[500px]">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 font-mono text-[11px] text-white/92 backdrop-blur-md transition-all hover:bg-black/45"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>BROADCASTING · OPEN FOR FRONTEND DEVELOPER ROLES &amp; INTERNSHIPS</span>
        </button>
      </div>

      {/* Serverless Contact Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-line bg-white p-6 text-ink shadow-[0_30px_70px_-20px_rgba(15,23,42,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-[2rem] leading-none text-ink">
                  Leave Ankit a note
                </h3>
                <p className="mt-1.5 text-xs text-ink-muted">
                  Direct to {PROFILE.email} · Usually replies within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-ink-muted hover:bg-alabaster hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-stone-line bg-alabaster px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cobalt focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Your email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-stone-line bg-alabaster px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cobalt focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-ink">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hey Ankit — loved DocSense AI! We'd love to chat about a summer SWE internship..."
                  className="w-full resize-none rounded-xl border border-stone-line bg-alabaster px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cobalt focus:bg-white"
                />
              </div>

              {feedback && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    feedback.type === "error"
                      ? "border border-red-200 bg-red-50 text-red-700"
                      : "border border-emerald-200 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  <p>{feedback.text}</p>
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="mt-2 inline-flex items-center gap-1 font-semibold text-cobalt underline underline-offset-2"
                    >
                      Open in Mail App
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt-hover disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? "Sending..." : "Send message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
