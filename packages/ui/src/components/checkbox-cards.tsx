"use client";
import { cn } from "../lib/utils";
export function CheckboxCards({
  label,
  value,
  onValueChange,
  options,
  name,
  disabled,
  className,
}: {
  label: string;
  value: string[];
  onValueChange: (values: string[]) => void;
  options: { label: string; value: string; description?: string; disabled?: boolean }[];
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <fieldset disabled={disabled} className={cn("grid min-w-0 gap-2", className)}>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-hairline bg-surface-1 px-4 py-3 has-checked:border-neon-green/60 has-checked:bg-neon-green/5 has-disabled:cursor-default has-disabled:opacity-50"
        >
          <input
            type="checkbox"
            name={name}
            value={option.value}
            disabled={option.disabled}
            checked={value.includes(option.value)}
            onChange={(e) =>
              onValueChange(
                e.target.checked
                  ? [...value, option.value]
                  : value.filter((item) => item !== option.value),
              )
            }
            className="size-4 shrink-0 accent-neon-green"
          />
          <span className="grid gap-0.5 text-sm">
            {option.label}
            {option.description && (
              <span className="text-xs text-muted-foreground">{option.description}</span>
            )}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
