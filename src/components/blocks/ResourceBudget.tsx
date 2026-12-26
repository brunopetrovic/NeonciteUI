"use client";
import { useState } from "react";
import { Cpu } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Slider } from "@/registry/ui/slider";

const workloads = ["API", "Jobs", "Search"];
const limit = 32;
export function ResourceBudget() {
  const [cores, setCores] = useState([8, 12, 4]);
  const used = cores.reduce((a, b) => a + b, 0);
  const free = limit - used;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Cpu aria-hidden className="text-neon-yellow" />
            Compute allocation
          </h2>
          <Button type="button" size="sm" onClick={() => setCores([8, 8, 8])}>
            Balance
          </Button>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <div className="rounded-xl border border-hairline bg-surface-1 p-4">
            <div className="grid grid-cols-8 gap-1" aria-hidden>
              {Array.from({ length: limit }, (_, i) => (
                <span
                  key={i}
                  className={
                    "aspect-square rounded-sm " +
                    (i < cores[0]
                      ? "bg-neon-cyan"
                      : i < cores[0] + cores[1]
                        ? "bg-neon-pink"
                        : i < used
                          ? "bg-neon-yellow"
                          : "bg-surface-3")
                  }
                />
              ))}
            </div>
            <p className="mt-4 font-mono text-lg" role="status">
              {free} / {limit} free
            </p>
          </div>
          <div className="space-y-7">
            {workloads.map((w, i) => (
              <div key={w} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex flex-wrap items-center gap-2">
                    <span
                      className={
                        "size-2 rounded-full " +
                        ["bg-neon-cyan", "bg-neon-pink", "bg-neon-yellow"][i]
                      }
                    />
                    {w}
                  </span>
                  <code>{cores[i]} vCPU</code>
                </div>
                <Slider
                  aria-label={w + " cores"}
                  min={1}
                  max={limit - 2}
                  value={[cores[i]]}
                  onValueChange={([v]) =>
                    setCores(cores.map((n, j) => (i === j ? Math.min(v, n + free) : n)))
                  }
                />
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Capacity planner · Each workload keeps one core. Reduce a share to free more capacity.
        </p>
      </div>
    </section>
  );
}
