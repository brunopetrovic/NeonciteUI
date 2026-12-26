"use client";
import { useState } from "react";
import { ListFilter } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const channels = {
  Organic: [8240, 4620, 2300, 948],
  Referral: [3420, 2640, 1520, 996],
  Paid: [6230, 2710, 1150, 405],
};
const steps = ["Visited", "Signed up", "Activated", "Upgraded"];
export function ConversionFunnel() {
  const [channel, setChannel] = useState("Organic");
  const [step, setStep] = useState(1);
  const values = channels[channel as keyof typeof channels];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ListFilter className="text-neon-pink" aria-hidden />
            Acquisition funnel
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            30 days · demo
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs leading-relaxed text-muted-foreground">Visit to upgrade</p>
            <p className="font-mono text-3xl tracking-tight tabular-nums">
              {((values[3] * 100) / values[0]).toFixed(1)}%
            </p>
          </div>
          <SegmentedControl
            label="Channel"
            options={Object.keys(channels).map((value) => ({ value, label: value }))}
            value={channel}
            onValueChange={setChannel}
          />
        </div>
        <div className="space-y-1">
          {steps.map((s, i) => (
            <button
              type="button"
              key={s}
              onClick={() => setStep(i)}
              aria-pressed={i === step}
              className="relative grid w-full grid-cols-2 overflow-hidden rounded-lg border border-transparent bg-surface-1 p-4 text-start hover:bg-surface-2 aria-pressed:border-neon-cyan"
            >
              <span
                className="absolute inset-y-0 start-0 bg-gradient-to-r from-neon-purple/15 to-neon-cyan/20 motion-safe:transition-[width]"
                style={{ width: (values[i] * 100) / values[0] + "%" }}
              />
              <span className="relative">
                {i + 1}. {s}
              </span>
              <span className="relative text-end font-mono">
                {values[i].toLocaleString("en-US")}
              </span>
            </button>
          ))}
        </div>
        <p role="status" className="text-xs leading-relaxed text-muted-foreground">
          {step
            ? steps[step] +
              " · " +
              ((values[step] * 100) / values[step - 1]).toFixed(1) +
              "% continued, " +
              (values[step - 1] - values[step]) +
              " dropped off."
            : "Visited · All entrants in this channel."}
        </p>
      </div>
    </section>
  );
}
