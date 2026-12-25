"use client";
import { useState } from "react";
import { FileDiff, CheckCheck } from "lucide-react";
import { Switch } from "@/registry/ui/switch";

const changes = [
  {
    file: "layout.css",
    before: "gap: 16px;",
    after: "gap: 1rem;",
    note: "Respect root font scaling.",
  },
  {
    file: "card.css",
    before: "width: 380px;",
    after: "width: min(100%, 380px);",
    note: "Allow narrow screens.",
  },
  {
    file: "theme.css",
    before: "color: gray;",
    after: "color: var(--muted-foreground);",
    note: "Use semantic tokens.",
  },
];
export function DiffReview() {
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [hide, setHide] = useState(false);
  const visible = changes.filter((c) => !hide || !reviewed.includes(c.file));
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <FileDiff className="text-neon-green" aria-hidden />
            Patch review
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Demo · {reviewed.length} / {changes.length}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-muted-foreground">#81 · Accessible styles</p>
          <label className="flex flex-wrap items-center gap-2">
            <Switch checked={hide} onCheckedChange={setHide} />
            Hide reviewed
          </label>
        </div>
        {visible.map((c) => (
          <article
            key={c.file}
            className="overflow-hidden rounded-xl border border-hairline bg-surface-1"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 p-3">
              <code>{c.file}</code>
              <label className="flex flex-wrap items-center gap-2">
                <input
                  type="checkbox"
                  className="accent-neon-cyan"
                  aria-label={"Reviewed " + c.file}
                  checked={reviewed.includes(c.file)}
                  onChange={(e) =>
                    setReviewed(
                      e.target.checked
                        ? [...reviewed, c.file]
                        : reviewed.filter((f) => f !== c.file),
                    )
                  }
                />
                Reviewed
              </label>
            </div>
            <p className="bg-neon-pink/10 px-4 py-2 font-mono text-xs [overflow-wrap:anywhere] text-neon-pink">
              − {c.before}
            </p>
            <p className="bg-neon-green/10 px-4 py-2 font-mono text-xs [overflow-wrap:anywhere] text-neon-green">
              + {c.after}
            </p>
            <p className="p-3 text-xs text-muted-foreground">{c.note}</p>
          </article>
        ))}
        {!visible.length && (
          <p role="status" className="flex flex-wrap items-center gap-2">
            <CheckCheck aria-hidden className="text-neon-green" />
            Every file reviewed
          </p>
        )}
      </div>
    </section>
  );
}
