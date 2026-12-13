"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  MapPin,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden border-b border-edge">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="flex flex-col-reverse items-start justify-between gap-10 lg:flex-row lg:items-center lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl flex-1"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                {PERSONAL_INFO.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <p className="mb-2 font-mono text-sm font-medium text-accent">
              {PERSONAL_INFO.name} · {PERSONAL_INFO.role}
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl sm:leading-[1.15]">
              {PERSONAL_INFO.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {PERSONAL_INFO.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-400 dark:text-[#0d0f14] dark:hover:bg-sky-300"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-edge-strong bg-surface px-5 py-3 text-sm font-medium text-ink-primary shadow-xs transition-colors hover:bg-surface-hover"
              >
                <FileText className="h-4 w-4 text-accent" />
                <span>View Resume</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-edge bg-transparent px-4 py-3 font-mono text-xs text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-300">
                      Copied email
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-edge pt-6">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Profiles
              </span>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <Terminal className="h-4 w-4" />
                <span>Codeforces</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <Code2 className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="shrink-0"
          >
            <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-edge-strong bg-surface p-1.5 shadow-lg sm:h-56 sm:w-56 lg:h-64 lg:w-64">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-canvas">
                {avatarFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <span className="font-mono text-2xl font-bold text-accent">
                      SN
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-ink-muted">
                      public/profile.png
                    </span>
                  </div>
                ) : (
                  <Image
                    src={PERSONAL_INFO.avatarUrl}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
                    onError={() => setAvatarFailed(true)}
                    className="object-cover object-top"
                  />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}