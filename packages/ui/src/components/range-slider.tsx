"use client";
import { cn } from "../lib/utils";
import * as Slider from "@radix-ui/react-slider";
export function RangeSlider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  minStepsBetweenThumbs = 1,
  name,
  format = String,
  disabled,
  className,
}: {
  label: string;
  value: [number, number];
  onValueChange: (range: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  minStepsBetweenThumbs?: number;
  name?: string;
  format?: (n: number) => string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid w-full gap-3", disabled && "opacity-50", className)}>
      <div className="flex justify-between gap-2 text-sm">
        <span>{label}</span>
        <span className="font-mono text-neon-cyan">
          {format(value[0])} – {format(value[1])}
        </span>
      </div>
      <Slider.Root
        min={min}
        max={max}
        name={name}
        step={step}
        disabled={disabled}
        minStepsBetweenThumbs={minStepsBetweenThumbs}
        value={value}
        onValueChange={([low, high]) => onValueChange([low, high])}
        className="relative flex h-7 touch-none select-none items-center"
      >
        <Slider.Track className="relative h-1.5 grow rounded-full bg-surface-3">
          <Slider.Range className="absolute h-full rounded-full bg-linear-to-r from-neon-blue to-neon-cyan" />
        </Slider.Track>
        {["minimum", "maximum"].map((item, i) => (
          <Slider.Thumb
            aria-label={label + " " + item}
            aria-valuetext={format(value[i])}
            key={item}
            className="block size-5 rounded-full border-4 border-neon-cyan bg-surface-0 shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
        ))}
      </Slider.Root>
    </div>
  );
}
