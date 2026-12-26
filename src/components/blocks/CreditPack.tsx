"use client";
import { useState } from "react";
import { Coins } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const bundles = [
  { credits: 100, price: 8 },
  { credits: 300, price: 21 },
  { credits: 800, price: 48 },
];
export function CreditPack() {
  const [pack, setPack] = useState(bundles[1]);
  const [job, setJob] = useState("Preview");
  const cost = job === "Preview" ? 3 : 12;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Illustrative rates · USD
        </p>
        <h2 className="text-2xl font-semibold tracking-tight mt-1">How many renders?</h2>
        <div className="my-5 grid gap-3 @lg:grid-cols-3">
          {bundles.map((b, i) => (
            <button
              type="button"
              className="rounded-xl border border-hairline bg-surface-2 p-4 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring"
              key={b.credits}
              aria-pressed={b === pack}
              onClick={() => setPack(b)}
            >
              <span className="mb-5 flex text-neon-yellow">
                {Array.from({ length: i + 1 }, (_, j) => (
                  <Coins key={j} className="rounded-full bg-surface-2 not-first:-ms-2" />
                ))}
              </span>
              <span className="block text-lg">{b.credits} credits</span>
              <span className="text-sm text-muted-foreground">
                ${b.price} · {((b.price * 100) / b.credits).toFixed(0)}¢ each
              </span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-0 p-4">
          <SegmentedControl
            label="Render mode"
            value={job}
            onValueChange={setJob}
            options={["Preview", "Final"].map((value) => ({ value, label: value }))}
          />
          <div role="status" className="text-start">
            <p className="text-lg font-medium">{Math.floor(pack.credits / cost)} renders</p>
            <p className="text-xs text-muted-foreground">
              {cost} credits per render · {pack.credits % cost} left over
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
