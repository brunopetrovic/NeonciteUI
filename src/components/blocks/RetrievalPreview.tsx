"use client";
import { useState } from "react";
import { BookOpenText } from "lucide-react";
import { Input } from "@/registry/ui/input";
import { NativeSelect } from "@/registry/ui/native-select";
import { CopyButton } from "@/registry/ui/copy-button";

const docs = [
  { title: "Export options", body: "Export reports as CSV or PDF from the reports menu." },
  {
    title: "Workspace roles",
    body: "Only editors and owners can export data or change permissions.",
  },
  { title: "Scheduled reports", body: "Email weekly reports to subscribers every Monday." },
  { title: "Data retention", body: "Reports older than one year move into the archive." },
];
const terms = (s: string) => [...new Set(s.toLowerCase().match(/[a-z0-9]+/g) ?? [])];
export function RetrievalPreview() {
  const [query, setQuery] = useState("export reports");
  const [limit, setLimit] = useState(2);
  const tokens = terms(query);
  const ranked = docs
    .map((d) => {
      const words = terms(d.title + " " + d.body);
      return { ...d, hits: tokens.filter((t) => words.includes(t)).length };
    })
    .filter((d) => d.hits)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, limit);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <BookOpenText className="text-neon-yellow" aria-hidden />
            Retrieval preview
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            {docs.length} sample docs
          </span>
        </div>
        <div className="grid gap-3 @md:grid-cols-[1fr_auto]">
          <Input
            aria-label="Search documents"
            type="search"
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reports, roles, data…"
          />
          <NativeSelect
            aria-label="Results limit"
            value={limit}
            onChange={(e) => setLimit(+e.target.value)}
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                Top {n}
              </option>
            ))}
          </NativeSelect>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground" role="status">
          {ranked.length} excerpts · Ranked by exact word matches
        </p>
        {ranked.map((d, i) => (
          <div className="rounded-xl border border-hairline bg-surface-1 p-4" key={d.title}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-medium tracking-tight">
                {i + 1}. {d.title}
              </h3>
              <span className="font-mono text-xs tracking-wide text-neon-cyan">
                {d.hits}/{tokens.length} terms
              </span>
            </div>
            <p className="mt-3 leading-6">
              {d.body.split(/([a-z0-9]+)/i).map((w, n) =>
                tokens.includes(w.toLowerCase()) ? (
                  <mark className="rounded bg-neon-yellow/20 text-neon-yellow" key={n}>
                    {w}
                  </mark>
                ) : (
                  w
                ),
              )}
            </p>
          </div>
        ))}
        <CopyButton
          idleLabel="Copy context"
          disabled={!ranked.length}
          value={ranked.map((d) => d.title + "\n" + d.body).join("\n\n")}
        />
      </div>
    </section>
  );
}
