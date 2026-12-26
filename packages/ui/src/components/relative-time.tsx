"use client";
import { cn } from "../lib/utils";
import { useState, useEffect } from "react";
export function RelativeTime({
  date,
  now,
  locale = "en-US",
  style = "long",
  className,
}: {
  date: number;
  now?: number;
  locale?: string;
  style?: "long" | "short" | "narrow";
  className?: string;
}) {
  const [clock, setClock] = useState<number>();
  useEffect(() => {
    if (now !== undefined) return;
    setClock(Date.now());
    const id = setInterval(() => setClock(Date.now()), 60000);
    return () => clearInterval(id);
  }, [now]);
  const reference = now ?? clock;
  const iso = new Date(date).toISOString();
  const minutes = (date - (reference ?? date)) / 60000;
  const abs = Math.abs(minutes);
  const formatter = new Intl.RelativeTimeFormat(locale, { style, numeric: "auto" });
  const text =
    abs < 1
      ? formatter.format(0, "second")
      : abs < 60
        ? formatter.format(Math.round(minutes), "minute")
        : abs < 1440
          ? formatter.format(Math.round(minutes / 60), "hour")
          : formatter.format(Math.round(minutes / 1440), "day");
  return (
    <time
      dateTime={iso}
      title={iso}
      className={cn("font-mono text-xs text-muted-foreground", className)}
    >
      {reference === undefined ? iso.slice(0, 10) : text}
    </time>
  );
}
