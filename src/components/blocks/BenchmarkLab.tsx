"use client";
import { useState } from "react";
import { Gauge } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const samples = [
  { label: "Cold start", before: [410, 622], after: [244, 462] },
  { label: "Routing", before: [67, 98], after: [41, 78] },
  { label: "Rendering", before: [182, 274], after: [151, 182] },
];
export function BenchmarkLab() {
  const [metric, setMetric] = useState("Median");
  const index = metric === "Median" ? 0 : 1;
  const max = Math.max(...samples.map((s) => s.before[index]));
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan flex items-center gap-2">
              <Gauge size={16} />
              Synthetic data
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Replay benchmark</h2>
          </div>
          <SegmentedControl
            label="Statistic"
            value={metric}
            onValueChange={setMetric}
            options={["Median", "P95"].map((value) => ({ value, label: value }))}
          />
        </div>
        <p className="flex flex-wrap items-center gap-3 mb-5 text-xs">
          <span className="size-3 rounded-sm bg-muted-foreground" />
          Baseline
          <span className="size-3 rounded-sm bg-neon-cyan" />
          Candidate
        </p>
        <div aria-live="polite">
          {samples.map((s) => (
            <div key={s.label} className="border-t border-hairline pt-4 mt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <h3>{s.label}</h3>
                <span className="font-mono text-neon-cyan">
                  {Math.round(100 * (1 - s.after[index] / s.before[index]))}% less time
                </span>
              </div>
              {[s.before, s.after].map((values, i) => (
                <div
                  key={i}
                  className="mt-1 grid grid-cols-[1fr_5rem] items-center gap-3 text-end font-mono text-xs"
                >
                  <div className="h-3 rounded-sm bg-surface-2">
                    <div
                      className={`h-full rounded-sm motion-safe:transition-[width] ${i ? "bg-neon-cyan" : "bg-muted-foreground"}`}
                      style={{ width: `${(100 * values[index]) / max}%` }}
                    />
                  </div>
                  <span>
                    <span className="sr-only">{i ? "Candidate" : "Baseline"} </span>
                    {values[index]} ms
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-6">
          All bars use the same scale. Shorter is faster. These values illustrate a comparison
          layout.
        </p>
      </div>
    </section>
  );
}
