"use client";
import { useState } from "react";
import { AudioWaveform, RotateCcw } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
export function WaveformHero() {
  const [frequency, setFrequency] = useState(3);
  const [shape, setShape] = useState("Sine");
  // Draw one 100-unit period. Scaling its repetitions avoids resampling hundreds
  // of points for each line on every slider event.
  const cycle =
    shape === "Sine"
      ? "c8.33 -36.65 16.67 -70 25 -70s16.67 33.35 25 70s16.67 70 25 70s16.67 -33.35 25 -70"
      : shape === "Triangle"
        ? "l25 -70 50 140 25 -70"
        : "v-70h50v140h50v-70";
  const path = "M0 0" + cycle.repeat(frequency);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <div className="bg-linear-to-b from-neon-cyan/10 to-surface-0 px-5 pt-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan inline-flex items-center gap-2">
          <AudioWaveform />
          Oscillator lab · Interactive demo
        </p>
        <h2 className="text-[clamp(2rem,7cqw,5rem)] font-semibold tracking-[-.055em] leading-none mx-auto my-6 max-w-3xl">
          See the shape
          <br />
          of a signal.
        </h2>
        <p className="text-sm text-muted-foreground">
          Change the waveform and tune one second of output.
        </p>
        <svg
          viewBox="0 0 720 200"
          role="img"
          aria-label={`${shape} wave at ${frequency} hertz`}
          className="mt-4 w-full text-neon-cyan"
        >
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M${i * 60} 0v200`} stroke="currentColor" opacity=".12" />
          ))}
          <path d="M0 100H720" stroke="currentColor" opacity=".45" strokeDasharray="3 4" />
          {[0.4, 0.7, 1].map((scale) => (
            <path
              key={scale}
              d={path}
              transform={`translate(0 100) scale(${7.2 / frequency} ${scale})`}
              vectorEffect="non-scaling-stroke"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              opacity={scale ** 3}
            />
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline p-5">
        <SegmentedControl
          label="Waveform"
          value={shape}
          onValueChange={setShape}
          options={["Sine", "Triangle", "Pulse"].map((value) => ({ value, label: value }))}
        />
        <label className="flex flex-wrap items-center gap-3">
          Frequency{" "}
          <input
            type="range"
            aria-label="Frequency"
            aria-valuetext={`${frequency} Hz`}
            min={1}
            max={10}
            value={frequency}
            onChange={(e) => setFrequency(+e.target.value)}
            className="w-28 accent-neon-cyan"
          />{" "}
          <span className="font-mono">{frequency} Hz</span>
        </label>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShape("Sine");
            setFrequency(3);
          }}
        >
          <RotateCcw />
          Reset
        </Button>
      </div>
    </section>
  );
}
