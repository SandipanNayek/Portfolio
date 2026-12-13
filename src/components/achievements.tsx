"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Code2, Terminal, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

const PLATFORM_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Codeforces: Terminal,
  LeetCode: Code2,
  CodeChef: Trophy,
  "Algorithmic & Academic": Award,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-b border-edge py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            04 // Problem Solving &amp; Benchmarks
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Competitive Programming &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = PLATFORM_ICONS[item.platform] ?? Trophy;

            return (
              <motion.a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-edge bg-surface p-6 shadow-xs transition-all hover:border-accent-border hover:bg-surface-hover"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-edge bg-canvas text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-ink-primary">
                          {item.platform}
                        </h3>
                        <p className="font-mono text-xs text-ink-muted">
                          @{item.handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>

                  <p className="mt-5 font-mono text-lg font-bold text-accent">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}