"use client";
import { useState } from "react";
import { Route, Check } from "lucide-react";
import { Slider } from "@/registry/ui/slider";

const models = [
  { name: "Flash", ms: 180, quality: 76, cost: 0.12 },
  { name: "Vector", ms: 540, quality: 89, cost: 0.45 },
  { name: "Deep", ms: 1600, quality: 95, cost: 1.75 },
];
export function ModelRouter() {
  const [latency, setLatency] = useState(800);
  const [quality, setQuality] = useState(85);
  const eligible = (m: (typeof models)[number]) => m.ms <= latency && m.quality >= quality;
  const pick = models.find(eligible);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Route className="text-neon-cyan" aria-hidden />
            Model router
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Synthetic benchmarks
          </span>
        </div>
        <div className="grid gap-5 @2xl:grid-cols-2">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              Latency ceiling
              <span className="font-mono text-xs tracking-wide text-neon-cyan">{latency} ms</span>
            </div>
            <Slider
              aria-label="Latency ceiling"
              value={[latency]}
              onValueChange={([v]) => setLatency(v)}
              min={100}
              max={2000}
              step={20}
            />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              Minimum score
              <span className="font-mono text-xs tracking-wide text-neon-cyan">
                {quality} / 100
              </span>
            </div>
            <Slider
              aria-label="Minimum score"
              value={[quality]}
              onValueChange={([v]) => setQuality(v)}
              min={60}
              max={100}
            />
          </div>
        </div>
        <div className="grid gap-3 pt-2 @2xl:grid-cols-3">
          {models.map((m) => (
            <article
              key={m.name}
              className={
                "space-y-3 rounded-xl border p-4 " +
                (pick === m ? "border-neon-cyan bg-neon-cyan/10" : "border-hairline bg-surface-1")
              }
            >
              <h3 className="flex flex-wrap items-center justify-between gap-3">
                {m.name}
                {pick === m && <Check aria-hidden className="text-neon-cyan" size={18} />}
              </h3>
              <p className="font-mono text-xl tabular-nums">
                ${m.cost.toFixed(2)}{" "}
                <span className="text-xs leading-relaxed text-muted-foreground">/ 1M</span>
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {m.ms} ms · {m.quality} pts
              </p>
              <div className="h-2 overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan motion-safe:transition-[width]"
                  style={{ width: m.quality + "%" }}
                />
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {eligible(m) ? "Eligible" : m.ms > latency ? "Too slow" : "Below score"}
              </p>
            </article>
          ))}
        </div>
        <p className="font-mono text-xs tracking-wide text-neon-cyan" role="status">
          {pick ? "Lowest eligible token cost · " + pick.name : "No model meets both limits."}
        </p>
      </div>
    </section>
  );
}
