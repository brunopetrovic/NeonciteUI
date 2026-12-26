import { cn } from "../lib/utils";
export function DiffViewer({
  lines,
  label,
  oldStart = 1,
  newStart = 1,
  wrap = false,
  className,
}: {
  lines: { type: "add" | "remove" | "context"; text: string }[];
  label: string;
  oldStart?: number;
  newStart?: number;
  wrap?: boolean;
  className?: string;
}) {
  let before = oldStart,
    after = newStart;
  return (
    <figure
      className={cn(
        "min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface-1 font-mono text-xs",
        className,
      )}
    >
      <figcaption className="flex items-center gap-3 border-b border-hairline p-3">
        <span className="me-auto truncate">{label}</span>
        <span className="text-neon-green">+{lines.filter((l) => l.type === "add").length}</span>
        <span className="text-neon-pink">−{lines.filter((l) => l.type === "remove").length}</span>
      </figcaption>
      <div
        role="region"
        aria-label={label + " changes"}
        dir="ltr"
        tabIndex={0}
        className="max-h-96 overflow-auto py-2 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className={cn(!wrap && "w-max min-w-full")}>
          {!lines.length && <p className="p-3">No changes</p>}
          {lines.map(({ text, type }, i) => (
            <div
              key={i}
              className={cn(
                "grid grid-cols-[3ch_3ch_2ch_1fr] gap-1 px-2 py-1",
                type === "add" && "bg-neon-green/10 text-neon-green",
                type === "remove" && "bg-neon-pink/10 text-neon-pink",
              )}
            >
              <span className="text-muted-foreground">{type !== "add" && before++}</span>
              <span className="text-muted-foreground">{type !== "remove" && after++}</span>
              <span aria-hidden>{type === "add" ? "+" : type === "remove" ? "−" : " "}</span>
              <code className={wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre"}>
                <span className="sr-only">{type + " "}</span>
                {text}
              </code>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
