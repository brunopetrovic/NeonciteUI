"use client";
import { useState } from "react";
import { Siren, CheckCircle2, CircleDashed } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
import { CopyButton } from "@/registry/ui/copy-button";

const stages = [
  { name: "Detected", time: "11:06", detail: "The media queue crossed 4,000 pending uploads." },
  {
    name: "Identified",
    time: "11:12",
    detail: "Two workers are waiting for an unavailable storage mount.",
  },
  {
    name: "Mitigated",
    time: "11:24",
    detail: "Healthy workers cleared the queue after traffic shifted.",
  },
  {
    name: "Resolved",
    time: "11:44",
    detail: "No delayed uploads during the 20-minute observation period.",
  },
];
export function IncidentTimeline() {
  const [step, setStep] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const stage = stages[step];
  const summary = stages
    .slice(0, step + 1)
    .map((s) => s.time + " UTC · " + s.name + " — " + s.detail)
    .join("\n");
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            <Siren aria-hidden size={16} />
            INC-042 · Drill
          </span>
          <CopyButton value={summary} idleLabel="Copy log" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">Delayed uploads</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-wide text-neon-cyan" role="status">
            {stage.name} · {stage.time} UTC
          </span>
          <label className="flex flex-wrap items-center gap-2">
            <Switch checked={expanded} onCheckedChange={setExpanded} />
            Show history
          </label>
        </div>
        <ol>
          {stages.map((s, i) => (
            <li className="flex items-start gap-4" key={s.name}>
              <div className="relative pt-1">
                {i <= step ? (
                  <CheckCircle2 className="text-neon-cyan" aria-hidden size={18} />
                ) : (
                  <CircleDashed aria-hidden className="text-muted-foreground" size={18} />
                )}
              </div>
              <div className="min-w-0 flex-1 border-s border-hairline ps-4 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong>{s.name}</strong>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {i <= step ? s.time + " UTC" : "Pending"}
                  </span>
                </div>
                {(i === step || (expanded && i < step)) && (
                  <p className="mt-2 text-sm text-muted-foreground">{s.detail}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="button" size="sm" onClick={() => setStep(0)}>
            Restart
          </Button>
          <Button
            type="button"
            size="sm"
            variant="neon"
            disabled={step === stages.length - 1}
            onClick={() => setStep(step + 1)}
          >
            Advance drill
          </Button>
        </div>
      </div>
    </section>
  );
}
