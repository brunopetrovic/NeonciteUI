"use client";
import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "../lib/utils";

export interface NumberFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange" | "value" | "defaultValue"
> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

function numericAttribute(value: string | number | undefined) {
  if (value === undefined || String(value).trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

export const NumberField = React.forwardRef<HTMLInputElement, NumberFieldProps>(
  (
    {
      className,
      value,
      defaultValue = 0,
      onValueChange,
      min,
      max,
      step = 1,
      disabled,
      readOnly,
      ...props
    },
    ref,
  ) => {
    const [internal, setInternal] = React.useState(defaultValue);
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current!, []);
    const current = value ?? internal;
    const minimum = numericAttribute(min);
    const maximum = numericAttribute(max);
    const increment = numericAttribute(step);
    const locked = disabled || readOnly;
    const update = (next: number) => {
      if (locked || !Number.isFinite(next)) return;
      const bounded = Math.min(maximum ?? Infinity, Math.max(minimum ?? -Infinity, next));
      if (bounded === current) return;
      if (value === undefined) setInternal(bounded);
      onValueChange?.(bounded);
    };
    function stepBy(direction: "up" | "down") {
      const input = inputRef.current;
      if (!input || locked) return;
      // Use the browser's decimal stepping and step base without mutating a controlled input.
      const probe = input.cloneNode() as HTMLInputElement;
      if (probe.step === "any") probe.step = "1";
      if (direction === "up") probe.stepUp();
      else probe.stepDown();
      update(probe.valueAsNumber);
    }
    return (
      <div
        className={cn(
          "inline-flex h-10 items-stretch overflow-hidden rounded-[10px] border border-[color:var(--hairline)] bg-[color:var(--recessed-bg)] shadow-[var(--recessed-shadow)] focus-within:border-[color:var(--ring)]",
          className,
        )}
      >
        <button
          type="button"
          disabled={locked || (minimum !== undefined && current <= minimum)}
          onClick={() => stepBy("down")}
          aria-label="Decrease value"
          className="w-9 border-r border-[color:var(--hairline)] text-muted-foreground hover:bg-white/5 hover:text-foreground disabled:opacity-40"
        >
          <Minus className="mx-auto h-3.5 w-3.5" />
        </button>
        <input
          ref={inputRef}
          type="number"
          value={current}
          min={minimum}
          max={maximum}
          step={step === "any" ? step : increment && increment > 0 ? increment : 1}
          readOnly={readOnly}
          disabled={disabled}
          onChange={(event) => update(Number(event.target.value))}
          className="w-20 bg-transparent px-2 text-center font-mono text-[12px] tabular-nums text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          {...props}
        />
        <button
          type="button"
          disabled={locked || (maximum !== undefined && current >= maximum)}
          onClick={() => stepBy("up")}
          aria-label="Increase value"
          className="w-9 border-l border-[color:var(--hairline)] text-muted-foreground hover:bg-white/5 hover:text-foreground disabled:opacity-40"
        >
          <Plus className="mx-auto h-3.5 w-3.5" />
        </button>
      </div>
    );
  },
);
NumberField.displayName = "NumberField";
