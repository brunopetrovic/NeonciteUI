"use client";
import { useState } from "react";
import { Globe2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { Slider } from "@/registry/ui/slider";

const zones = [-8, -7, -5, -4, 0, 1, 2, 5.5, 8, 9, 10];
const clock = (hour: number) =>
  String(Math.floor((hour + 24) % 24)).padStart(2, "0") + (hour % 1 ? ":30" : ":00");
function available(time: number) {
  return time >= 9 && time < 17;
}
export function TimezoneOverlap() {
  const [offsets, setOffsets] = useState([-4, 1]);
  const [hour, setHour] = useState(14);
  const overlap = Array.from({ length: 24 }, (_, i) => offsets.every((o) => available(i + o)));
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Globe2 className="text-neon-cyan" aria-hidden />
            Working hours
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            09:00 – 17:00
          </span>
        </div>
        {offsets.map((o, i) => {
          const t = hour + o;
          return (
            <div key={i} className="rounded-xl border border-hairline bg-surface-1 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex flex-wrap items-center gap-2">
                  Team {i + 1}
                  <NativeSelect
                    value={o}
                    onChange={(e) =>
                      setOffsets(offsets.map((v, n) => (n === i ? +e.target.value : v)))
                    }
                  >
                    {zones.map((z) => (
                      <option key={z} value={z}>
                        UTC{z > 0 ? "+" : ""}
                        {z || ""}
                      </option>
                    ))}
                  </NativeSelect>
                </label>
                <span className="font-mono text-xl tabular-nums">
                  {clock(t)}
                  {t >= 24 ? " +1d" : t < 0 ? " −1d" : ""}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-24 gap-0.5" aria-hidden>
                {overlap.map((joint, h) => (
                  <span
                    key={h}
                    className={
                      "h-8 rounded-sm " +
                      (joint
                        ? "bg-neon-green"
                        : available(h + o)
                          ? "bg-neon-cyan/50"
                          : "bg-surface-3") +
                      (hour === h ? " ring-2 ring-foreground" : "")
                    }
                  />
                ))}
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span role="status" className="font-mono text-xs tracking-wide text-neon-cyan">
            {clock(hour)} UTC · {overlap[hour] ? "Both working" : "Outside overlap"}
          </span>
          <Button
            type="button"
            size="sm"
            disabled={!overlap.includes(true)}
            onClick={() => setHour(overlap.indexOf(true))}
          >
            {overlap.includes(true) ? "First overlap" : "No shared hour"}
          </Button>
        </div>
        <Slider
          min={0}
          max={23}
          value={[hour]}
          onValueChange={([v]) => setHour(v)}
          aria-label="UTC hour"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Fixed UTC offsets. Green marks shared start times on the hour.
        </p>
      </div>
    </section>
  );
}
