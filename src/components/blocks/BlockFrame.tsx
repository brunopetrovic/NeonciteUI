"use client";

import { Link } from "@tanstack/react-router";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { CopyButton } from "@/registry/ui/copy-button";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { type ReactNode } from "react";

export function BlockFrame({
  label,
  slug,
  children,
}: {
  label: string;
  slug: string;
  children: ReactNode;
}) {
  const { cli } = useRegistrySetup();
  const command = `${cli} add ${slug}`;

  return (
    <section id={slug} className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link
          to="/blocks/$slug"
          params={{ slug }}
          className="inline-flex items-center gap-2 text-base font-semibold tracking-tight hover:text-neon-cyan"
        >
          {label} <ArrowUpRight size={16} />
        </Link>
        <div className="h-px min-w-10 flex-1 bg-[color:var(--hairline)]" />
        <code className="hidden font-mono text-[10px] text-muted-foreground sm:block">
          {command}
        </code>
        <CopyButton value={command} idleLabel="Copy install" className="h-7 px-2.5 text-[10px]" />
        <a
          href={`/r/${slug}.json`}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${slug} registry JSON`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-[color:var(--hairline)] text-muted-foreground hover:bg-white/5 hover:text-foreground"
        >
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="overflow-hidden rounded-[18px] border border-hairline bg-surface-1">
        {children}
      </div>
    </section>
  );
}
