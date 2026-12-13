"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Project } from "@/data/portfolio";
import { ProjectPreview } from "@/components/project-preview";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-surface shadow-xs transition-all hover:border-edge-strong"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block h-44 w-full shrink-0 overflow-hidden border-b border-edge bg-canvas sm:h-48"
      >
        <ProjectPreview
          src={project.image}
          alt={`${project.title} preview`}
          title={project.title}
          tagline={project.tagline}
          tech={project.tech}
          priority={index < 2}
          sizes="(max-width: 768px) 100vw, 480px"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-ink-muted">
              {project.period}
            </span>

            {project.ongoing && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                Ongoing
              </span>
            )}
          </div>

          <h3 className="mt-2 text-lg font-bold tracking-tight text-ink-primary">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1 font-mono text-xs text-accent">
            {project.tagline}
          </p>

          <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
            {project.highlights.slice(0, 3).map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((item) => (
              <span
                key={item}
                className="rounded-md border border-edge bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
              >
                {item}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="rounded-md border border-edge bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                +{project.tech.length - 5}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-edge pt-4">
            <div className="flex items-center gap-2">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-edge bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live deployment`}
                  className="inline-flex items-center gap-1 rounded-lg border border-edge bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors hover:opacity-90"
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}