"use client";
import { useState } from "react";
import { Layers } from "lucide-react";
const bands = [
  { from: 0, to: 10, rate: 2 },
  { from: 10, to: 50, rate: 1.2 },
  { from: 50, to: 100, rate: 0.6 },
];
export function VolumeRates() {
  const [volume, setVolume] = useState(36);
  const lines = bands.map((b) => ({ ...b, units: Math.max(0, Math.min(volume, b.to) - b.from) }));
  const total = lines.reduce((sum, b) => sum + b.rate * b.units, 0);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Graduated pricing · Demo USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Event volume</h2>
          </div>
          <Layers className="text-neon-cyan" />
        </div>
        <label className="my-6 grid gap-3">
          <span className="flex flex-wrap items-center justify-between gap-3">
            Monthly events
            <strong className="font-mono">{(volume * 1000).toLocaleString("en-US")}</strong>
          </span>
          <input
            type="range"
            aria-label="Monthly events"
            aria-valuetext={`${(volume * 1000).toLocaleString("en-US")} events`}
            min={1}
            max={100}
            value={volume}
            onChange={(e) => setVolume(+e.target.value)}
            className="w-full cursor-pointer accent-neon-cyan focus-visible:outline-ring"
          />
        </label>
        <div className="grid gap-3 @xl:grid-cols-3">
          {lines.map((line) => (
            <div key={line.from} className="rounded-xl border border-hairline bg-surface-0 p-4">
              <p className="text-xs text-muted-foreground">
                {line.from}k–{line.to}k · ${line.rate.toFixed(2)}/k
              </p>
              <p className="my-3 text-lg">
                {line.units}k · ${(line.units * line.rate).toFixed(2)}
              </p>
              <div className="h-1 rounded bg-surface-3">
                <div
                  className="h-full rounded bg-neon-cyan"
                  style={{ width: `${(100 * line.units) / (line.to - line.from)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 mt-6"
          role="status"
        >
          <p className="text-sm text-muted-foreground">
            Blended rate · ${(total / volume).toFixed(2)}/k
          </p>
          <p className="text-xl font-medium">${total.toFixed(2)} / month</p>
        </div>
      </div>
    </section>
  );
}
