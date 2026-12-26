import type * as React from "react";
import { cn } from "../lib/utils";

const digits = "0123456789".split("");
export function NumberRoll({
  value,
  locale = "en-US",
  options,
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<"span">, "children"> & {
  value: number;
  locale?: string;
  options?: Intl.NumberFormatOptions;
}) {
  const formatted = new Intl.NumberFormat(locale, options).format(value);
  const characters = Array.from(formatted);
  return (
    <span {...props} className={cn("inline-grid align-baseline tabular-nums", className)}>
      <span className="sr-only">{formatted}</span>
      <span aria-hidden dir="auto" className="whitespace-pre">
        {characters.map((symbol, i) =>
          !digits.includes(symbol) ? (
            symbol
          ) : (
            <span
              key={characters.length - i}
              className="relative inline-block h-[1em] w-[1ch] overflow-hidden align-[-.12em] leading-none"
            >
              <span
                className="absolute inset-x-0 top-0 grid text-center motion-safe:transition-transform motion-safe:duration-(--motion-slow) motion-safe:ease-(--motion-ease)"
                style={{ transform: `translateY(-${Number(symbol) * 10}%)` }}
              >
                {digits.map((digit) => (
                  <span key={digit} className="h-[1em]">
                    {digit}
                  </span>
                ))}
              </span>
            </span>
          ),
        )}
      </span>
    </span>
  );
}
