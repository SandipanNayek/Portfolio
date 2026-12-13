"use client";

import { useState } from "react";
import Image from "next/image";
import { Terminal } from "lucide-react";

interface ProjectPreviewProps {
  src: string;
  alt: string;
  title: string;
  tagline: string;
  tech: string[];
  priority?: boolean;
  sizes?: string;
}

export function ProjectPreview({
  src,
  alt,
  title,
  tagline,
  tech,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 960px",
}: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="bg-grid-pattern flex h-full w-full flex-col justify-between bg-canvas p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent">
            <Terminal className="h-3.5 w-3.5" />
            System Preview
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            public{src}
          </span>
        </div>

        <div className="my-auto max-w-xl py-4">
          <p className="text-lg font-bold text-ink-primary sm:text-2xl">
            {title}
          </p>
          <p className="mt-1.5 font-mono text-xs text-accent sm:text-sm">
            {tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tech.slice(0, 5).map((item) => (
            <span
              key={item}
              className="rounded border border-edge bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      onError={() => setFailed(true)}
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
    />
  );
}