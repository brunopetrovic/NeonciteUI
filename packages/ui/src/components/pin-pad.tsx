"use client";
import { cn } from "../lib/utils";
import { Delete } from "lucide-react";
export function PinPad({
  label,
  value,
  onValueChange,
  length = 4,
  name,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (pin: string) => void;
  length?: number;
  name?: string;
  disabled?: boolean;
  className?: string;
}) {
  const size = Math.max(1, Math.min(16, Math.floor(length)));
  return (
    <fieldset
      disabled={disabled}
      className={cn("grid w-56 max-w-full grid-cols-3 gap-1.5 disabled:opacity-50", className)}
    >
      <legend className="sr-only">{label}</legend>
      <input
        type="password"
        aria-label={label}
        name={name}
        autoComplete="off"
        inputMode="numeric"
        pattern={"[0-9]{" + size + "}"}
        value={value}
        onChange={(e) => onValueChange(e.target.value.replace(/\D/g, "").slice(0, size))}
        className="col-span-3 mb-1 min-w-0 rounded-lg border border-hairline bg-surface-0 p-2 text-center tracking-[.4em] text-neon-yellow"
        placeholder={label}
      />
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "Delete"].map((key) => (
        <button
          key={key}
          type="button"
          aria-label={key}
          className="grid min-h-9 place-items-center rounded-lg border border-hairline bg-surface-2 font-mono text-sm hover:border-neon-yellow active:bg-surface-3 disabled:opacity-50"
          disabled={key.length === 1 ? value.length >= size : !value}
          onClick={() =>
            onValueChange(
              key === "Clear" ? "" : key === "Delete" ? value.slice(0, -1) : value + key,
            )
          }
        >
          {key === "Delete" ? <Delete size={16} /> : key}
        </button>
      ))}
    </fieldset>
  );
}
