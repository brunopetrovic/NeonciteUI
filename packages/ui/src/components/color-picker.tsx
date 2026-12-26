"use client";
import { cn } from "../lib/utils";
import { Check } from "lucide-react";
export function ColorPicker({
  label,
  value,
  onValueChange,
  swatches = [],
  name,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (color: string) => void;
  swatches?: string[];
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <fieldset
      disabled={disabled}
      className={cn(
        "min-w-0 space-y-3 rounded-xl border border-hairline bg-surface-1 p-4 disabled:opacity-50",
        className,
      )}
    >
      <legend className="sr-only">{label}</legend>
      <label className="flex items-center gap-3 text-sm">
        <input
          aria-label={label}
          type="color"
          value={value}
          name={name}
          onChange={(e) => onValueChange(e.target.value)}
          className="size-9 cursor-pointer rounded-lg border border-hairline bg-surface-2 p-1"
        />
        <span>{label}</span>
        <span className="ms-auto font-mono text-xs uppercase">{value}</span>
      </label>
      {swatches.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {swatches.map((color) => {
            const selected = color.toLowerCase() === value.toLowerCase();
            return (
              <button
                type="button"
                key={color}
                aria-label={color}
                aria-pressed={selected}
                style={{ backgroundColor: color }}
                onClick={() => onValueChange(color)}
                className="grid size-8 place-items-center rounded-full border border-hairline aria-pressed:ring-1 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-surface-1"
              >
                {selected && (
                  <Check size={17} className="rounded-full bg-surface-0 p-0.5 text-foreground" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}
