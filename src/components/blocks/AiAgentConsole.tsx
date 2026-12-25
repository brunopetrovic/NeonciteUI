"use client";
import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/ui/input-group";
import { LogViewer } from "@/registry/ui/log-viewer";
import { StatusIndicator } from "@/registry/ui/status-indicator";
import { Terminal, TerminalLine, TerminalOutput } from "@/registry/ui/terminal";

const queries = [
  {
    label: "Deployment",
    match: /deploy|status|health|release|version/i,
    prompt: "Inspect the latest deployment and surface anything that needs attention.",
    answer:
      "The deployment is healthy. One warning: p95 latency is 184ms in fra-1, 4ms above target.",
    command: "inspect deployment api-edge",
    output: "status: ready\nregions: 12\np95: 184ms",
    event: "Deployment ready",
  },
  {
    label: "Latency",
    match: /latency|slow|p95|target|warning/i,
    prompt: "Which region is above the latency target?",
    answer:
      "Only fra-1 exceeds the 180ms target. Check its cache hit rate before routing more traffic there.",
    command: "compare latency --p95",
    output: "fra-1: 184ms\niad-1: 122ms\n10 others: under 150ms",
    event: "Latency threshold exceeded",
  },
  {
    label: "Cache",
    match: /cache|traffic|next|fix/i,
    prompt: "Check cache health in fra-1.",
    answer:
      "The hit rate fell from 94% to 82%. Review the last cache invalidation before making any changes.",
    command: "inspect cache fra-1",
    output: "hit rate: 82%\nprevious: 94%\nchange: -12 pp",
    event: "Cache hit rate decreased",
  },
];
const fallback = {
  answer:
    "This local demo can inspect deployment status, latency and cache health. Try one of the suggestions.",
  command: "help",
  output: "deployment · latency · cache",
  event: "No matching demo command",
};
export function AiAgentConsole() {
  const [draft, setDraft] = useState("");
  const [last, setLast] = useState({
    prompt: queries[0].prompt,
    result: queries[0] as typeof fallback,
  });
  function ask(input: string) {
    const prompt = input.trim();
    if (!prompt) return;
    const result =
      queries.find((q) => q.prompt === prompt) ??
      queries.find((q) => q.match.test(prompt)) ??
      fallback;
    setLast({ prompt, result });
    setDraft("");
  }
  const { prompt, result } = last;
  return (
    <div className="@container rounded-[18px] border border-hairline bg-surface-0">
      <div className="grid gap-4 p-5 @3xl:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bot aria-hidden className="h-4 w-4 text-neon-purple" />
              <span className="font-mono text-sm font-semibold text-foreground">
                Operator Agent
              </span>
            </div>
            <StatusIndicator status="online">Local demo</StatusIndicator>
          </div>
          <div className="space-y-3 rounded-[14px] border border-hairline bg-surface-1 p-4 text-sm">
            <div className="rounded-[10px] bg-surface-2 p-3 text-muted-foreground [overflow-wrap:anywhere]">
              {prompt}
            </div>
            <div
              aria-live="polite"
              className="ms-4 rounded-[10px] border border-neon-purple/25 bg-neon-purple/5 p-3 text-foreground"
            >
              {result.answer}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {queries.map((q) => (
              <button
                type="button"
                key={q.label}
                onClick={() => ask(q.prompt)}
                className="rounded-full border border-hairline bg-surface-1 px-3 py-1.5 text-xs hover:border-neon-cyan focus-visible:outline-ring"
              >
                {q.label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <InputGroup>
              <InputGroupAddon>
                <Bot aria-hidden className="h-4 w-4" />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Ask the demo agent"
                maxLength={300}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask the agent…"
              />
              <InputGroupAddon>
                <Button
                  type="submit"
                  disabled={!draft.trim()}
                  size="icon"
                  variant="ghost"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </div>
        <div className="min-w-0 space-y-4">
          <Terminal status="simulation">
            <TerminalLine prompt=">">{result.command}</TerminalLine>
            <TerminalOutput>{result.output}</TerminalOutput>
          </Terminal>
          <LogViewer
            compact
            entries={[
              { level: "info", message: "Local query received", source: "agent" },
              {
                level: result === queries[0] ? "success" : "warn",
                message: result.event,
                source: result === fallback ? "agent" : "api-edge",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
