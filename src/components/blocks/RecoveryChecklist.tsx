"use client";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/registry/ui/button";
const actions = [
  ["Confirm a backup address", "Use an email account independent of your main identity provider."],
  [
    "Store recovery codes",
    "Keep codes offline in a secure place. Never paste them into this checklist.",
  ],
  [
    "Practice the recovery path",
    "Locate the recovery page from a signed-out browser and review its requirements.",
  ],
  ["Review trusted devices", "Check the device list and remove sessions you no longer recognize."],
];
export function RecoveryChecklist() {
  const [done, setDone] = useState<number[]>([]);
  const percent = (done.length / actions.length) * 100;
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid items-center gap-7 @2xl:grid-cols-[1fr_1.6fr]">
        <div>
          <div className="relative mb-5 size-28">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
              <circle cx={50} cy={50} r={44} fill="none" stroke="var(--hairline)" strokeWidth={6} />
              <circle
                cx={50}
                cy={50}
                r={44}
                fill="none"
                pathLength={100}
                stroke="var(--neon-cyan)"
                strokeWidth={6}
                strokeDasharray={`${percent} 100`}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <ShieldCheck size={36} className="text-neon-cyan" />
            </div>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Local checklist
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Recovery plan</h2>
          <p className="text-sm text-muted-foreground my-3" role="status">
            {done.length} of {actions.length} reviewed
          </p>
          <Button type="button" size="sm" disabled={!done.length} onClick={() => setDone([])}>
            Reset review
          </Button>
        </div>
        <div className="divide-y divide-hairline">
          {actions.map(([title, text], i) => (
            <label key={title} className="flex cursor-pointer items-start gap-3 py-4">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-neon-cyan focus-visible:outline-ring mt-1"
                checked={done.includes(i)}
                onChange={(e) =>
                  setDone(e.target.checked ? [...done, i] : done.filter((j) => j !== i))
                }
              />
              <span>
                <strong>{title}</strong>
                <span className="text-sm text-muted-foreground mt-1 block">{text}</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
