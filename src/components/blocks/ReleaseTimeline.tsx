"use client";
import { useState } from "react";
import { GitCommitHorizontal } from "lucide-react";
import { SegmentedControl } from "@/registry/ui/segmented-control";
const releases = [
  {
    date: "Oct 08",
    version: "0.8",
    type: "Editor",
    title: "A split view for traces",
    detail:
      "Pin one request and inspect a second trace alongside it. Both timelines share the same scale.",
  },
  {
    date: "Sep 22",
    version: "0.7",
    type: "API",
    title: "Cursor pagination",
    detail:
      "A next_cursor field now accompanies each event batch. Existing offset queries still work.",
  },
  {
    date: "Sep 03",
    version: "0.6",
    type: "Editor",
    title: "Jump to a span",
    detail: "Focus the search field and enter a span ID to bring its parent chain into view.",
  },
  {
    date: "Aug 11",
    version: "0.5",
    type: "API",
    title: "Cancel a replay",
    detail: "The stop action returns the last completed event so a later replay can resume there.",
  },
];
export function ReleaseTimeline() {
  const [type, setType] = useState("All");
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-8 @2xl:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Demo changelog
          </p>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Shipping log</h2>
          <SegmentedControl
            label="Release area"
            value={type}
            onValueChange={setType}
            options={["All", "Editor", "API"].map((value) => ({ value, label: value }))}
          />
        </div>
        <ol>
          {releases
            .filter((r) => type === "All" || type === r.type)
            .map((r) => (
              <li
                key={r.version}
                className="relative ms-3 border-s border-hairline ps-6 pb-7 last:pb-0"
              >
                <GitCommitHorizontal className="absolute -start-3 top-0 bg-surface-1 text-neon-pink" />
                <p className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                  {r.date}
                  <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
                    v{r.version}
                  </span>
                  {r.type}
                </p>
                <details className="mt-3">
                  <summary className="cursor-pointer rounded text-lg font-medium hover:text-neon-cyan focus-visible:outline-ring">
                    {r.title}
                  </summary>
                  <p className="text-sm text-muted-foreground mt-2">{r.detail}</p>
                </details>
              </li>
            ))}
        </ol>
      </div>
    </section>
  );
}
