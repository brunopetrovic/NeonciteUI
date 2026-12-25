"use client";
import { useState } from "react";
import { ChartPie } from "lucide-react";
import { Button } from "@/registry/ui/button";

const sources = [
  { name: "Direct", color: "var(--neon-cyan)", visits: 4520 },
  { name: "Search", color: "var(--neon-pink)", visits: 3840 },
  { name: "Social", color: "var(--neon-yellow)", visits: 1240 },
  { name: "Partners", color: "var(--neon-purple)", visits: 910 },
];
export function TrafficMix() {
  const [hidden, setHidden] = useState<string[]>([]);
  const visible = sources.filter((s) => !hidden.includes(s.name));
  const total = visible.reduce((sum, s) => sum + s.visits, 0);
  const stops = visible.map((s, i) => {
    const start = visible.slice(0, i).reduce((sum, v) => sum + v.visits, 0);
    return s.color + " " + (100 * start) / total + "% " + (100 * (start + s.visits)) / total + "%";
  });
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ChartPie className="text-neon-pink" aria-hidden />
            Traffic mix
          </h2>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setHidden([])}
            disabled={!hidden.length}
          >
            Show all
          </Button>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <div
            className="mx-auto aspect-square w-full max-w-56 rounded-full p-5"
            style={{
              background: total ? "conic-gradient(" + stops.join(",") + ")" : "var(--surface-2)",
            }}
          >
            <div
              role="status"
              className="grid h-full place-content-center rounded-full bg-surface-0 text-center"
            >
              <span className="font-mono text-xl tabular-nums">
                {total.toLocaleString("en-US")}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">Visits</span>
            </div>
          </div>
          <div className="space-y-2">
            {sources.map((s) => {
              const active = !hidden.includes(s.name);
              return (
                <button
                  type="button"
                  key={s.name}
                  aria-pressed={active}
                  onClick={() =>
                    setHidden(active ? [...hidden, s.name] : hidden.filter((h) => h !== s.name))
                  }
                  className="flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface-1 p-3 hover:border-neon-cyan"
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className="size-3 rounded-sm"
                      style={{ background: active ? s.color : "var(--muted-foreground)" }}
                    />
                    {s.name}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {s.visits} · {active ? ((100 * s.visits) / total).toFixed(1) + "%" : "Hidden"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Demo · Toggle sources to recalculate the visible share.
        </p>
      </div>
    </section>
  );
}
