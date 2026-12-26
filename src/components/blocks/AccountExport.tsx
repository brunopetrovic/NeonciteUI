"use client";
import { useState } from "react";
import { Download, FileJson } from "lucide-react";
import { Button } from "@/registry/ui/button";
const sections = [
  { title: "Profile", key: "profile", data: { name: "Demo Operator", locale: "en-US" } },
  { title: "Projects", key: "projects", data: ["trace-lab", "signal-kit"] },
  { title: "Preferences", key: "preferences", data: { digest: "weekly", motion: "reduced" } },
];
export function AccountExport() {
  const [keys, setKeys] = useState(["profile", "preferences"]);
  const output = JSON.stringify(
    Object.fromEntries(
      sections.filter((item) => keys.includes(item.key)).map((item) => [item.key, item.data]),
    ),
    null,
    2,
  );
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-6 @2xl:grid-cols-2">
        <div>
          <FileJson className="mb-5 text-neon-cyan" size={34} />
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            Data portability
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Export sample data</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Select which demo records to include in a local JSON file.
          </p>
          <fieldset className="my-5 grid gap-3">
            <legend className="sr-only">Export sections</legend>
            {sections.map((s) => (
              <label key={s.key} className="flex flex-wrap items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-neon-cyan focus-visible:outline-ring"
                  checked={keys.includes(s.key)}
                  onChange={(e) =>
                    setKeys(e.target.checked ? [...keys, s.key] : keys.filter((k) => k !== s.key))
                  }
                />
                {s.title}
              </label>
            ))}
          </fieldset>
          {keys.length ? (
            <Button type="button" asChild variant="neon">
              <a
                download="sample-account.json"
                href={`data:application/json;charset=utf-8,${encodeURIComponent(output)}`}
              >
                <Download />
                Download JSON
              </a>
            </Button>
          ) : (
            <p role="status">Choose at least one section.</p>
          )}
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4 min-w-0">
          <p className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground mb-4">
            Preview<span role="status">{keys.length} sections</span>
          </p>
          <pre tabIndex={0} className="overflow-auto font-mono text-xs leading-6 text-neon-green">
            <code>{output}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
