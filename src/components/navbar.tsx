"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Command, FileText, Menu, Terminal, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { CommandMenu } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navAvatarFailed, setNavAvatarFailed] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-edge bg-canvas/85 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-ink-primary transition-opacity hover:opacity-90"
          >
            {navAvatarFailed ? (
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent">
                <Terminal className="h-3.5 w-3.5" />
              </span>
            ) : (
              <span className="relative h-7 w-7 overflow-hidden rounded-full border border-edge-strong bg-surface">
                <Image
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  fill
                  unoptimized
                  sizes="28px"
                  onError={() => setNavAvatarFailed(true)}
                  className="object-cover object-top"
                />
              </span>
            )}
            <span>sandipan.dev</span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu"
              className="flex items-center gap-2 rounded-lg border border-edge bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-edge-strong hover:text-ink-primary"
            >
              <Command className="h-3.5 w-3.5 text-accent" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded bg-canvas px-1.5 py-0.5 text-[10px] text-ink-primary">
                ⌘K
              </kbd>
            </button>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:opacity-90 sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex rounded-lg border border-edge bg-surface p-2 text-ink-secondary transition-colors hover:text-ink-primary md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-edge bg-canvas px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-surface-hover hover:text-ink-primary"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg border border-accent-border bg-accent-soft px-3 py-2 text-sm font-medium text-accent"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}