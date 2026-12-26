"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/registry/ui/button";

type Entry = { quote: string; author: string; context: string };
// Replace the writing prompts with approved quotes and attributions.
const prompts: Entry[] = [
  {
    quote: "What was the hardest part of the workflow before you started?",
    author: "Before",
    context: "Describe the challenge",
  },
  {
    quote: "Which small change made the biggest difference to your team?",
    author: "During",
    context: "Share a specific moment",
  },
  {
    quote: "What can your team do now that used to take hours?",
    author: "After",
    context: "Explain the outcome",
  },
];
export function FeedbackCarousel({ entries = prompts }: { entries?: Entry[] } = {}) {
  const [index, setIndex] = useState(0);
  if (!entries.length) return null;
  const current = index % entries.length;
  const { quote, author, context } = entries[current];
  function step(amount: number) {
    setIndex((current + amount + entries.length) % entries.length);
  }
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Feedback"
      className="@container relative isolate overflow-hidden rounded-2xl border border-hairline bg-surface-1 text-foreground"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="absolute -end-24 -top-20 size-96 rounded-full bg-neon-purple/15 blur-3xl" />
        <svg
          viewBox="0 0 250 420"
          className="absolute end-0 top-0 h-full opacity-15 @2xl:opacity-60"
          fill="none"
        >
          {Array.from({ length: 26 }, (_, i) => (
            <path
              key={i}
              d={`M${35 + i * 6} 0C${510 - i * 9} 195 ${-260 + i * 13} 235 ${235 + i * 2} 420`}
              stroke={i % 3 === 0 ? "var(--neon-cyan)" : "var(--neon-purple)"}
            />
          ))}
        </svg>
      </div>
      <div className="flex min-h-96 flex-col justify-between gap-8 p-[6%]">
        <h2 className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-neon-cyan">
          <Quote size={20} />
          {entries === prompts ? "Interview prompts · Demo" : "In their words"}
        </h2>
        <figure aria-live="polite" aria-atomic className="max-w-2xl @2xl:w-3/4">
          <blockquote className="text-[clamp(1.35rem,4cqw,2.7rem)] font-medium leading-[1.16] tracking-[-.045em] [overflow-wrap:anywhere]">
            {quote}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-sm">
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full border border-neon-cyan/35 bg-neon-cyan/10 font-mono text-neon-cyan"
            >
              {author.slice(0, 1)}
            </span>
            <span className="[overflow-wrap:anywhere]">
              {author}
              <span className="block text-xs text-muted-foreground">{context}</span>
            </span>
          </figcaption>
        </figure>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            aria-label="Previous slide"
            className="rounded-full rtl:rotate-180"
            size="icon"
            disabled={entries.length === 1}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            aria-label="Next slide"
            className="rounded-full rtl:rotate-180"
            size="icon"
            disabled={entries.length === 1}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </Button>
          <span className="mx-3 hidden h-px flex-1 bg-hairline @sm:block">
            <span
              className="block h-px bg-neon-cyan motion-safe:transition-[width]"
              style={{ width: ((current + 1) / entries.length) * 100 + "%" }}
            />
          </span>
          <span className="font-mono text-xs tabular-nums">
            {current + 1} / {entries.length}
          </span>
        </div>
      </div>
    </section>
  );
}
