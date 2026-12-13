import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { ProjectCard } from "@/components/project-card";
import { SkillsMatrix } from "@/components/skills-matrix";
import { Achievements } from "@/components/achievements";
import { ContactSection } from "@/components/contact-section";
import { PROJECTS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary transition-colors duration-200">
      <Navbar />

      <main>
        <Hero />

        <Experience />

        <section
          id="projects"
          className="scroll-mt-20 border-b border-edge py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                02 // Selected Systems
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                Featured Engineering Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                End-to-end distributed backends, multi-agent orchestration
                pipelines, and full-stack web applications.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <SkillsMatrix />

        <Achievements />

        <ContactSection />
      </main>
    </div>
  );
}