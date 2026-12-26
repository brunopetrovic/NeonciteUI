"use client";
import { useState } from "react";
import { Timer, ArrowRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
const lessons = [
  ["Collect a sample", "Capture one slow request with its trace ID and timestamps.", 10],
  ["Map the critical path", "Draw a dependency graph and mark spans that block the response.", 20],
  [
    "Run the experiment",
    "Replay the request with one dependency replaced by a cached response.",
    25,
  ],
  [
    "Explain the result",
    "Write down the measured difference and one reason it might not generalize.",
    10,
  ],
] as const;
export function WorkshopAgenda() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const minutes = lessons.reduce((sum, l, i) => sum + (done.includes(i) ? 0 : l[2]), 0);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
          Guided workshop · Demo
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h2 className="text-2xl font-semibold tracking-tight">Anatomy of latency</h2>
          <p
            role="status"
            className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs inline-flex items-center gap-2"
          >
            <Timer size={15} />
            {minutes} min left
          </p>
        </div>
        <div className="grid gap-4 @2xl:grid-cols-2">
          <ol className="space-y-2">
            {lessons.map(([title, , length], i) => (
              <li key={title}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start hover:bg-surface-2 aria-pressed:bg-surface-3 focus-visible:outline-ring"
                  aria-pressed={i === step}
                  onClick={() => setStep(i)}
                >
                  <span className="font-mono text-neon-cyan">
                    {done.includes(i) ? (
                      <>
                        <span className="sr-only">Completed</span>✓
                      </>
                    ) : (
                      `0${i + 1}`
                    )}
                  </span>
                  <span className="flex-1">{title}</span>
                  <span className="text-xs text-muted-foreground">{length}m</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="rounded-xl border border-hairline bg-surface-0 p-4 flex flex-col gap-5">
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Lesson {step + 1}
            </p>
            <h3 className="text-xl font-medium">{lessons[step][0]}</h3>
            <p className="text-sm text-muted-foreground flex-1">{lessons[step][1]}</p>
            <Button
              type="button"
              variant="neon"
              onClick={() => {
                if (done.includes(step)) {
                  setDone(done.filter((i) => i !== step));
                  return;
                }
                setDone([...done, step]);
                const next = lessons.findIndex((_, i) => i !== step && !done.includes(i));
                if (next !== -1) setStep(next);
              }}
            >
              {done.includes(step) ? "Reopen lesson" : "Mark complete"}
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
