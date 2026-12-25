"use client";
import { useState } from "react";
import { Flag, Undo } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
import { Slider } from "@/registry/ui/slider";

const accounts = Array.from({ length: 100 }, (_, i) => (i * 37 + 13) % 100);
export function FeatureRollout() {
  const [percentage, setPercentage] = useState(20);
  const [enabled, setEnabled] = useState(true);
  const [applied, setApplied] = useState(10);
  const pending = enabled ? percentage : 0;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Flag aria-hidden className="text-neon-pink" />
            Feature rollout
          </h2>
          <label className="flex flex-wrap items-center gap-2">
            <Switch checked={enabled} onCheckedChange={setEnabled} />
            Enabled
          </label>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <div
            className="grid grid-cols-10 gap-1 rounded-xl border border-hairline bg-surface-1 p-4"
            aria-hidden
          >
            {accounts.map((n) => (
              <span
                key={n}
                className={
                  "aspect-square rounded-full " +
                  (n < Math.min(pending, applied)
                    ? "bg-neon-cyan"
                    : n < pending
                      ? "bg-neon-green"
                      : n < applied
                        ? "bg-neon-pink"
                        : "bg-surface-3")
                }
              />
            ))}
          </div>
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
              Demo / editor.v2
            </p>
            <p className="font-mono text-3xl tracking-tight tabular-nums">{pending}%</p>
            <Slider
              disabled={!enabled}
              aria-label="Exposure"
              value={[percentage]}
              onValueChange={([n]) => setPercentage(n)}
            />
            <div className="flex flex-wrap items-center gap-2">
              {[5, 25, 50, 100].map((p) => (
                <button
                  type="button"
                  key={p}
                  className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
                  aria-pressed={p === pending}
                  onClick={() => {
                    setPercentage(p);
                    setEnabled(true);
                  }}
                >
                  {p}%
                </button>
              ))}
            </div>
            <p role="status" className="text-xs leading-relaxed text-muted-foreground">
              {applied} active · {Math.max(0, pending - applied)} added ·{" "}
              {Math.max(0, applied - pending)} removed
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setPercentage(applied);
              setEnabled(!!applied);
            }}
          >
            <Undo />
            Discard
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            disabled={applied === pending}
            onClick={() => setApplied(pending)}
          >
            Apply locally
          </Button>
        </div>
      </div>
    </section>
  );
}
