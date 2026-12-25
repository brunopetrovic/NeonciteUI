"use client";
import { useState } from "react";
import { ArrowUp, Orbit, RotateCcw, Sparkles } from "lucide-react";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/registry/ui/message";
import { MessageScroller } from "@/registry/ui/message-scroller";
import { Trace } from "@/registry/ui/trace";
import { Bubble } from "@/registry/ui/bubble";
import { Button } from "@/registry/ui/button";

const suggestions = [
  {
    title: "What changed?",
    keywords: /change|cause|why|deploy/i,
    answer:
      "At 08:04 UTC the image worker switched to a larger batch. Requests began queuing two minutes later.",
    source: "Deploy log · images/v48 · batch size 16 → 64",
  },
  {
    title: "Show impact",
    keywords: /impact|latency|how|slow|queue/i,
    answer:
      "The image queue is the only service above its latency target. The API and database remain within their normal ranges.",
    source: "Traces · image queue p95 820 ms · API p95 64 ms",
  },
  {
    title: "Next steps",
    keywords: /next|action|fix|rollback|resolve/i,
    answer:
      "Restore the previous batch size in staging and compare queue depth before changing production.",
    source: "Runbook · Step 4 · verify the previous worker configuration",
  },
];
const fallback = {
  answer:
    "This local demo only answers questions about the release, latency impact and recovery steps. Try a suggestion below.",
  source: "",
};
const initial = [{ prompt: "Why are image uploads slow?", ...suggestions[0] }];
type Turn = { prompt: string; answer: string; source: string };

export function IncidentCopilot() {
  const [turns, setTurns] = useState<Turn[]>(initial);
  const [draft, setDraft] = useState("");
  function ask(question: string) {
    const prompt = question.trim();
    if (!prompt) return;
    const match = suggestions.find((item) => item.keywords.test(prompt)) ?? fallback;
    setTurns((current) => [...current.slice(-29), { prompt, ...match }]);
    setDraft("");
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-foreground">
      <div className="mx-auto max-w-3xl p-4 @lg:p-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-3 text-base font-semibold tracking-tight">
            <Orbit className="text-neon-cyan" aria-hidden />
            Incident copilot
          </h2>
          <Button
            type="button"
            aria-label="Reset chat"
            variant="outline"
            size="icon"
            onClick={() => {
              setTurns(initial);
              setDraft("");
            }}
          >
            <RotateCcw />
          </Button>
        </div>
        <p className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="size-2 rounded-full bg-neon-yellow" /> IMG-408 · Local demo · Simulated
          replies
        </p>
        <MessageScroller aria-label="Incident conversation" className="h-80 bg-surface-0">
          {turns.map(({ prompt, answer, source }, i) => (
            <div className="space-y-5" key={i}>
              <Bubble align="end" variant="accent">
                <span className="sr-only">You </span>
                {prompt}
              </Bubble>
              <Message>
                <MessageAvatar className="border border-neon-cyan/20 bg-neon-cyan/10">
                  <Sparkles size={16} />
                </MessageAvatar>
                <MessageContent>
                  <MessageHeader className="text-neon-cyan">Copilot</MessageHeader>
                  <p>{answer}</p>
                  {source && (
                    <Trace className="mt-3 text-xs" label="Evidence" status="complete">
                      {source}
                    </Trace>
                  )}
                </MessageContent>
              </Message>
            </div>
          ))}
        </MessageScroller>
        <div className="my-4 flex flex-wrap gap-2">
          {suggestions.map(({ title }) => (
            <button
              type="button"
              key={title}
              className="rounded-full border border-hairline bg-surface-2 px-3 py-1.5 text-xs hover:border-neon-cyan/60 focus-visible:outline-ring"
              onClick={() => ask(title)}
            >
              {title}
            </button>
          ))}
        </div>
        <form
          className="flex items-center gap-2 rounded-2xl border border-hairline bg-surface-2 p-2 ps-4 focus-within:border-neon-cyan"
          onSubmit={(event) => {
            event.preventDefault();
            ask(draft);
          }}
        >
          <input
            aria-label="Ask about this incident"
            placeholder="Ask about this incident…"
            maxLength={400}
            className="min-w-0 flex-1 text-sm outline-none placeholder:text-muted-foreground"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button
            type="submit"
            variant="primary"
            size="icon"
            disabled={!draft.trim()}
            aria-label="Send message"
          >
            <ArrowUp />
          </Button>
        </form>
      </div>
    </section>
  );
}
