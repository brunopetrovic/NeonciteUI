import type { CustomExample } from "./Playground";
import * as React from "react";
import { CodeBlock } from "./CodeBlock";
import { cn } from "@/lib/utils";

const Playground = React.lazy(() =>
  import("./Playground").then((m) => ({ default: m.Playground })),
);

interface ComponentPreviewProps {
  slug?: string;
  customize?: boolean;
  preview: React.ReactNode;
  code: string;
  filename?: string;
  className?: string;
}

export function ComponentPreview({
  preview,
  code,
  filename,
  className,
  slug,
  customize,
}: ComponentPreviewProps) {
  const [tab, setTab] = React.useState<"preview" | "customize" | "code">(
    customize ? "customize" : "preview",
  );
  const [custom, save] = React.useState<CustomExample>();
  const container = React.useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = React.useState(false);

  React.useEffect(() => {
    const box = container.current;
    if (!box) return;
    const measure = () =>
      setScrollable(box.scrollWidth > box.clientWidth || box.scrollHeight > box.clientHeight);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    if (box.lastElementChild) observer.observe(box.lastElementChild);
    return () => observer.disconnect();
  }, [tab, preview]);

  return (
    <div
      className={cn(
        "rounded-[16px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] overflow-hidden",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-[color:var(--hairline)] px-1 sm:px-3 h-12 bg-[color:var(--surface-2)]">
        <div className="flex h-full items-center gap-1">
          {(["preview", "customize", "code"] as const)
            .filter((t) => t !== "customize" || slug)
            .map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "h-8 px-2 sm:px-3 rounded-[8px] text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-colors",
                  tab === t
                    ? "bg-surface-3 text-white border border-hairline"
                    : "text-zinc-400 hover:text-foreground border border-transparent",
                )}
              >
                {t}
              </button>
            ))}
        </div>
      </div>
      {tab === "customize" && slug ? (
        <React.Suspense
          fallback={
            <div className="grid min-h-64 place-items-center" role="status">
              Loading controls…
            </div>
          }
        >
          <Playground key={slug} slug={slug} custom={custom} save={save} />
        </React.Suspense>
      ) : tab === "preview" ? (
        <div
          data-preview-container
          ref={container}
          role={scrollable ? "region" : undefined}
          tabIndex={scrollable ? 0 : undefined}
          aria-label={scrollable ? (slug || filename || "Component") + " preview" : undefined}
          className="relative min-h-[260px] flex items-center p-3 sm:p-10 bg-grid overflow-auto focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[color:var(--surface-1)]/40 pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-full [&>*]:max-w-full">{preview}</div>
        </div>
      ) : (
        <CodeBlock
          code={custom?.code ?? code}
          language="tsx"
          filename={filename}
          className="rounded-none border-0 shadow-none"
        />
      )}
    </div>
  );
}
