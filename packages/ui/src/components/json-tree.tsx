"use client";
import { cn } from "../lib/utils";
import { useState } from "react";
function Branch({ name, value, depth }: { name: string; value: unknown; depth: number }) {
  const [open, setOpen] = useState(depth > 0);
  if (value === null || typeof value !== "object")
    return (
      <div className="break-all">
        <span className="text-muted-foreground">{name}: </span>
        <span className={typeof value === "string" ? "text-neon-green" : "text-neon-cyan"}>
          {typeof value === "string" ? JSON.stringify(value) : String(value)}
        </span>
      </div>
    );
  const keys = Object.keys(value);
  const array = Array.isArray(value);
  return (
    <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer break-all text-foreground hover:text-neon-yellow">
        {name}{" "}
        <span className="text-muted-foreground">
          {array ? "[" : "{"}
          {keys.length}
          {array ? "]" : "}"}
        </span>
      </summary>
      {open && (
        <div className="ms-1 border-s border-hairline ps-3">
          {keys.map((key) => (
            <Branch
              key={key}
              name={key}
              value={(value as Record<string, unknown>)[key]}
              depth={depth - 1}
            />
          ))}
        </div>
      )}
    </details>
  );
}
export function JsonTree({
  label,
  data,
  depth = 1,
  className,
}: {
  label: string;
  data: unknown;
  depth?: number;
  className?: string;
}) {
  return (
    <div
      dir="ltr"
      className={cn(
        "max-h-80 overflow-auto rounded-xl border border-hairline bg-surface-1 p-4 font-mono text-xs leading-6",
        className,
      )}
    >
      <Branch name={label} value={data} depth={Math.min(4, depth)} />
    </div>
  );
}
