"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Project } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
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
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="group overflow-hidden rounded-2xl border border-edge bg-surface shadow-xs transition-colors hover:border-edge-strong"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-video w-full overflow-hidden border-b border-edge bg-canvas"
      >
        <ProjectPreview
          src={project.image}
          alt={`${project.title} preview`}
          title={project.title}
          tagline={project.tagline}
          tech={project.tech}
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 960px"
        />
      </Link>

      <div className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-ink-muted">
                {project.period}
              </span>
              {project.ongoing && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  Ongoing
                </span>
              )}
              {project.featured && (
                <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-accent">
                  Flagship System
                </span>
              )}
            </div>

            <h3 className="mt-2 text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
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
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-edge bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:opacity-90"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-edge bg-canvas px-3.5 py-2.5"
            >
              <p className="font-mono text-[11px] text-ink-muted">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink-primary">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <ArchitectureDiagram
            nodes={project.architecture.nodes}
            flowNote={project.architecture.flowNote}
            compact
          />
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-edge pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-edge bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
              >
                {item}
              </span>
            ))}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-accent transition-colors hover:opacity-80"
          >
            <span>Architecture Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}