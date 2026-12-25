"use client";
import { useId } from "react";
import { cn } from "../lib/utils";

export function SegmentedControl({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  name,
}: {
  label: string;
  options: ReadonlyArray<{ value: string; label: string; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  name?: string;
}) {
  const groupId = useId();
  return (
    <fieldset
      disabled={disabled}
      className={cn(
        "inline-flex min-w-0 flex-wrap gap-1 rounded-xl border border-hairline bg-surface-1 p-1 shadow-[var(--shadow-recessed-compact)]",
        className,
      )}
    >
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="flex-1">
          <input
            type="radio"
            name={name ?? groupId}
            value={option.value}
            disabled={option.disabled}
            checked={value === undefined ? undefined : value === option.value}
            defaultChecked={value === undefined ? option.value === defaultValue : undefined}
            onChange={() => onValueChange?.(option.value)}
            className="peer sr-only"
          />
          <span className="flex h-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-transparent px-3 text-xs font-medium text-muted-foreground peer-checked:border-primary/40 peer-checked:bg-primary/10 peer-checked:text-foreground peer-checked:shadow-[inset_0_-2px_var(--primary)] peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50 hover:text-foreground motion-safe:transition-colors">
            {option.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
