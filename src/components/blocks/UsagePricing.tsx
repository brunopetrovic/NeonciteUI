"use client";
import { useState } from "react";
import { Cpu, Gauge, Layers } from "lucide-react";
import { Slider } from "@/registry/ui/slider";
import { Badge } from "@/registry/ui/badge";

const tiers = [
  { name: "Shared", rate: 3, icon: Layers, description: "Short jobs and experiments" },
  { name: "Dedicated", rate: 8, icon: Cpu, description: "Steady background workers" },
  { name: "Accelerated", rate: 24, icon: Gauge, description: "Batch processing and inference" },
];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export function UsagePricing() {
  const [hours, setHours] = useState(240);
  const [tier, setTier] = useState(tiers[1]);
  const [reserved, setReserved] = useState(false);
  const fullPrice = (hours * tier.rate) / 100;
  const total = reserved ? fullPrice * 0.8 : fullPrice;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-foreground">
      <div className="grid @3xl:grid-cols-[1.4fr_1fr]">
        <div className="p-5 @lg:p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Compute estimator</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative rates · USD · Demo only</p>
          <div role="group" aria-label="Compute type" className="my-6 grid gap-2">
            {tiers.map((item) => (
              <button
                type="button"
                key={item.name}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-hairline bg-surface-2 p-3 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring"
                aria-pressed={tier === item}
                onClick={() => setTier(item)}
              >
                <item.icon className="text-neon-cyan" size={18} />
                <span className="flex-1 text-sm font-medium">
                  {item.name}
                  <span className="block text-xs font-normal text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <span className="font-mono text-xs">{money.format(item.rate / 100)}/h</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm">
            Monthly hours <span className="font-mono">{hours} h</span>
          </div>
          <Slider
            className="my-5"
            aria-label="Monthly hours"
            value={[hours]}
            min={0}
            step={10}
            max={720}
            onValueChange={([value]) => setHours(value)}
          />
        </div>
        <div className="flex flex-col justify-center gap-6 rounded-2xl border-hairline bg-gradient-to-b from-neon-cyan/10 to-surface-0 p-5 @lg:p-8 @3xl:border-s">
          <div
            role="group"
            aria-label="Billing mode"
            className="flex flex-wrap gap-1 rounded-xl border border-hairline bg-surface-0 p-1"
          >
            {["On demand", "Reserved"].map((mode, i) => (
              <button
                type="button"
                className="flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-surface-3 aria-pressed:text-foreground focus-visible:outline-ring"
                key={mode}
                aria-pressed={reserved === !!i}
                onClick={() => setReserved(!!i)}
              >
                {mode}
              </button>
            ))}
          </div>
          <div>
            <Badge variant="cyan">{tier.name}</Badge>
            <p
              className="my-3 text-[clamp(2rem,7cqw,4rem)] font-semibold tracking-[-.06em] tabular-nums"
              aria-live="polite"
            >
              {money.format(total)}
            </p>
            <p className="text-sm text-muted-foreground">Estimated monthly cost</p>
          </div>
          <dl className="grid gap-3 border-t border-hairline pt-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <dt>
                {hours} h × {money.format(tier.rate / 100)}
              </dt>
              <dd>{money.format(fullPrice)}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-neon-green">
              <dt>Reservation savings</dt>
              <dd>{money.format(fullPrice - total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
