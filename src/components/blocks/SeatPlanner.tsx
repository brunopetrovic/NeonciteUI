"use client";
import { useState } from "react";
import { Users, Minus, Plus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
const roles = [
  { name: "Editors", rate: 18, detail: "Create and publish" },
  { name: "Reviewers", rate: 6, detail: "Inspect and comment" },
];
export function SeatPlanner() {
  const [counts, setCounts] = useState([4, 8]);
  const [annual, setAnnual] = useState(false);
  const monthly = roles.reduce((sum, r, i) => sum + r.rate * counts[i], 0);
  function adjust(index: number, delta: number) {
    setCounts((prev) => prev.map((count, i) => (index === i ? count + delta : count)));
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Seat calculator · Demo rates
          </p>
          <h2 className="text-2xl font-semibold tracking-tight mb-5">Who needs access?</h2>
          {roles.map((r, i) => (
            <div
              key={r.name}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 mb-4"
            >
              <div>
                <h3>
                  {r.name} · ${r.rate}/mo
                </h3>
                <span className="text-xs text-muted-foreground">{r.detail}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  size="sm"
                  aria-label={`Remove one of ${r.name}`}
                  disabled={!counts[i]}
                  onClick={() => adjust(i, -1)}
                >
                  <Minus />
                </Button>
                <span className="min-w-6 text-center font-mono">{counts[i]}</span>
                <Button
                  type="button"
                  size="sm"
                  aria-label={`Add one of ${r.name}`}
                  disabled={counts[i] === 99}
                  onClick={() => adjust(i, 1)}
                >
                  <Plus />
                </Button>
              </div>
            </div>
          ))}
          <label className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            Annual billing · 2 months off
            <Switch checked={annual} onCheckedChange={setAnnual} />
          </label>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 flex flex-col justify-between gap-6">
          <Users className="text-neon-cyan" />
          <div role="status">
            <p className="text-sm text-muted-foreground">{counts[0] + counts[1]} seats · USD</p>
            <p className="my-1 text-4xl font-semibold tracking-tight tabular-nums">
              ${(monthly * (annual ? 10 : 1)).toLocaleString("en-US")}
            </p>
            <p className="text-xs text-muted-foreground">
              {annual ? `Per year · $${monthly * 2} saved` : "Per month"}
            </p>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full bg-surface-3" aria-hidden="true">
            {counts.map((count, i) => (
              <span
                key={i}
                style={{ flex: count }}
                className={i ? "bg-neon-pink" : "bg-neon-cyan"}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Editors <span className="text-neon-cyan">{counts[0]}</span> · Reviewers{" "}
            <span className="text-neon-pink">{counts[1]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
