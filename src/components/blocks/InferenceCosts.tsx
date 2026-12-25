"use client";
import { useState } from "react";
import { Coins } from "lucide-react";
import { Slider } from "@/registry/ui/slider";

const rates = [
  { label: "Light", input: 0.15, output: 0.6 },
  { label: "Pro", input: 2.5, output: 10 },
];
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
export function InferenceCosts() {
  const [requests, setRequests] = useState(2500);
  const [input, setInput] = useState(1200);
  const [output, setOutput] = useState(400);
  const controls = [
    { label: "Requests per day", value: requests, set: setRequests, max: 10000 },
    { label: "Input tokens", value: input, set: setInput, max: 8000 },
    { label: "Output tokens", value: output, set: setOutput, max: 4000 },
  ];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Coins aria-hidden className="text-neon-yellow" />
            Inference costs
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            30 days · demo rates
          </span>
        </div>
        <div className="grid gap-5 @2xl:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8 py-3">
            {controls.map(({ label, value, set, max }) => (
              <div key={label} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span>{label}</span>
                  <code>{value}</code>
                </div>
                <Slider
                  aria-label={label}
                  min={100}
                  max={max}
                  step={100}
                  value={[value]}
                  onValueChange={([n]) => set(n)}
                />
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {rates.map((r) => {
              const prompt = r.input * input;
              const reply = r.output * output;
              return (
                <div className="rounded-xl border border-hairline bg-surface-1 p-4" key={r.label}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-wide text-neon-cyan">
                      {r.label}
                    </span>
                    <span className="font-mono text-xl tabular-nums">
                      {money((30 * requests * (prompt + reply)) / 1e6)}
                    </span>
                  </div>
                  <div className="my-3 h-2 overflow-hidden rounded-full bg-neon-pink" aria-hidden>
                    <div
                      className="h-full bg-neon-cyan"
                      style={{ width: (100 * prompt) / (prompt + reply) + "%" }}
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <span className="text-neon-cyan">In {money(r.input)}</span> ·{" "}
                    <span className="text-neon-pink">Out {money(r.output)}</span> per 1M
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
