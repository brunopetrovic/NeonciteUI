"use client";
import { useState } from "react";
import { Braces, Check, TriangleAlert } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Textarea } from "@/registry/ui/textarea";
import { CopyButton } from "@/registry/ui/copy-button";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const sample = '{"service":"orbit","regions":["fra","sin"],"ready":true}';
function format(source: string, style: string) {
  try {
    const parsed: unknown = JSON.parse(source);
    return { value: JSON.stringify(parsed, null, style === "Pretty" ? 2 : 0), error: "" };
  } catch (error) {
    return { value: "", error: error instanceof Error ? error.message : "Invalid JSON" };
  }
}
export function JsonWorkbench() {
  const [source, setSource] = useState(sample);
  const [style, setStyle] = useState("Pretty");
  const { value, error } = format(source, style);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Braces className="text-neon-yellow" aria-hidden />
            JSON workbench
          </h2>
          <SegmentedControl
            options={["Pretty", "Compact"].map((value) => ({ value, label: value }))}
            label="Formatting"
            value={style}
            onValueChange={setStyle}
          />
        </div>
        <div className="grid gap-5 @2xl:grid-cols-2">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
                Input
              </span>
              <Button type="button" variant="ghost" size="sm" onClick={() => setSource(sample)}>
                Load sample
              </Button>
            </div>
            <Textarea
              aria-invalid={!!error}
              aria-label="JSON source"
              spellCheck={false}
              maxLength={20000}
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="min-h-52 font-mono leading-6"
            />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs tracking-wide text-neon-cyan">Output</span>
              <CopyButton disabled={!!error} value={value} />
            </div>
            <pre className="max-h-80 min-h-52 overflow-auto rounded-xl border border-hairline bg-surface-1 p-4 font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] text-neon-cyan">
              {error ? "Waiting for valid JSON…" : value}
            </pre>
          </div>
        </div>
        <div role="status" className="flex items-start gap-2 text-xs [overflow-wrap:anywhere]">
          {error ? (
            <>
              <TriangleAlert size={16} aria-hidden className="shrink-0 text-neon-yellow" />
              {error}
            </>
          ) : (
            <>
              <Check aria-hidden className="text-neon-green" size={16} />
              Valid · {new TextEncoder().encode(value).length} bytes
            </>
          )}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Local JavaScript parser. Duplicate keys collapse and large integers may lose precision.
        </p>
      </div>
    </section>
  );
}
