"use client";
import { cn } from "../lib/utils";
import { useEffect, useRef, useState } from "react";
export function Countdown({
  target,
  label,
  onComplete,
  compact = false,
  className,
}: {
  target: number;
  label: string;
  onComplete?: () => void;
  compact?: boolean;
  className?: string;
}) {
  const [now, setNow] = useState<number>();
  const callback = useRef(onComplete);
  const completed = useRef<number | undefined>(undefined);
  useEffect(() => {
    callback.current = onComplete;
  }, [onComplete]);
  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    function tick() {
      const current = Date.now();
      setNow(current);
      const delay = target - current;
      if (delay > 0) id = setTimeout(tick, ((delay - 1) % 1000) + 1);
      else if (completed.current !== target) {
        completed.current = target;
        callback.current?.();
      }
    }
    tick();
    return () => clearTimeout(id);
  }, [target]);
  const total = now === undefined ? undefined : Math.max(0, Math.ceil((target - now) / 1000));
  const remaining = total ?? 0;
  const fields = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ];
  const units = ["days", "hours", "minutes", "seconds"];
  return (
    <div className={cn("inline-grid gap-2 text-center", className)}>
      <div className="text-sm">{label}</div>
      <div role="timer" aria-label={label} className="flex gap-2">
        {fields.map((n, i) => (
          <div key={i} className="grid min-w-0 flex-1 gap-1">
            <span className="rounded-xl border border-hairline bg-surface-1 px-2 py-3 font-mono text-2xl tabular-nums text-neon-yellow">
              {total === undefined ? "--" : String(n).padStart(2, "0")}
            </span>
            <span
              className={
                compact ? "sr-only" : "text-[10px] uppercase tracking-wide text-muted-foreground"
              }
            >
              {units[i]}
            </span>
          </div>
        ))}
      </div>
      <span role="status" className="sr-only">
        {total === 0 ? label + " complete" : ""}
      </span>
    </div>
  );
}
