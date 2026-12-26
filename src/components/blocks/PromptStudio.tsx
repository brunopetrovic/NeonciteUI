"use client";
import { useState } from "react";
import { WandSparkles } from "lucide-react";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import { CopyButton } from "@/registry/ui/copy-button";

const starters = [
  {
    name: "Brief",
    text: "Explain {{topic}} to {{audience}} in one paragraph. End with a practical example.",
  },
  {
    name: "Review",
    text: "Review this proposal about {{topic}}. List likely objections from {{audience}} and suggest revisions.",
  },
  {
    name: "Workshop",
    text: "Design a workshop on {{topic}} for {{audience}}. Include an exercise and two discussion questions.",
  },
];
export function PromptStudio() {
  const [draft, setDraft] = useState(starters[0].text);
  const [topic, setTopic] = useState("offline-first design");
  const [audience, setAudience] = useState("mobile engineers");
  const output = draft.replace(
    /{{(topic|audience)}}/g,
    (token, key) => (key === "topic" ? topic : audience).trim() || token,
  );
  const missing = output.match(/{{[^{}]+}}/g);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <WandSparkles aria-hidden className="text-neon-pink" />
            Prompt studio
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Local preview
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {starters.map((s) => (
            <button
              type="button"
              key={s.name}
              className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
              aria-pressed={draft === s.text}
              onClick={() => setDraft(s.text)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="grid gap-5 @2xl:grid-cols-2">
          <div className="space-y-4">
            <label className="grid gap-2 text-xs text-muted-foreground">
              Template
              <Textarea
                rows={5}
                value={draft}
                maxLength={1500}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            <label className="grid gap-2 text-xs text-muted-foreground">
              {"{{topic}}"}
              <Input maxLength={100} value={topic} onChange={(e) => setTopic(e.target.value)} />
            </label>
            <label className="grid gap-2 text-xs text-muted-foreground">
              {"{{audience}}"}
              <Input
                maxLength={100}
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              />
            </label>
          </div>
          <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs tracking-wide text-neon-cyan">
                Compiled prompt
              </span>
              <CopyButton disabled={!output.trim() || !!missing} value={output} />
            </div>
            <p className="my-6 max-h-60 overflow-auto leading-7 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {output}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground" role="status">
              {missing ? missing.length + " unresolved variables" : output.length + " characters"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
