"use client";
import { useState } from "react";
import { Check, Layers, Boxes, Network } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
const tiers = [
  {
    name: "Starter",
    price: 0,
    icon: Layers,
    description: "A sandbox for individual work",
    features: ["3 projects", "Basic analytics", "One editor"],
  },
  {
    name: "Team",
    price: 29,
    icon: Boxes,
    description: "Shared work across a small team",
    features: ["24 projects", "Team roles", "Activity history"],
  },
  {
    name: "Scale",
    price: 99,
    icon: Network,
    description: "Multiple production environments",
    features: ["80 projects", "Custom retention", "Routing rules"],
  },
];
export function PricingThreeTiers() {
  const [selected, setSelected] = useState(tiers[1]);
  const [annual, setAnnual] = useState(false);
  return (
    <section className="@container text-sm text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Sample pricing · USD
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Workspace plans</h2>
        </div>
        <label className="flex flex-wrap items-center gap-3">
          Annual · 2 months off
          <Switch checked={annual} onCheckedChange={setAnnual} />
        </label>
      </header>
      <div className="grid gap-4 @3xl:grid-cols-3">
        {tiers.map((tier) => {
          const active = tier === selected;
          return (
            <article
              key={tier.name}
              className={`flex flex-col gap-5 rounded-2xl border bg-linear-to-b from-surface-2 to-surface-1 p-5 ${active ? "border-neon-pink/60 shadow-[var(--glow-pink)]" : "border-hairline"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-medium">{tier.name}</h3>
                <tier.icon
                  size={20}
                  className={active ? "text-neon-pink" : "text-muted-foreground"}
                />
              </div>
              <p className="text-sm text-muted-foreground min-h-10">{tier.description}</p>
              <p>
                <strong className="text-4xl font-semibold tracking-tight tabular-nums">
                  ${tier.price * (annual ? 10 : 1)}
                </strong>
                <span className="text-sm text-muted-foreground">
                  {" "}
                  / {annual ? "year" : "month"}
                </span>
              </p>
              <ul className="border-t border-hairline pt-4 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check size={16} className="shrink-0 text-neon-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                type="button"
                aria-label={`Choose ${tier.name}`}
                aria-pressed={active}
                variant={active ? "primary" : "outline"}
                onClick={() => setSelected(tier)}
              >
                {active ? (
                  <>
                    <Check />
                    Selected
                  </>
                ) : (
                  "Choose plan"
                )}
              </Button>
            </article>
          );
        })}
      </div>
      <p role="status" className="rounded-xl border border-hairline bg-surface-0 p-4 mt-5">
        {selected.name} · ${selected.price * (annual ? 10 : 1)} {annual ? "yearly" : "monthly"} · $
        {selected.price * (annual ? 10 : 12)} over 12 months. Preview only.
      </p>
    </section>
  );
}
