"use client";
import { useState } from "react";
import { Activity, Box, Search, Settings } from "lucide-react";
import { CommandBar } from "@/registry/ui/command-bar";
import { KpiCard } from "@/registry/ui/kpi-card";
import { MetricGrid } from "@/registry/ui/metric-grid";
import { ServerCard } from "@/registry/ui/server-card";
import { StatusIndicator } from "@/registry/ui/status-indicator";
import { ActivityStream } from "@/registry/ui/activity-stream";
import { Input } from "@/registry/ui/input";
import { Switch } from "@/registry/ui/switch";

const pages = [
  { name: "Operations", icon: Box },
  { name: "Activity", icon: Activity },
  { name: "Search", icon: Search },
  { name: "Display settings", icon: Settings },
];
const servers = [
  { name: "edge-07", region: "fra-1", cpu: 34, memory: 61, storage: 48 },
  { name: "edge-11", region: "iad-1", cpu: 52, memory: 44, storage: 71 },
];
const events = [
  { title: "edge-11 · Backup complete", detail: "Snapshot verified in iad-1", time: "11:24" },
  { title: "edge-07 · Deploy complete", detail: "Version 3.8.1 is live in fra-1", time: "10:08" },
  { title: "edge-11 · Health check", detail: "All checks passed in iad-1", time: "09:14" },
];

export function DashboardShell() {
  const [page, setPage] = useState("Operations");
  const [query, setQuery] = useState("");
  const [metrics, setMetrics] = useState(true);
  const [storage, setStorage] = useState(true);
  const search = page === "Search" ? query.trim().toLowerCase() : "";
  const systems = servers.filter((s) => (s.name + " " + s.region).includes(search));
  const history = events.filter((e) => (e.title + " " + e.detail).toLowerCase().includes(search));
  return (
    <div className="@container overflow-hidden rounded-[18px] border border-hairline bg-surface-0">
      <div className="grid min-h-[520px] @lg:grid-cols-[72px_1fr]">
        <nav
          aria-label="Demo dashboard"
          className="flex items-center justify-center gap-3 border-b border-hairline bg-surface-1 p-4 @lg:flex-col @lg:justify-start @lg:border-e @lg:border-b-0"
        >
          {pages.map(({ name, icon: Icon }) => (
            <button
              type="button"
              key={name}
              onClick={() => setPage(name)}
              aria-label={name}
              title={name}
              aria-pressed={page === name}
              className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-hairline text-muted-foreground hover:text-foreground focus-visible:outline-ring aria-pressed:border-neon-pink/40 aria-pressed:text-neon-pink"
            >
              <Icon aria-hidden className="h-4 w-4" />
            </button>
          ))}
        </nav>
        <div className="min-w-0 p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Control plane · Demo
              </div>
              <h3 className="mt-1 font-mono text-xl font-bold text-foreground">{page}</h3>
            </div>
            <StatusIndicator status="online">All systems nominal</StatusIndicator>
          </div>
          {page === "Operations" && (
            <>
              <CommandBar
                shortcut={null}
                onClick={() => {
                  setPage("Search");
                  setQuery("");
                }}
              >
                Search systems and events…
              </CommandBar>
              {metrics && (
                <MetricGrid className="mt-5 sm:grid-cols-1 lg:grid-cols-1 @xl:grid-cols-2 @5xl:grid-cols-4">
                  <KpiCard label="Requests" value="14.2K" delta="+8.4%" trend="up" accent="green" />
                  <KpiCard label="Latency" value="84ms" delta="-7ms" trend="down" accent="cyan" />
                  <KpiCard label="Errors" value="0.4%" delta="-0.1%" trend="down" accent="green" />
                  <KpiCard label="Regions" value="12" delta="+1" trend="up" accent="cyan" />
                </MetricGrid>
              )}
            </>
          )}
          {page === "Search" && (
            <Input
              type="search"
              aria-label="Filter systems and events"
              placeholder="Search edge-07 or backup…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          )}
          {page === "Search" && !systems.length && !history.length && (
            <p role="status" className="mt-5 text-sm text-muted-foreground">
              No matching systems or events.
            </p>
          )}
          {(page === "Operations" || page === "Search") && systems.length > 0 && (
            <div className="mt-5 grid gap-4 @3xl:grid-cols-2">
              {systems.map((server) => (
                <ServerCard
                  key={server.name}
                  {...server}
                  storage={storage ? server.storage : undefined}
                />
              ))}
            </div>
          )}
          {(page === "Activity" || page === "Search") && history.length > 0 && (
            <ActivityStream
              className="mt-6"
              items={history.map((e) => ({ ...e, status: "online" }))}
            />
          )}
          {page === "Display settings" && (
            <div className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                Customize the Operations view for this demo session.
              </p>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-1 p-4">
                Summary metrics
                <Switch checked={metrics} onCheckedChange={setMetrics} />
              </label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-1 p-4">
                Storage usage
                <Switch checked={storage} onCheckedChange={setStorage} />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
