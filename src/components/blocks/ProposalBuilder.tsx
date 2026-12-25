"use client";
import { useState } from "react";
import { ListChecks } from "lucide-react";
const services = [
  { label: "Workflow audit", days: 2, scope: "Inventory and friction map" },
  { label: "Interactive prototype", days: 5, scope: "Critical flows and keyboard states" },
  { label: "Handoff session", days: 1, scope: "Decision log and guided walkthrough" },
];
export function ProposalBuilder() {
  const [picked, setPicked] = useState([0, 1]);
  const [rate, setRate] = useState(600);
  const days = services.reduce((sum, s, i) => sum + (picked.includes(i) ? s.days : 0), 0);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Illustrative proposal · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Scope of work</h2>
          </div>
          <ListChecks className="text-neon-cyan" />
        </div>
        <div className="my-6 divide-y divide-hairline">
          {services.map((item, i) => (
            <label key={item.label} className="flex cursor-pointer items-center gap-4 py-4">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-neon-cyan focus-visible:outline-ring"
                checked={picked.includes(i)}
                onChange={(e) =>
                  setPicked(
                    e.target.checked ? [...picked, i] : picked.filter((index) => index !== i),
                  )
                }
              />
              <span className="flex-1">
                <strong>{item.label}</strong>
                <span className="text-xs text-muted-foreground mt-1 block">{item.scope}</span>
              </span>
              <span className="font-mono">{item.days}d</span>
            </label>
          ))}
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 grid gap-5 @lg:grid-cols-2">
          <label className="grid gap-2">
            Day rate · ${rate}
            <input
              type="range"
              aria-label="Day rate"
              aria-valuetext={`${rate} USD`}
              min={200}
              max={1500}
              step={50}
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
              className="w-full cursor-pointer accent-neon-cyan focus-visible:outline-ring"
            />
          </label>
          <div role="status" className="@lg:text-end">
            <p className="text-xs text-muted-foreground">{days} working days · Before tax</p>
            <p className="text-3xl tracking-tight text-neon-cyan tabular-nums">
              ${(days * rate).toLocaleString("en-US")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
