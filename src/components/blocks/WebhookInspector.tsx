"use client";
import { useState } from "react";
import { Webhook, Repeat2 } from "lucide-react";
import { Button } from "@/registry/ui/button";

const deliveries = [
  { event: "task.created", id: "evt_724", payload: { title: "Review launch notes" }, codes: [503] },
  { event: "task.closed", id: "evt_723", payload: { done: true }, codes: [202] },
  { event: "task.moved", id: "evt_722", payload: { stage: "Review" }, codes: [504, 503] },
];
export function WebhookInspector() {
  const [items, setItems] = useState(deliveries);
  const [index, setIndex] = useState(0);
  const current = items[index];
  const pending = (item: typeof current) => (item.codes.at(-1) ?? 500) >= 400;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Webhook aria-hidden className="text-neon-yellow" />
            Webhook deliveries
          </h2>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            Replay demo
          </span>
        </div>
        <div className="grid gap-2 @2xl:grid-cols-3">
          {items.map((item, i) => (
            <button
              type="button"
              key={item.id}
              className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="flex flex-wrap items-center justify-between gap-3">
                {item.event}
                <span className={pending(item) ? "text-neon-yellow" : "text-neon-green"}>
                  {item.codes.at(-1)}
                </span>
              </span>
            </button>
          ))}
        </div>
        <pre className="rounded-xl border border-hairline bg-surface-0 p-4 font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] text-neon-cyan">
          {JSON.stringify({ id: current.id, type: current.event, data: current.payload }, null, 2)}
        </pre>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-4">
            <h3 className="text-base font-medium tracking-tight">Attempts</h3>
            <div role="status" className="flex flex-wrap items-center gap-2">
              {current.codes.map((code, i) => (
                <span
                  key={i}
                  className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  #{i + 1} · {code}
                </span>
              ))}
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            disabled={!pending(current)}
            onClick={() =>
              setItems(
                items.map((item) =>
                  item === current ? { ...item, codes: [...item.codes, 202] } : item,
                ),
              )
            }
          >
            <Repeat2 />
            {pending(current) ? "Retry locally" : "Accepted"}
          </Button>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Simulated endpoint is healthy again. Failed events can be retried once.
        </p>
      </div>
    </section>
  );
}
