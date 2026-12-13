import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { ProjectPreview } from "@/components/project-preview";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${PERSONAL_INFO.name}`,
      description: project.tagline,
    },
  };
}

async function ProjectCaseStudyContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject =
    projectIndex > 0 ? PROJECTS[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : undefined;

  return (
    <>
      <header className="mt-6 border-b border-edge pb-8">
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
          <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-accent">
            System Architecture Case Study
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-2 font-mono text-sm text-accent">{project.tagline}</p>

        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:bg-surface-hover"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Source Repository</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-400 dark:text-[#0d0f14] dark:hover:bg-sky-300"
            >
              <span>Open Live Deployment</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-edge bg-surface">
          <ProjectPreview
            src={project.image}
            alt={`${project.title} interface preview`}
            title={project.title}
            tagline={project.tagline}
            tech={project.tech}
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-edge bg-surface p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink-primary">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </header>

      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-semibold text-ink-primary">
            Architecture &amp; Request Lifecycle
          </h2>
        </div>

        <ArchitectureDiagram
          nodes={project.architecture.nodes}
          flowNote={project.architecture.flowNote}
        />
      </section>

      <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-edge bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400">
            01 // Bottleneck &amp; Context
          </p>
          <h2 className="mt-2 text-lg font-semibold text-ink-primary">
            The Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {project.caseStudy.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-edge bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            02 // System Design
          </p>
          <h2 className="mt-2 text-lg font-semibold text-ink-primary">
            The Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {project.caseStudy.solution}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5 flex items-center gap-2">
          <Wrench className="h-4 w-4 text-accent" />
          <h2 className="text-lg font-semibold text-ink-primary">
            Key Engineering Decisions &amp; Trade-Offs
          </h2>
        </div>

        <div className="space-y-4">
          {project.caseStudy.engineeringDecisions.map((decision, idx) => (
            <div
              key={decision.title}
              className="rounded-2xl border border-edge bg-surface p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-accent-border bg-accent-soft font-mono text-xs font-semibold text-accent">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-ink-primary">
                  {decision.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {decision.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-edge bg-surface p-6">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-lg font-semibold text-ink-primary">
            {project.ongoing
              ? "Current Progress & Milestones"
              : "Measurable Outcomes"}
          </h2>
        </div>

        <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
          {project.caseStudy.outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-edge pt-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Technologies Used
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-edge bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <nav
        aria-label="Case Study Navigation"
        className="mt-12 grid grid-cols-1 gap-4 border-t border-edge pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group rounded-xl border border-edge bg-surface p-4 transition-colors hover:border-edge-strong"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Case Study
            </span>
            <p className="mt-1 text-sm font-semibold text-ink-primary group-hover:text-accent">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-xl border border-edge bg-surface p-4 text-right transition-colors hover:border-edge-strong"
          >
            <span className="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-ink-muted">
              Next Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-1 text-sm font-semibold text-ink-primary group-hover:text-accent">
              {nextProject.title}
            </p>
          </Link>
        )}
      </nav>
    </>
  );
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary transition-colors duration-200">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>

        <Suspense
          fallback={
            <div className="mt-8 space-y-6">
              <div className="h-10 w-2/3 animate-pulse rounded-xl bg-surface" />
              <div className="aspect-video w-full animate-pulse rounded-2xl bg-surface" />
            </div>
          }
        >
          <ProjectCaseStudyContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}