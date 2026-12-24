import type * as React from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/registry/ui/copy-button";

export function CodeBlock({
  code,
  filename,
  lineNumbers = false,
  startLine = 1,
  highlight = [],
  wrap,
  copyable = true,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"pre"> & {
  code?: string;
  filename?: string;
  lineNumbers?: boolean;
  startLine?: number;
  highlight?: number[];
  wrap?: boolean;
  copyable?: boolean;
}) {
  const style = cn(
    "overflow-x-auto bg-[var(--recessed-bg)] p-4 font-mono text-xs leading-relaxed text-foreground",
    wrap && "whitespace-pre-wrap break-words",
    className,
  );
  if (code === undefined)
    return (
      <pre className={cn("rounded-xl border border-hairline", style)} {...props}>
        {children}
      </pre>
    );
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface-1">
      {(filename || copyable) && (
        <div className="flex items-center justify-between gap-3 border-b border-hairline px-3 py-2 font-mono text-xs text-muted-foreground">
          <span className="truncate">{filename ?? "Code"}</span>
          {copyable && <CopyButton value={code} />}
        </div>
      )}
      <pre dir="ltr" tabIndex={0} aria-label={filename ?? "Code"} className={style} {...props}>
        <code>
          {code.split("\n").map((line, i) => (
            <span
              key={i}
              className={cn(
                "block min-h-[1lh]",
                highlight.includes(i + startLine) && "bg-neon-cyan/10 text-neon-cyan",
              )}
            >
              {lineNumbers && (
                <span
                  aria-hidden
                  className="me-4 inline-block min-w-4 select-none text-end text-muted-foreground"
                >
                  {i + startLine}
                </span>
              )}
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
