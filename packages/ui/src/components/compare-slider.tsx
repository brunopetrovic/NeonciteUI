"use client";
import { useState, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "../lib/utils";

export function CompareSlider({
  before,
  after,
  label,
  className,
  defaultValue = 50,
  value,
  onValueChange,
  disabled,
}: {
  before: ReactNode;
  after: ReactNode;
  label: string;
  className?: string;
  defaultValue?: number;
  value?: number;
  onValueChange?: (position: number) => void;
  disabled?: boolean;
}) {
  const [position, setPosition] = useState(defaultValue);
  const percent = Math.max(0, Math.min(100, value ?? position));
  return (
    <div
      dir="ltr"
      className={cn(
        "relative isolate aspect-video w-full select-none overflow-hidden rounded-xl border border-hairline bg-surface-1 focus-within:ring-2 focus-within:ring-ring",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {after}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        {before}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-px bg-foreground shadow-[0_0_8px_var(--surface-0)]"
        style={{ left: `${percent}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid size-8 -translate-1/2 place-items-center rounded-full border border-foreground bg-surface-1 text-foreground">
          <ChevronsLeftRight size={16} />
        </span>
      </div>
      <input
        aria-label={label}
        type="range"
        min={0}
        max={100}
        disabled={disabled}
        value={percent}
        aria-valuetext={`${percent}% before, ${100 - percent}% after`}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber;
          setPosition(next);
          onValueChange?.(next);
        }}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0 disabled:cursor-not-allowed"
      />
    </div>
  );
}
