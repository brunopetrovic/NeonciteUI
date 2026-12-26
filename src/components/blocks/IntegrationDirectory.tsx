"use client";
import { useState } from "react";
import { GitBranch, PanelsTopLeft, Database, MessagesSquare, Cable, Boxes } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
const apps = [
  {
    name: "Source control",
    icon: GitBranch,
    event: "Publish commit summaries",
    scope: "Read branch names and commit metadata",
  },
  {
    name: "Issue tracker",
    icon: PanelsTopLeft,
    event: "Open a task on failure",
    scope: "Create issues in a selected project",
  },
  {
    name: "Data warehouse",
    icon: Database,
    event: "Archive resolved events",
    scope: "Append rows to one table",
  },
  {
    name: "Team chat",
    icon: MessagesSquare,
    event: "Send release notes",
    scope: "Post messages to a selected channel",
  },
  {
    name: "Webhook",
    icon: Cable,
    event: "Forward a signed payload",
    scope: "Send event details to one URL",
  },
  {
    name: "Artifact store",
    icon: Boxes,
    event: "Attach build reports",
    scope: "Write objects in a selected bucket",
  },
];
export function IntegrationDirectory() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(apps[0]);
  const filtered = apps.filter((a) =>
    [a.name, a.event].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const selected = filtered.includes(active) ? active : filtered[0];
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Connector guide · Demo
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Where events go</h2>
          </div>
          <Input
            type="search"
            className="max-w-60"
            aria-label="Find integrations"
            placeholder="Search events or tools"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="grid gap-3 @md:grid-cols-2 @3xl:grid-cols-3">
          {filtered.map((app) => (
            <button
              type="button"
              className="rounded-xl border border-hairline bg-surface-2 p-4 text-start hover:border-muted-foreground aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/5 focus-visible:outline-ring"
              key={app.name}
              aria-pressed={selected === app}
              onClick={() => setActive(app)}
            >
              <app.icon className="mb-6 text-neon-cyan" />
              <strong>{app.name}</strong>
              <p className="text-xs text-muted-foreground mt-1">{app.event}</p>
            </button>
          ))}
        </div>
      </div>
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-surface-2 p-5 rounded-b-2xl"
        aria-live="polite"
      >
        {selected ? (
          <>
            <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
              {selected.name}
            </span>
            <p>{selected.scope}</p>
          </>
        ) : (
          <>
            <p>No matching integrations</p>
            <Button type="button" size="sm" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
