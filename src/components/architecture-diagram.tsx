"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Database,
  Globe,
  Server,
  ShieldCheck,
} from "lucide-react";
import { ArchitectureNode } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  flowNote: string;
  compact?: boolean;
}

const LAYER_STYLES: Record<
  ArchitectureNode["layer"],
  {
    badge: string;
    borderActive: string;
    icon: React.ComponentType<{ className?: string }>;
    tag: string;
  }
> = {
  client: {
    badge:
      "border-sky-600/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
    borderActive: "border-sky-500/60 bg-sky-500/[0.06]",
    icon: Globe,
    tag: "CLIENT",
  },
  gateway: {
    badge:
      "border-amber-600/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
    borderActive: "border-amber-500/60 bg-amber-500/[0.06]",
    icon: ShieldCheck,
    tag: "GATEWAY",
  },
  service: {
    badge:
      "border-indigo-600/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-400/10 dark:text-indigo-300",
    borderActive: "border-indigo-500/60 bg-indigo-500/[0.06]",
    icon: Server,
    tag: "SERVICE",
  },
  ai: {
    badge:
      "border-purple-600/25 bg-purple-500/10 text-purple-700 dark:border-purple-400/30 dark:bg-purple-400/10 dark:text-purple-300",
    borderActive: "border-purple-500/60 bg-purple-500/[0.06]",
    icon: Bot,
    tag: "AI ENGINE",
  },
  data: {
    badge:
      "border-emerald-600/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
    borderActive: "border-emerald-500/60 bg-emerald-500/[0.06]",
    icon: Database,
    tag: "DATA STORE",
  },
};

export function ArchitectureDiagram({
  nodes,
  flowNote,
  compact = false,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-edge bg-canvas p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          System Data Flow {compact ? "" : "· Click node to inspect"}
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          {nodes.length} Stages
        </span>
      </div>

      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {nodes.map((node, index) => {
          const style = LAYER_STYLES[node.layer];
          const Icon = style.icon;
          const isSelected = selectedId === node.id;

          return (
            <div
              key={node.id}
              className="flex flex-1 flex-col items-center lg:flex-row"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedId((prev) => (prev === node.id ? null : node.id))
                }
                className={cn(
                  "w-full rounded-lg border border-edge bg-surface p-3 text-left transition-all hover:border-edge-strong",
                  isSelected && style.borderActive
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium",
                      style.badge
                    )}
                  >
                    <Icon className="h-2.5 w-2.5" />
                    {style.tag}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-2 text-xs font-semibold text-ink-primary">
                  {node.label}
                </p>
                <p className="mt-0.5 line-clamp-2 font-mono text-[11px] leading-snug text-ink-secondary">
                  {node.sublabel}
                </p>
              </button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-1 text-ink-muted lg:px-1.5 lg:py-0"
                >
                  <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
                  <ArrowRight className="hidden h-3.5 w-3.5 lg:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!compact && (
        <p className="mt-4 border-t border-edge pt-3 text-xs leading-relaxed text-ink-secondary">
          <span className="font-mono font-medium text-accent">
            Execution Trace:{" "}
          </span>
          {flowNote}
        </p>
      )}
    </div>
  );
}