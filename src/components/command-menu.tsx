"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  FileText,
  FolderGit2,
  Mail,
  Search,
  SunMoon,
  Terminal,
  X,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";
import { togglePortfolioTheme } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CommandAction {
  id: string;
  group: "Navigation" | "Case Studies" | "Quick Actions";
  label: string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const actions = useMemo<CommandAction[]>(() => {
    const navigateTo = (href: string) => {
      onOpenChange(false);
      router.push(href);
    };

    const openExternal = (url: string) => {
      onOpenChange(false);
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const copyEmail = async () => {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 800);
    };

    const projectItems: CommandAction[] = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: "Case Studies",
      label: project.title,
      hint: project.period,
      icon: FolderGit2,
      onSelect: () => navigateTo(`/projects/${project.slug}`),
    }));

    return [
      {
        id: "action-theme",
        group: "Quick Actions",
        label: "Toggle Dark / White Mode",
        hint: "Theme",
        icon: SunMoon,
        onSelect: () => {
          togglePortfolioTheme();
          onOpenChange(false);
        },
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Jump to Experience",
        hint: "#experience",
        icon: Briefcase,
        onSelect: () => navigateTo("/#experience"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Jump to Featured Projects",
        hint: "#projects",
        icon: Terminal,
        onSelect: () => navigateTo("/#projects"),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Jump to Technical Skills",
        hint: "#skills",
        icon: Cpu,
        onSelect: () => navigateTo("/#skills"),
      },
      {
        id: "nav-achievements",
        group: "Navigation",
        label: "Jump to Competitive Programming",
        hint: "#achievements",
        icon: Code2,
        onSelect: () => navigateTo("/#achievements"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Jump to Contact",
        hint: "#contact",
        icon: Mail,
        onSelect: () => navigateTo("/#contact"),
      },
      ...projectItems,
      {
        id: "action-resume",
        group: "Quick Actions",
        label: "Open Resume",
        hint: "New Tab",
        icon: FileText,
        onSelect: () => openExternal(PERSONAL_INFO.resumeUrl),
      },
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: copied ? "Email Copied!" : `Copy Email (${PERSONAL_INFO.email})`,
        hint: "Clipboard",
        icon: copied ? Check : Copy,
        onSelect: copyEmail,
      },
      {
        id: "action-github",
        group: "Quick Actions",
        label: "Open GitHub Profile",
        hint: "External",
        icon: ArrowUpRight,
        onSelect: () => openExternal(PERSONAL_INFO.socials.github),
      },
      {
        id: "action-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn Profile",
        hint: "External",
        icon: ArrowUpRight,
        onSelect: () => openExternal(PERSONAL_INFO.socials.linkedin),
      },
    ];
  }, [copied, onOpenChange, router]);

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;

    const handleListNav = (e: KeyboardEvent) => {
      if (filteredActions.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredActions.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === 0 ? filteredActions.length - 1 : prev - 1
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        filteredActions[selectedIndex]?.onSelect();
      }
    };

    window.addEventListener("keydown", handleListNav);
    return () => window.removeEventListener("keydown", handleListNav);
  }, [open, filteredActions, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15 }}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-edge-strong bg-surface shadow-2xl"
          >
            <div className="flex items-center border-b border-edge px-4">
              <Search className="h-4 w-4 shrink-0 text-ink-secondary" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or section..."
                className="w-full bg-transparent px-3 py-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command menu"
                className="rounded-md p-1 text-ink-secondary transition-colors hover:bg-surface-hover hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredActions.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  No matching commands found.
                </p>
              ) : (
                filteredActions.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                        active
                          ? "bg-accent-soft text-ink-primary"
                          : "text-ink-secondary hover:bg-surface-hover"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-accent" : "text-ink-muted"
                          )}
                        />
                        <span className="font-medium">{item.label}</span>
                      </span>

                      <span className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                        <span>{item.group}</span>
                        {item.hint && (
                          <span className="rounded border border-edge bg-canvas px-1.5 py-0.5">
                            {item.hint}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-edge bg-canvas/80 px-4 py-2 font-mono text-[11px] text-ink-muted">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}