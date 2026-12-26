"use client";
import { useState } from "react";
import { ChartNoAxesColumnIncreasing } from "lucide-react";
import { NativeSelect } from "@/registry/ui/native-select";

const series = [
  { month: "March", open: 14200, newSales: 5200, expansion: 2100, churn: -3200 },
  { month: "April", open: 18300, newSales: 4200, expansion: 1200, churn: -4700 },
  { month: "May", open: 19000, newSales: 2800, expansion: 1600, churn: -6200 },
];
const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export function RevenueBridge() {
  const [month, setMonth] = useState("April");
  const item = series.find((s) => s.month === month) ?? series[0];
  const { open, newSales, expansion, churn } = item;
  const peak = open + newSales + expansion;
  const end = peak + churn;
  const bars = [
    { label: "Start", value: open, offset: 0 },
    { label: "New", value: newSales, offset: open },
    { label: "Upsell", value: expansion, offset: open + newSales },
    { label: "Lost", value: churn, offset: end },
    { label: "End", value: end, offset: 0 },
  ];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ChartNoAxesColumnIncreasing aria-hidden className="text-neon-green" />
            Revenue bridge
          </h2>
          <NativeSelect
            aria-label="Reporting month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            {series.map((s) => (
              <option key={s.month}>{s.month}</option>
            ))}
          </NativeSelect>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-3xl tracking-tight tabular-nums">{usd(end)}</span>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Net {usd(end - open)}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1 text-center text-[10px] @lg:gap-4 @lg:text-sm">
          {bars.map(({ label, value, offset }) => (
            <div key={label}>
              <div className="relative mb-3 h-44 rounded-lg bg-surface-1">
                <div
                  className={
                    "absolute inset-x-1 rounded-sm " +
                    (!offset ? "bg-neon-cyan" : value < 0 ? "bg-neon-pink" : "bg-neon-green")
                  }
                  style={{
                    height: (Math.abs(value) * 100) / peak + "%",
                    bottom: (offset * 100) / peak + "%",
                  }}
                />
              </div>
              <p className="text-muted-foreground">{label}</p>
              <p className="mt-1 tabular-nums">{usd(value)}</p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Illustrative monthly recurring revenue · USD
        </p>
      </div>
    </section>
  );
}
