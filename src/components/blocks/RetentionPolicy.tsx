"use client";
import { useState } from "react";
import { Archive } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Switch } from "@/registry/ui/switch";
const cohorts = [
  { age: 3, size: 28 },
  { age: 9, size: 32 },
  { age: 18, size: 24 },
  { age: 45, size: 16 },
  { age: 74, size: 12 },
  { age: 102, size: 8 },
];
export function RetentionPolicy() {
  const [days, setDays] = useState("30");
  const [hold, setHold] = useState(false);
  const kept = (age: number) => hold || age <= Number(days);
  const retained = cohorts.reduce((sum, c) => sum + (kept(c.age) ? c.size : 0), 0);
  const total = cohorts.reduce((sum, c) => sum + c.size, 0);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Storage simulation
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Log retention</h2>
          </div>
          <Archive className="text-neon-cyan" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 my-6">
          <SegmentedControl
            label="Retention period"
            disabled={hold}
            value={days}
            onValueChange={setDays}
            options={["7", "30", "90"].map((value) => ({ value, label: `${value} days` }))}
          />
          <label className="flex flex-wrap items-center gap-3">
            Legal hold
            <Switch checked={hold} onCheckedChange={setHold} />
          </label>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4">
          <p role="status" className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="text-lg text-neon-cyan">{retained} GB retained</span>
            <span>{total - retained} GB expire</span>
          </p>
          <ul className="flex justify-between gap-2">
            {cohorts.map((c) => (
              <li
                key={c.age}
                className="flex flex-1 flex-col items-center justify-end gap-2 font-mono text-xs"
              >
                <span>
                  {c.size}
                  <span className="sr-only"> GB {kept(c.age) ? "kept" : "expiring"}</span>
                </span>
                <div
                  className={`w-full rounded-t-sm ${kept(c.age) ? "bg-neon-cyan" : "bg-surface-3"}`}
                  style={{ height: c.size * 3 }}
                />
                <span className="text-muted-foreground">{c.age}d</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground mt-3">Size in GB by age in days</p>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          {hold
            ? "Legal hold overrides expiration. All sample logs are kept."
            : "Logs older than the selected period would expire."}{" "}
          No data is deleted.
        </p>
      </div>
    </section>
  );
}
