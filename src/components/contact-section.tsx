"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Loader2,
  Mail,
  Send,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PERSONAL_INFO } from "@/data/portfolio";

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          message:
            data.error ?? "Unable to send message right now. Try direct email.",
        });
        return;
      }

      setStatus({
        state: "success",
        message: "Message delivered. I will get back to you shortly.",
      });
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus({
        state: "error",
        message: "Network error while sending message. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 pt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            05 // Get In Touch
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Let&apos;s Build Something Reliable
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
            Reach out for full-stack software engineering roles, AI systems
            collaboration, or technical discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35 }}
            className="flex flex-col justify-between rounded-2xl border border-edge bg-surface p-6 shadow-xs lg:col-span-2"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                {PERSONAL_INFO.availability}
              </span>

              <h3 className="mt-5 text-base font-semibold text-ink-primary">
                Direct Email
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                Prefer your own mail client? Copy my address with one click.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 flex w-full items-center justify-between rounded-xl border border-edge bg-canvas px-3.5 py-3 font-mono text-xs text-ink-primary transition-colors hover:border-accent-border"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </span>
                {copied ? (
                  <span className="inline-flex shrink-0 items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                )}
              </button>
            </div>

            <div className="mt-8 border-t border-edge pt-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Links &amp; Profiles
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-edge bg-canvas px-3 py-2 text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-edge bg-canvas px-3 py-2 text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-edge bg-canvas px-3 py-2 text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    Codeforces
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-edge bg-canvas px-3 py-2 text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 className="h-3.5 w-3.5" />
                    LeetCode
                  </span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 inline-flex items-center justify-between rounded-lg border border-accent-border bg-accent-soft px-3 py-2 font-medium text-accent transition-colors hover:opacity-90"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" />
                    View 1-Page Resume
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: 0.06 }}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-edge bg-surface p-6 shadow-xs lg:col-span-3"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-ink-secondary"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-xl border border-edge bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-ink-secondary"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-xl border border-edge bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs text-ink-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                minLength={3}
                maxLength={120}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Full Stack Engineering Role / Project Inquiry"
                className="mt-1.5 w-full rounded-xl border border-edge bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-ink-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share details about the role, team, or problem you are solving..."
                className="mt-1.5 w-full resize-none rounded-xl border border-edge bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>

            {status.state === "error" && (
              <p
                role="alert"
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300"
              >
                {status.message}
              </p>
            )}

            {status.state === "success" && (
              <p
                role="status"
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300"
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={status.state === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-400 dark:text-[#0d0f14] dark:hover:bg-sky-300 sm:w-auto"
            >
              {status.state === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </motion.form>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-edge py-8 text-xs text-ink-muted sm:flex-row">
          <p className="font-mono">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </footer>
      </div>
    </section>
  );
}