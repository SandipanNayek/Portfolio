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
  sizes = "(max-width: 768px) 100vw, 480px",
}: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="bg-grid-pattern flex h-full w-full flex-col justify-between bg-canvas p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
            <Terminal className="h-3 w-3" />
            Preview
          </span>
          <span className="truncate font-mono text-[10px] text-ink-muted">
            public{src}
          </span>
        </div>

        <div className="my-auto py-2">
          <p className="line-clamp-1 text-base font-bold text-ink-primary">
            {title}
          </p>
          <p className="mt-1 line-clamp-2 font-mono text-[11px] text-accent">
            {tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          {tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded border border-edge bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary"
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
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}