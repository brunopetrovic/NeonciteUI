"use client";
import { useState } from "react";
import { FlaskConical } from "lucide-react";
import { NativeSelect } from "@/registry/ui/native-select";
import { Switch } from "@/registry/ui/switch";

const variants = [
  { name: "Control", people: 2280, converted: 274 },
  { name: "Short form", people: 2340, converted: 351 },
  { name: "Guided setup", people: 2200, converted: 332 },
];
export function ExperimentResults() {
  const [baseline, setBaseline] = useState(0);
  const [relative, setRelative] = useState(false);
  const base = variants[baseline].converted / variants[baseline].people;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <FlaskConical aria-hidden className="text-neon-yellow" />
            Signup test
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Demo · EXP-18
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="grid gap-2 text-xs text-muted-foreground">
            Compare against
            <NativeSelect value={baseline} onChange={(e) => setBaseline(+e.target.value)}>
              {variants.map((v, i) => (
                <option value={i} key={v.name}>
                  {v.name}
                </option>
              ))}
            </NativeSelect>
          </label>
          <label className="flex flex-wrap items-center gap-2">
            <Switch checked={relative} onCheckedChange={setRelative} />
            Relative lift
          </label>
        </div>
        <div className="grid gap-3 @2xl:grid-cols-3">
          {variants.map(({ name, people, converted }, i) => {
            const rate = converted / people;
            const delta = (100 * (rate - base)) / (relative ? base : 1);
            return (
              <article className="rounded-xl border border-hairline bg-surface-1 p-4" key={name}>
                <h3 className="text-base font-medium tracking-tight">{name}</h3>
                <p className="my-4 font-mono text-2xl">{(100 * rate).toFixed(2)}%</p>
                <div className="h-2 overflow-hidden rounded-full bg-surface-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan motion-safe:transition-[width]"
                    style={{ width: 100 * rate + "%" }}
                  />
                </div>
                <p className="my-3 text-xs text-muted-foreground">
                  {converted} / {people} converted
                </p>
                <p className={delta < 0 ? "text-neon-yellow" : "text-neon-cyan"}>
                  {baseline === i
                    ? "Baseline"
                    : (delta > 0 ? "+" : "") + delta.toFixed(2) + (relative ? "%" : " pp")}
                </p>
              </article>
            );
          })}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Observed rates only. Differences are shown in{" "}
          {relative ? "percent relative to the baseline" : "percentage points (pp)"}.
        </p>
      </div>
    </section>
  );
}
