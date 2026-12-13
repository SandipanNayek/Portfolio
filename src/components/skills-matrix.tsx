"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Layout,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Languages: Code2,
  Frontend: Layout,
  "Backend & Databases": Database,
  "AI & Orchestration": Bot,
  "Cloud & DevOps": Cloud,
};

export function SkillsMatrix() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-edge py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            03 // Technical Stack
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Core Engineering Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Wrench;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-2xl border border-edge bg-surface p-5 shadow-xs transition-colors hover:border-edge-strong"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-edge bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}