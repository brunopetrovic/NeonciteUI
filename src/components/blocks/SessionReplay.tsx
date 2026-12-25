"use client";
import { useState } from "react";
import { MousePointer2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Slider } from "@/registry/ui/slider";

const frames = [
  { time: "00:00", event: "Opened catalog", x: 12, y: 14 },
  { time: "00:04", event: "Inspected the second plan", x: 72, y: 47 },
  { time: "00:09", event: "Selected Studio", x: 75, y: 70 },
  { time: "00:12", event: "Opened checkout", x: 85, y: 85 },
];
export function SessionReplay() {
  const [index, setIndex] = useState(1);
  const frame = frames[index];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <MousePointer2 className="text-neon-cyan" aria-hidden />
            Session replay
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Synthetic events
          </span>
        </div>
        <div
          aria-hidden
          className="relative mx-auto max-w-xl rounded-2xl border border-hairline bg-surface-1 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <strong>NOVA</strong>
            <span className="text-xs leading-relaxed text-muted-foreground">Choose a plan</span>
          </div>
          <div className="my-4 grid grid-cols-2 gap-3">
            {["Solo", "Studio"].map((name, i) => (
              <div
                key={name}
                className={
                  "space-y-3 rounded-xl border p-3 " +
                  (i && index ? "border-neon-cyan bg-neon-cyan/10" : "border-hairline")
                }
              >
                <p>{name}</p>
                <p className="font-mono text-xl tabular-nums">{i ? "$49" : "$12"}</p>
                <div className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  {i && index >= 2 ? "Selected" : "Choose"}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-neon-pink/20 p-2 text-center text-neon-pink">
            {index === 3 ? "Checkout opened" : "Continue"}
          </div>
          <MousePointer2
            fill="currentColor"
            className="absolute text-neon-yellow motion-safe:transition-all"
            style={{ top: frame.y + "%", left: frame.x + "%" }}
          />
        </div>
        <Slider
          aria-label="Replay event"
          min={0}
          max={frames.length - 1}
          value={[index]}
          onValueChange={([i]) => setIndex(i)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span role="status">
            <span className="font-mono text-xs tracking-wide text-neon-cyan">{frame.time}</span> ·{" "}
            {frame.event}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              aria-label="Previous event"
              disabled={!index}
              onClick={() => setIndex(index - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              size="sm"
              aria-label="Next event"
              disabled={index === frames.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
