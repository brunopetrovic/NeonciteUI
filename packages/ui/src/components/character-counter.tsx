"use client";
import { cn } from "../lib/utils";
import { useId } from "react";
export function CharacterCounter({
  label,
  value,
  onValueChange,
  limit = 140,
  rows = 3,
  name,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (text: string) => void;
  limit?: number;
  rows?: number;
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const length =
    typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter().segment(value)).length
      : Array.from(value).length;
  const over = length > limit;
  return (
    <div className={cn("grid gap-2 text-sm", disabled && "opacity-50", className)}>
      <div className="flex justify-between gap-2">
        <label htmlFor={id}>{label}</label>
        <span
          id={id + "-count"}
          className={cn("font-mono text-xs", over ? "text-neon-orange" : "text-muted-foreground")}
        >
          {over ? "Over limit · " : ""}
          {length} / {limit}
        </span>
      </div>
      <textarea
        id={id}
        aria-describedby={id + "-count"}
        aria-invalid={over}
        name={name}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        disabled={disabled}
        rows={rows}
        className="resize-y rounded-xl border border-hairline bg-surface-1 p-3 aria-invalid:border-neon-orange"
      />
      <div aria-hidden className="h-1 overflow-hidden rounded-full bg-surface-3">
        <div
          className={cn(
            "h-full rounded-full motion-safe:transition-[width]",
            over ? "bg-neon-orange" : "bg-neon-cyan",
          )}
          style={{ width: Math.min(100, (length / Math.max(1, limit)) * 100) + "%" }}
        />
      </div>
    </div>
  );
}
