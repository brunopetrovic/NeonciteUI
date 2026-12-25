"use client";
import { useState, useEffect } from "react";
import { Timer, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";

const presets = [5, 15, 25, 45];
const pad = (n: number) => String(n).padStart(2, "0");
export function FocusTimer() {
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(1500);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [task, setTask] = useState("Write the release brief");
  function reset(value: number) {
    setDeadline(null);
    setMinutes(value);
    setRemaining(value * 60);
  }
  useEffect(() => {
    if (deadline === null) return;
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(next);
      if (!next) setDeadline(null);
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Timer aria-hidden className="text-neon-pink" />
            Focus session
          </h2>
          <span
            role="status"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink"
          >
            {!remaining
              ? "Complete"
              : deadline
                ? "Focusing"
                : remaining === minutes * 60
                  ? "Ready"
                  : "Paused"}
          </span>
        </div>
        <div className="grid gap-5 @2xl:grid-cols-2">
          <div
            className="mx-auto aspect-square w-full max-w-60 rounded-full p-2"
            style={{
              background:
                "conic-gradient(var(--neon-pink) " +
                (remaining * 100) / (minutes * 60) +
                "%, var(--surface-2) 0)",
            }}
          >
            <div className="grid h-full place-content-center rounded-full bg-surface-1 text-center">
              <time role="timer" className="font-mono text-4xl tabular-nums">
                {pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}
              </time>
              <span className="mt-2 text-xs text-muted-foreground">of {minutes} minutes</span>
            </div>
          </div>
          <div className="grid content-center gap-5">
            <label className="grid gap-2 text-xs text-muted-foreground">
              Focus on
              <Input maxLength={70} value={task} onChange={(e) => setTask(e.target.value)} />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {presets.map((m) => (
                <button
                  type="button"
                  key={m}
                  className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
                  aria-pressed={minutes === m}
                  disabled={!!deadline}
                  onClick={() => reset(m)}
                >
                  {m}m
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="primary"
                disabled={!remaining}
                onClick={() => setDeadline(deadline ? null : Date.now() + remaining * 1000)}
              >
                {deadline ? (
                  <>
                    <Pause />
                    Pause
                  </>
                ) : (
                  <>
                    <Play />
                    {remaining === minutes * 60 ? "Start" : "Resume"}
                  </>
                )}
              </Button>
              <Button
                type="button"
                aria-label="Reset timer"
                size="icon"
                onClick={() => reset(minutes)}
              >
                <RotateCcw />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
