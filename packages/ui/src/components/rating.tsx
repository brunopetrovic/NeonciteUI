"use client";
import { cn } from "../lib/utils";
import { useId, useState } from "react";
import { Star, Heart } from "lucide-react";
export function Rating({
  label,
  value,
  onValueChange,
  max = 5,
  name,
  variant = "star",
  disabled,
  className,
}: {
  label: string;
  value: number;
  onValueChange: (rating: number) => void;
  max?: number;
  name?: string;
  variant?: "star" | "heart";
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const [preview, setPreview] = useState<number>();
  const count = Math.floor(Math.max(1, Math.min(10, max)));
  const Icon = variant === "star" ? Star : Heart;
  return (
    <fieldset
      disabled={disabled}
      onPointerLeave={() => setPreview(undefined)}
      className={cn(
        "inline-flex min-w-0 items-center disabled:opacity-50",
        variant === "star" ? "text-neon-yellow" : "text-neon-pink",
        className,
      )}
    >
      <legend className="sr-only">{label}</legend>
      {Array.from({ length: count }, (_, i) => (
        <label
          className="min-w-0 cursor-pointer p-1"
          key={i}
          onPointerEnter={(e) => {
            if (!disabled && e.pointerType === "mouse") setPreview(i + 1);
          }}
        >
          <input
            type="radio"
            name={name ?? id}
            aria-label={i + 1 + " of " + count}
            className="peer sr-only"
            value={i + 1}
            checked={value === i + 1}
            onChange={() => onValueChange(i + 1)}
          />
          <Icon
            aria-hidden
            className={cn(
              "size-7 max-w-full rounded-sm peer-focus-visible:ring-2 peer-focus-visible:ring-ring motion-safe:transition-colors",
              i < (preview ?? value) ? "fill-current" : "text-muted-foreground",
            )}
          />
        </label>
      ))}
    </fieldset>
  );
}
