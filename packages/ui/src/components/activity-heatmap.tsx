"use client";
import { useState } from "react";
import { cn } from "../lib/utils";

export function ActivityHeatmap({
  data,
  label,
  className,
  rows = 7,
  onSelect,
}: {
  label: string;
  data: ReadonlyArray<{ label: string; value: number }>;
  className?: string;
  rows?: number;
  onSelect?: (index: number) => void;
}) {
  const [selected, setSelected] = useState<number>();
  const index = Math.min(selected ?? data.length - 1, data.length - 1);
  const current = data[index];
  const height = Number.isFinite(rows) ? Math.max(1, Math.floor(rows)) : 7;
  const max = data.reduce(
    (peak, item) => (Number.isFinite(item.value) ? Math.max(peak, item.value) : peak),
    1,
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "rounded-xl border border-hairline bg-surface-1 p-4 text-neon-green",
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-foreground">
        <span>{label}</span>
        <span className="font-mono" aria-live="polite">
          {current ? `${current.label} · ${current.value}` : "No activity"}
        </span>
      </div>
      <div
        dir="ltr"
        className="grid grid-flow-col auto-cols-fr gap-1 overflow-auto p-1"
        style={{ gridTemplateRows: `repeat(${height},auto)` }}
      >
        {data.map((point, i) => {
          const level = point.value > 0 ? Math.ceil((point.value / max) * 4) : 0;
          return (
            <button
              key={i}
              type="button"
              tabIndex={i === index ? 0 : -1}
              aria-label={`${point.label}, ${point.value}`}
              aria-pressed={i === index}
              className={cn(
                "relative aspect-square min-w-3 rounded-[3px] bg-surface-3 hover:outline hover:outline-current focus-visible:outline-2 focus-visible:outline-ring aria-pressed:ring-1 aria-pressed:ring-foreground aria-pressed:ring-offset-1 aria-pressed:ring-offset-background",
                ["", "bg-current/20", "bg-current/40", "bg-current/70", "bg-current"][level],
              )}
              onClick={() => {
                setSelected(i);
                onSelect?.(i);
              }}
              onKeyDown={(event) => {
                const targets: Record<string, number> = {
                  ArrowDown: i + 1,
                  ArrowUp: i - 1,
                  ArrowRight: i + height,
                  ArrowLeft: i - height,
                  Home: 0,
                  End: data.length - 1,
                };
                const next = targets[event.key];
                if (next === undefined) return;
                event.preventDefault();
                const target = event.currentTarget.parentElement?.children[next];
                if (target instanceof HTMLButtonElement) target.focus();
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
