"use client";
import { cn } from "../lib/utils";
export function DurationInput({
  label,
  value,
  onValueChange,
  name,
  disabled,
  className,
}: {
  label: string;
  value: number;
  onValueChange: (seconds: number) => void;
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  const seconds = Math.min(359999, Math.max(0, Math.floor(value)));
  const units = [3600, 60, 1];
  return (
    <fieldset
      disabled={disabled}
      className={cn("grid grid-cols-3 gap-2 disabled:opacity-50", className)}
    >
      <legend className="mb-3 text-sm">{label}</legend>
      {name && <input type="hidden" name={name} value={seconds} />}
      {["Hours", "Minutes", "Seconds"].map((unit, i) => {
        const max = i === 0 ? 99 : 59;
        const part = Math.floor(seconds / units[i]) % (max + 1);
        return (
          <label
            key={unit}
            className="grid min-w-0 gap-1.5 text-center text-xs text-muted-foreground"
          >
            <input
              aria-label={unit}
              type="number"
              min={0}
              max={max}
              value={part}
              onChange={(e) => {
                const next = Math.max(0, Math.min(max, Math.floor(Number(e.target.value))));
                onValueChange(seconds + (next - part) * units[i]);
              }}
              className="w-full rounded-xl border border-hairline bg-surface-1 px-1 py-3 text-center font-mono text-xl text-neon-cyan"
            />
            {unit}
          </label>
        );
      })}
    </fieldset>
  );
}
