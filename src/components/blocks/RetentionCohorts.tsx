"use client";
import { useState } from "react";
import { Grid2X2 } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const cohorts = [
  { label: "Jan", size: 320, counts: [320, 207, 168, 152, 145] },
  { label: "Feb", size: 404, counts: [404, 251, 210, 198] },
  { label: "Mar", size: 380, counts: [380, 282, 231] },
  { label: "Apr", size: 510, counts: [510, 415] },
  { label: "May", size: 426, counts: [426] },
];
export function RetentionCohorts() {
  const [mode, setMode] = useState("Rate");
  const [[row, col], setCell] = useState([2, 1]);
  const selected = cohorts[row];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Grid2X2 aria-hidden className="text-neon-cyan" />
            Monthly retention
          </h2>
          <SegmentedControl
            options={["Rate", "Users"].map((value) => ({ value, label: value }))}
            label="Display"
            value={mode}
            onValueChange={setMode}
          />
        </div>
        <div className="grid grid-cols-6 items-center gap-1 text-center font-mono text-[11px] @lg:gap-2 @lg:text-sm">
          <span className="text-muted-foreground">Join</span>
          {cohorts.map((c, i) => (
            <span key={c.label} className="text-muted-foreground">
              M{i}
            </span>
          ))}
          {cohorts.map((c, i) => (
            <div className="contents" key={c.label}>
              <span>{c.label}</span>
              {cohorts.map((_, j) => {
                const count = c.counts[j];
                if (count === undefined)
                  return (
                    <span key={j} className="text-muted-foreground">
                      —
                    </span>
                  );
                const rate = Math.round((count * 100) / c.size);
                return (
                  <button
                    type="button"
                    key={j}
                    style={{
                      background:
                        "color-mix(in srgb, var(--neon-cyan) " +
                        Math.max(4, (rate - 35) * 0.35) +
                        "%, var(--surface-1))",
                    }}
                    className="h-12 rounded-lg border border-transparent hover:border-foreground aria-pressed:border-neon-cyan"
                    aria-label={c.label + " month " + j + ", " + count + " users, " + rate + "%"}
                    aria-pressed={row === i && col === j}
                    onClick={() => setCell([i, j])}
                  >
                    {mode === "Rate" ? rate + "%" : count}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div
          role="status"
          className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            {selected.label} · Month {col}
          </p>
          <p className="mt-2 text-lg">
            {selected.counts[col]} of {selected.size} users active
          </p>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Sample cohorts · Dashes mark months without data.
        </p>
      </div>
    </section>
  );
}
