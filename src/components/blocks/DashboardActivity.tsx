"use client";
import { useId, useState } from "react";
import { Badge } from "@/registry/ui/badge";
import { Button } from "@/registry/ui/button";
import { Separator } from "@/registry/ui/separator";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/registry/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";

// Sample data for this installable block.
const chartData = [
  { name: "Mon", requests: 4000, latency: 240 },
  { name: "Tue", requests: 3000, latency: 139 },
  { name: "Wed", requests: 2000, latency: 980 },
  { name: "Thu", requests: 2780, latency: 390 },
  { name: "Fri", requests: 1890, latency: 480 },
  { name: "Sat", requests: 2390, latency: 380 },
  { name: "Sun", requests: 3490, latency: 430 },
];

const chartConfig = {
  requests: { label: "Requests", color: "var(--neon-pink)" },
  latency: { label: "Latency (ms)", color: "var(--neon-cyan)" },
};

const csv = [
  "Day,Requests,Latency (ms)",
  ...chartData.map((row) => [row.name, row.requests, row.latency].join(",")),
].join("\r\n");

export function DashboardActivity() {
  const [logs, setLogs] = useState(false);
  const id = useId();

  return (
    <div className="@container rounded-[20px] border border-[color:var(--hairline)] bg-[color:var(--surface-0)] overflow-hidden">
      <header className="px-6 py-4 border-b border-[color:var(--hairline)] bg-[color:var(--surface-1)] flex items-center justify-between">
        <div>
          <h3 className="text-[16px] font-semibold neon-white">Network Activity</h3>
          <p className="text-[12px] text-muted-foreground">
            Requests and latency over the last 7 days
          </p>
        </div>
        <Badge variant="pink">Demo</Badge>
      </header>

      <div className="grid @3xl:grid-cols-[minmax(13rem,1fr)_3fr] divide-y @3xl:divide-y-0 @3xl:divide-x divide-[color:var(--hairline)]">
        {/* Sidebar Metrics */}
        <div className="p-6 space-y-6  bg-[color:var(--surface-1)]/50">
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Total Requests
            </span>
            <div className="text-[32px] font-mono font-bold neon-white tabular-nums tracking-tighter">
              {chartData.reduce((total, row) => total + row.requests, 0).toLocaleString("en-US")}
            </div>
            <div className="flex items-center gap-1.5 text-[12px]">
              <span className="text-[var(--neon-green)]">↑ 12%</span>
              <span className="text-muted-foreground">vs last week</span>
            </div>
          </div>
          <Separator />
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Avg Latency
            </span>
            <div className="text-[32px] font-mono font-bold neon-cyan tabular-nums tracking-tighter">
              {Math.round(
                chartData.reduce((total, row) => total + row.latency, 0) / chartData.length,
              )}
              ms
            </div>
            <div className="flex items-center gap-1.5 text-[12px]">
              <span className="text-[var(--neon-green)]">↓ 8ms</span>
              <span className="text-muted-foreground">vs last week</span>
            </div>
          </div>
          <Separator />
          <div className="space-y-4 pt-2">
            <Button
              type="button"
              aria-controls={id}
              onClick={() => setLogs(!logs)}
              variant="primary"
              className="w-full"
            >
              {logs ? "View chart" : "View logs"}
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a
                download="network-activity.csv"
                href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
              >
                Export CSV
              </a>
            </Button>
          </div>
        </div>

        {/* Chart Area */}
        <div id={id} className="min-w-0 p-4 @lg:p-6">
          {logs ? (
            <table className="w-full text-start font-mono text-xs tabular-nums">
              <caption className="mb-3 text-start text-neon-cyan">Daily network logs</caption>
              <thead className="text-muted-foreground">
                <tr>
                  <th scope="col" className="text-start">
                    Day
                  </th>
                  <th scope="col" className="text-end">
                    Requests
                  </th>
                  <th scope="col" className="text-end">
                    Latency
                  </th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((row) => (
                  <tr key={row.name} className="border-b border-hairline">
                    <th scope="row" className="py-3 text-start">
                      {row.name}
                    </th>
                    <td className="text-end">{row.requests.toLocaleString("en-US")}</td>
                    <td className="text-end">{row.latency} ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <ChartContainer config={chartConfig} className="w-full h-[300px]">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={id + "-requests"} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--neon-pink)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--neon-pink)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id={id + "-latency"} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--neon-cyan)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--neon-cyan)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline)" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                  dx={-10}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="var(--neon-pink)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={"url(#" + id + "-requests)"}
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="latency"
                  stroke="var(--neon-cyan)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={"url(#" + id + "-latency)"}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </div>
      </div>
    </div>
  );
}
