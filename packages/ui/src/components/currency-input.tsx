"use client";
import { cn } from "../lib/utils";
export function CurrencyInput({
  label,
  value,
  onValueChange,
  name,
  currency = "USD",
  locale = "en-US",
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (amount: string) => void;
  name?: string;
  currency?: string;
  locale?: string;
  disabled?: boolean;
  className?: string;
}) {
  const formatter = new Intl.NumberFormat(locale, { style: "currency", currency });
  const digits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
  const valid = new RegExp("^\\d{0,12}" + (digits ? "(?:\\.\\d{0," + digits + "})?" : "") + "$");
  return (
    <label className={cn("grid gap-2 text-sm", disabled && "opacity-50", className)}>
      <span>{label}</span>
      <span className="flex items-center rounded-xl border border-hairline bg-surface-1 px-3 focus-within:border-neon-green">
        <span
          aria-hidden
          className="border-e border-hairline pe-3 font-mono text-xs text-neon-green"
        >
          {currency}
        </span>
        <input
          type="text"
          inputMode="decimal"
          aria-label={label + " (" + currency + ")"}
          name={name}
          disabled={disabled}
          value={value}
          onChange={(e) => {
            const raw = e.target.value.replace(",", ".").replace(/^\./, "0.");
            if (valid.test(raw)) onValueChange(raw);
          }}
          className="min-w-0 flex-1 bg-transparent py-3 ps-3 font-mono text-lg outline-none"
          placeholder="0"
        />
      </span>
      <span className="text-end font-mono text-xs text-muted-foreground">
        {value ? formatter.format(Number(value)) : "—"}
      </span>
    </label>
  );
}
