"use client";
import { useState } from "react";
import { cn } from "../lib/utils";

const palette = [
  "var(--neon-cyan)",
  "var(--neon-pink)",
  "var(--neon-yellow)",
  "var(--neon-blue)",
  "var(--neon-green)",
];

export function RadialBreakdown({
  label,
  data,
  className,
}: {
  label: string;
  data: ReadonlyArray<{ label: string; value: number; color?: string }>;
  className?: string;
}) {
  const [selected, select] = useState<string>();
  const entries = data.map((point, index) => ({
    ...point,
    color: point.color ?? palette[index % palette.length],
    value: Number.isFinite(point.value) ? Math.max(point.value, 0) : 0,
  }));
  const total = entries.reduce((sum, item) => sum + item.value, 0);
  const current = entries.find((item) => item.label === selected);
  let offset = 0;
  const slices = entries.map((item) => {
    const start = offset;
    const length = total === 0 ? 0 : (item.value / total) * 100;
    offset += length;
    return { ...item, start, length };
  });
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-hairline bg-surface-1 p-4 text-foreground",
        className,
      )}
    >
      <div className="relative grid size-32 shrink-0 place-items-center">
        <svg
          className="absolute inset-0 size-full -rotate-90"
          aria-hidden
          viewBox="0 0 120 120"
          fill="none"
          strokeWidth="10"
        >
          <circle cx="60" cy="60" r="52" stroke="var(--surface-3)" />
          {slices.map(
            ({ label: name, color, start, length }) =>
              length > 0 && (
                <circle
                  key={name}
                  cx="60"
                  cy="60"
                  r="52"
                  stroke={color}
                  pathLength={100}
                  strokeDasharray={`${length - Math.min(0.8, length * 0.1)} 100`}
                  strokeDashoffset={-start}
                  opacity={current && current.label !== name ? 0.26 : 1}
                  className="motion-safe:transition-opacity"
                />
              ),
          )}
        </svg>
        <div aria-live="polite" className="w-20 text-center">
          <div
            className="truncate font-mono text-lg font-medium"
            title={String(current?.value ?? total)}
          >
            {current?.value ?? total}
          </div>
          <div className="truncate text-xs text-muted-foreground">{current?.label ?? label}</div>
        </div>
      </div>
      <div className="grid min-w-32 flex-1 gap-1">
        {slices.map(({ label: name, value, color, length }) => (
          <button
            key={name}
            type="button"
            aria-pressed={current?.label === name}
            aria-label={`${name}, ${value}, ${Math.round(length)}%`}
            onClick={() => select(current?.label === name ? undefined : name)}
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-surface-3"
          >
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-sm"
              style={{ backgroundColor: color }}
            />
            <span className="truncate">{name}</span>
            <span className="ms-auto font-mono">{Math.round(length)}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
