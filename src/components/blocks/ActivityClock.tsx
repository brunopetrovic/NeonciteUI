"use client";
import { useState } from "react";
import { Clock3 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { Slider } from "@/registry/ui/slider";

const counts = [
  8, 6, 4, 4, 2, 7, 9, 21, 32, 49, 61, 83, 56, 48, 60, 87, 74, 68, 55, 49, 33, 24, 16, 12,
];
const hour = (n: number) => String(n).padStart(2, "0") + ":00";
export function ActivityClock() {
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(15);
  const local = counts.map((_, i) => counts[(i - offset + 24) % 24]);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Clock3 className="text-neon-yellow" aria-hidden />
            Activity clock
          </h2>
          <NativeSelect
            aria-label="UTC offset"
            value={offset}
            onChange={(e) => setOffset(+e.target.value)}
          >
            {[-8, -5, 0, 1, 8, 9].map((n) => (
              <option key={n} value={n}>
                UTC{n > 0 ? "+" : ""}
                {n || ""}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <svg viewBox="-110 -110 220 220" className="mx-auto w-full max-w-64" aria-hidden>
            {local.map((value, i) => (
              <rect
                key={i}
                x="-4"
                y={-45 - value * 0.67}
                width="8"
                height={value * 0.67}
                rx="3"
                transform={"rotate(" + i * 15 + ")"}
                className={i === selected ? "fill-neon-yellow" : "fill-neon-cyan"}
                opacity={i === selected ? 1 : 0.4 + value / 160}
              />
            ))}
            <text x="0" y="6" textAnchor="middle" className="fill-foreground font-mono text-base">
              {hour(selected)}
            </text>
          </svg>
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
              Requests · Sample day
            </p>
            <p role="status" className="font-mono text-3xl tracking-tight tabular-nums">
              {local[selected]}k{" "}
              <span className="text-xs leading-relaxed text-muted-foreground">
                at {hour(selected)}
              </span>
            </p>
            <Slider
              aria-label="Local hour"
              min={0}
              max={23}
              value={[selected]}
              onValueChange={([v]) => setSelected(v)}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs leading-relaxed text-muted-foreground">00:00</span>
              <span className="text-xs leading-relaxed text-muted-foreground">23:00</span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="neon"
              onClick={() => setSelected(local.indexOf(Math.max(...local)))}
            >
              Find peak
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
