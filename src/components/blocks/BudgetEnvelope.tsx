"use client";
import { useState } from "react";
import { Wallet } from "lucide-react";
import { Button } from "@/registry/ui/button";
const allocations = ["Compute", "Storage", "Network"];
export function BudgetEnvelope() {
  const [amounts, setAmounts] = useState([220, 120, 60]);
  const [limit, setLimit] = useState(500);
  const total = amounts.reduce((a, b) => a + b, 0);
  const remaining = limit - total;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-6 @xl:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-hairline bg-linear-to-br from-neon-cyan/10 to-surface-0 p-5">
          <Wallet className="text-neon-cyan" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Budget demo · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Monthly envelope</h2>
          </div>
          <div role="status">
            <p
              className={`text-4xl font-semibold tracking-tight ${remaining < 0 ? "text-neon-yellow" : "text-neon-cyan"}`}
            >
              ${Math.abs(remaining)}
            </p>
            <p className="text-sm text-muted-foreground">
              {remaining < 0 ? "over budget" : "unallocated"}
            </p>
          </div>
          <label className="grid gap-2">
            Spending limit
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
              value={limit}
              onChange={(e) => setLimit(+e.target.value)}
            >
              {[300, 500, 800].map((v) => (
                <option key={v} value={v}>
                  ${v}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid content-center gap-6">
          {allocations.map((name, i) => (
            <label className="grid gap-3" key={name}>
              <span className="flex flex-wrap items-center justify-between gap-3">
                {name}
                <span className="font-mono">${amounts[i]}</span>
              </span>
              <input
                type="range"
                aria-label={name}
                aria-valuetext={`${amounts[i]} USD`}
                min={0}
                max={500}
                step={1}
                value={amounts[i]}
                className="w-full cursor-pointer accent-neon-cyan focus-visible:outline-ring"
                onChange={(e) => setAmounts(amounts.map((v, j) => (j === i ? +e.target.value : v)))}
              />
            </label>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <span>Allocated · ${total}</span>
            <Button
              type="button"
              size="sm"
              onClick={() =>
                setAmounts([
                  Math.floor(limit / 3),
                  Math.floor(limit / 3),
                  limit - 2 * Math.floor(limit / 3),
                ])
              }
            >
              Split evenly
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
