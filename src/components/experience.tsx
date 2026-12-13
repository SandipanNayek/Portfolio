"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-edge py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            01 // Track Record
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Experience &amp; Education
          </h2>
        </div>

        <div className="relative space-y-8 border-l border-edge-strong pl-6 sm:pl-8">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="relative rounded-2xl border border-edge bg-surface p-6 shadow-xs transition-colors hover:border-edge-strong"
            >
              <span className="absolute -left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent bg-canvas sm:-left-[39px]" />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-accent" />
                    <h3 className="text-lg font-semibold text-ink-primary">
                      {exp.role}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-secondary">
                    {exp.company} ·{" "}
                    <span className="text-ink-muted">{exp.location}</span>
                  </p>
                </div>

                <span className="inline-flex w-fit rounded-lg border border-edge bg-canvas px-3 py-1 font-mono text-xs text-accent">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-edge pt-4">
                {exp.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-edge bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35 }}
            className="relative rounded-2xl border border-edge bg-surface p-6 shadow-xs"
          >
            <span className="absolute -left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-indigo-500 bg-canvas sm:-left-[39px]" />

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-base font-semibold text-ink-primary">
                    {EDUCATION.degree}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-ink-secondary">
                  {EDUCATION.institution}
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 text-indigo-700 dark:text-indigo-300">
                  {EDUCATION.score}
                </span>
                <span className="rounded-lg border border-edge bg-canvas px-2.5 py-1 text-ink-secondary">
                  {EDUCATION.period}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}