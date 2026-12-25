"use client";
import { useState } from "react";
import { Box, Truck, Plane } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const methods = [
  { name: "Ground", days: "3–5 days", icon: Truck, base: 4, rate: 1.6 },
  { name: "Express", days: "1–2 days", icon: Plane, base: 10, rate: 3.4 },
];
export function ShippingQuote() {
  const [weight, setWeight] = useState(2);
  const [zone, setZone] = useState("Local");
  const [method, setMethod] = useState(methods[0]);
  const factor = zone === "Local" ? 1 : 1.8;
  const price = (m: typeof method) => (m.base + m.rate * Math.ceil(weight) * factor).toFixed(2);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Shipping simulator · USD
        </p>
        <h2 className="text-2xl font-semibold tracking-tight mb-6">Compare delivery costs</h2>
        <div className="grid gap-4 @2xl:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-surface-0 p-4 grid gap-5">
            <div className="grid h-32 place-items-center">
              <Box strokeWidth={1} size={50 + weight * 4} className="text-neon-cyan" />
            </div>
            <label className="grid gap-3">
              <span className="flex flex-wrap items-center justify-between gap-3">
                Parcel weight <span className="font-mono">{weight.toFixed(1)} kg</span>
              </span>
              <input
                type="range"
                aria-label="Parcel weight"
                aria-valuetext={`${weight.toFixed(1)} kg`}
                min={0.5}
                max={18}
                step={0.5}
                className="w-full cursor-pointer accent-neon-cyan focus-visible:outline-ring"
                value={weight}
                onChange={(e) => setWeight(+e.target.value)}
              />
            </label>
            <SegmentedControl
              label="Delivery zone"
              value={zone}
              onValueChange={setZone}
              options={["Local", "Regional"].map((value) => ({ value, label: value }))}
            />
          </div>
          <div className="grid gap-3">
            {methods.map((m) => (
              <button
                type="button"
                key={m.name}
                className="rounded-xl border border-hairline bg-surface-2 p-4 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring"
                aria-pressed={method === m}
                onClick={() => setMethod(m)}
              >
                <m.icon className="mb-4 text-neon-cyan" />
                <span className="flex flex-wrap items-center justify-between gap-3">
                  <strong>{m.name}</strong>
                  <span className="font-mono">${price(m)}</span>
                </span>
                <span className="text-xs text-muted-foreground">{m.days}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
          <p className="text-xs text-muted-foreground">Sample rates round up to the nearest kg.</p>
          <span role="status">
            {method.name} · ${price(method)}
          </span>
        </div>
      </div>
    </section>
  );
}
