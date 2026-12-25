"use client";
import { useState } from "react";
import { Vote, Check } from "lucide-react";
import { Button } from "@/registry/ui/button";

const proposals = [
  { name: "Improve search", votes: 12 },
  { name: "Offline drafts", votes: 18 },
  { name: "Keyboard shortcuts", votes: 7 },
];
export function DecisionPoll() {
  const [selection, setSelection] = useState<number | null>(null);
  const [vote, setVote] = useState<number | null>(null);
  const total = proposals.reduce((n, p) => n + p.votes, 0) + (vote === null ? 0 : 1);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            <Vote size={16} aria-hidden />
            Planning poll · Demo
          </span>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            {total} votes
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">What should we build next?</h2>
        {proposals.map(({ name, votes }, i) => {
          const count = votes + (vote === i ? 1 : 0);
          const percent = (100 * count) / total;
          return (
            <button
              type="button"
              key={name}
              onClick={() => setSelection(i)}
              className="relative w-full overflow-hidden rounded-xl border border-hairline bg-surface-1 p-4 text-start hover:bg-surface-2 aria-pressed:border-neon-cyan"
              aria-pressed={selection === i}
            >
              <span
                className="absolute inset-y-0 start-0 bg-neon-cyan/10 motion-safe:transition-[width]"
                style={{ width: percent + "%" }}
              />
              <span className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="flex flex-wrap items-center gap-2">
                  {vote === i && <Check className="text-neon-cyan" aria-label="Voted" size={16} />}
                  {name}
                </span>
                <span className="font-mono text-xs tracking-wide text-neon-cyan">
                  {percent.toFixed(1)}%
                </span>
              </span>
            </button>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span role="status" className="text-xs leading-relaxed text-muted-foreground">
            {vote === null ? "One local vote" : "Your vote · " + proposals[vote].name}
          </span>
          <Button
            type="button"
            size="sm"
            variant="primary"
            disabled={selection === null || selection === vote}
            onClick={() => setVote(selection)}
          >
            {vote === null ? "Vote" : "Change vote"}
          </Button>
        </div>
      </div>
    </section>
  );
}
