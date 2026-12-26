"use client";
import { useState } from "react";
import { Activity } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { KpiCard } from "@/registry/ui/kpi-card";
const samples = [
  { period: "1h", requests: "14.2K", latency: "84 ms", errors: "0.02%", uptime: "99.98%" },
  { period: "24h", requests: "326K", latency: "97 ms", errors: "0.04%", uptime: "99.96%" },
  { period: "7d", requests: "2.3M", latency: "91 ms", errors: "0.03%", uptime: "99.99%" },
];
export function StatsStrip() {
  const [period, setPeriod] = useState("1h");
  const sample = samples.find((item) => item.period === period)!;
  return (
    <section className="@container text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="flex flex-wrap items-center gap-3 text-base font-semibold">
          <Activity size={18} className="text-neon-cyan" />
          Edge traffic{" "}
          <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
            Demo
          </span>
        </h2>
        <SegmentedControl
          label="Measurement window"
          value={period}
          onValueChange={setPeriod}
          options={samples.map((s) => ({ value: s.period, label: s.period }))}
        />
      </div>
      <div aria-live="polite" className="grid gap-3 @sm:grid-cols-2 @3xl:grid-cols-4">
        <KpiCard label="Requests" value={sample.requests} accent="green" />
        <KpiCard label="P95 latency" value={sample.latency} accent="cyan" />
        <KpiCard label="Errors" value={sample.errors} accent="yellow" />
        <KpiCard label="Uptime" value={sample.uptime} accent="pink" />
      </div>
    </section>
  );
}
