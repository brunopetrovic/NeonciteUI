"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
const stages = ["Discovery", "Scoping", "Review"];
const initial = [
  { title: "Device fleet", amount: 4800, stage: 0 },
  { title: "Event explorer", amount: 3200, stage: 1 },
  { title: "Data migration", amount: 8600, stage: 1 },
  { title: "Release tooling", amount: 2300, stage: 2 },
];
export function LeadPipeline() {
  const [items, setItems] = useState(initial);
  const [message, setMessage] = useState("");
  const focusAfterMove = useRef("");
  function move(title: string, stage: number) {
    focusAfterMove.current = title;
    setItems(items.map((i) => (i.title === title ? { ...i, stage } : i)));
    setMessage(`${title} moved to ${stages[stage]}`);
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Sample opportunities · USD
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Project pipeline</h2>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setItems(initial);
              setMessage("Pipeline reset");
            }}
          >
            Reset board
          </Button>
        </div>
        <div className="grid gap-3 @2xl:grid-cols-3">
          {stages.map((name, index) => {
            const cards = items.filter((i) => i.stage === index);
            return (
              <div key={name} className="rounded-xl border border-hairline bg-surface-0 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="font-medium">{name}</h3>
                  <span className="text-xs text-muted-foreground">
                    ${cards.reduce((sum, item) => sum + item.amount, 0)}
                  </span>
                </div>
                {cards.map((c) => (
                  <article
                    key={c.title}
                    tabIndex={-1}
                    aria-label={c.title}
                    ref={(node) => {
                      if (node && focusAfterMove.current === c.title) {
                        focusAfterMove.current = "";
                        node.focus();
                      }
                    }}
                    className="mt-2 rounded-lg border border-hairline bg-surface-2 p-3 focus-visible:outline-ring"
                  >
                    <h4>{c.title}</h4>
                    <p className="mt-2 font-mono text-neon-cyan">${c.amount}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                      <Button
                        type="button"
                        size="sm"
                        disabled={index === 0}
                        aria-label={`Move ${c.title} back`}
                        onClick={() => move(c.title, index - 1)}
                      >
                        <ArrowLeft />
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={index === 2}
                        aria-label={`Move ${c.title} forward`}
                        onClick={() => move(c.title, index + 1)}
                      >
                        <ArrowRight />
                      </Button>
                    </div>
                  </article>
                ))}
                {!cards.length && (
                  <p className="text-xs text-muted-foreground rounded-lg border border-dashed border-hairline p-5 text-center">
                    No proposals
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <p role="status" className="text-xs text-muted-foreground mt-4">
          {message || "Move proposals between stages with the arrow buttons."}
        </p>
      </div>
    </section>
  );
}
