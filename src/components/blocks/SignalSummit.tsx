"use client";
import { useId, useState } from "react";
import { Radio, Bookmark, Check, ArrowDown } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const sessions = [
  {
    title: "Designing for split attention",
    track: "Design",
    time: "09:00",
    summary: "Map a live incident to a dashboard that stays legible when the room gets loud.",
  },
  {
    title: "The last mile of a trace",
    track: "Systems",
    time: "10:30",
    summary: "Follow a packet from the edge to a browser frame and find the missing milliseconds.",
  },
  {
    title: "Color under pressure",
    track: "Design",
    time: "13:00",
    summary: "Build an alert palette that works in monochrome and across display densities.",
  },
  {
    title: "State after a disconnect",
    track: "Systems",
    time: "15:00",
    summary: "Reconcile local edits against a remote stream using a simulated outage.",
  },
];
export function SignalSummit() {
  const agenda = useId();
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [pass, setPass] = useState("Studio");
  return (
    <article className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4">
        <strong className="flex flex-wrap items-center gap-3">
          <Radio className="text-neon-pink" />
          SIGNAL / 01
        </strong>
        <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
          Event demo · Oct 16
        </span>
      </header>
      <section className="relative isolate overflow-hidden bg-surface-0">
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full text-neon-pink"
        >
          {Array.from({ length: 35 }, (_, i) => (
            <ellipse
              key={i}
              cx={536 - i * 2.7}
              cy={180 + i * 1.6}
              rx={56 + i * 5}
              ry={170 - i * 1.5}
              transform={`rotate(${i * 3} 530 180)`}
              fill="none"
              stroke="currentColor"
              opacity={0.9 - i * 0.016}
            />
          ))}
        </svg>
        <div className="bg-linear-to-r from-surface-0 via-surface-0/85 to-transparent px-6 py-16 @xl:px-12 @xl:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            One day / Two tracks
          </p>
          <h2 className="my-5 text-[clamp(3rem,11cqw,8rem)] leading-[.9] font-semibold tracking-[-.07em]">
            Signal
            <br />
            Summit<span className="text-neon-pink">.</span>
          </h2>
          <p className="mb-7 max-w-xs text-base">
            A working session for people building tools for real-time systems.
          </p>
          <Button variant="primary" asChild>
            <a href={`#${agenda}`}>
              Explore the day <ArrowDown />
            </a>
          </Button>
        </div>
      </section>
      <section id={agenda} className="p-5 @lg:p-8 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Program · UTC
            </p>
            <h3 className="text-2xl font-semibold tracking-tight">Make a schedule</h3>
          </div>
          <SegmentedControl
            label="Session track"
            value={filter}
            onValueChange={setFilter}
            options={["All", "Design", "Systems"].map((value) => ({ value, label: value }))}
          />
        </div>
        {sessions
          .filter((s) => filter === "All" || s.track === filter)
          .map((s) => {
            const active = saved.includes(s.time);
            return (
              <div
                key={s.time}
                className="grid items-start gap-3 border-t border-hairline py-5 @xl:grid-cols-[5rem_1fr_auto]"
              >
                <time className="font-mono text-neon-cyan">{s.time}</time>
                <div>
                  <h4 className="text-lg font-medium">{s.title}</h4>
                  <p className="text-sm text-muted-foreground mt-2 max-w-md">{s.summary}</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant={active ? "neon" : "outline"}
                  aria-label={`Save ${s.title}`}
                  aria-pressed={active}
                  onClick={() =>
                    setSaved(active ? saved.filter((t) => t !== s.time) : [...saved, s.time])
                  }
                >
                  {active ? <Check /> : <Bookmark />}
                  {active ? "Saved" : "Save"}
                </Button>
              </div>
            );
          })}
      </section>
      <section className="p-5 @lg:p-8 grid gap-6 border-y border-hairline bg-surface-2 @xl:grid-cols-2">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">Your day pass</h3>
          <p className="text-sm text-muted-foreground my-3">
            Preview a pass and bookmark sessions locally. No registration required.
          </p>
          <SegmentedControl
            label="Attendance"
            value={pass}
            onValueChange={setPass}
            options={[
              { value: "Studio", label: "In studio" },
              { value: "Stream", label: "Online" },
            ]}
          />
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-hairline pb-3">
            <strong>SS / 01</strong>
            <span className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              {pass}
            </span>
          </div>
          <p role="status" className="my-3">
            {saved.length} saved ·{" "}
            {saved.length ? [...saved].sort().join(" / ") : "Choose sessions above"}
          </p>
          <div
            aria-hidden="true"
            className="h-7 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_6px,currentColor_6px_7px,transparent_7px_9px)]"
          />
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <span className="text-xs text-muted-foreground">Signal Summit · Sample itinerary</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!saved.length}
          onClick={() => setSaved([])}
        >
          Clear schedule
        </Button>
      </footer>
    </article>
  );
}
