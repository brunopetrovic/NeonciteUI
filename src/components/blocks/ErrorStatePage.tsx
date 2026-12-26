"use client";
import { useState } from "react";
import { AlertTriangle, Home, RotateCcw, CircleCheck } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { DiagnosticPanel } from "@/registry/ui/diagnostic-panel";

export function ErrorStatePage() {
  const [view, setView] = useState<"fault" | "recovered" | "dashboard">("fault");
  const [online, setOnline] = useState(false);
  const dashboard = view === "dashboard";
  const Icon = dashboard ? Home : online ? CircleCheck : AlertTriangle;
  return (
    <div className="@container rounded-[18px] border border-hairline bg-surface-0">
      <div className="mx-auto max-w-2xl p-4 text-center @lg:p-8">
        <div
          className={
            "mx-auto flex h-12 w-12 items-center justify-center rounded-[14px] border " +
            (dashboard
              ? "border-neon-cyan/35 bg-neon-cyan/10 text-neon-cyan"
              : online
                ? "border-neon-green/35 bg-neon-green/10 text-neon-green"
                : "border-neon-red/35 bg-neon-red/10 text-neon-red")
          }
        >
          <Icon aria-hidden className="h-5 w-5" />
        </div>
        <div className="mt-4 font-mono text-[10px] uppercase tracking-[.22em] text-muted-foreground">
          Recovery demo · {online ? "Online" : "Offline"}
        </div>
        <div role="status">
          <h3 className="mt-2 font-mono text-2xl font-bold text-foreground">
            {dashboard
              ? "Operations dashboard"
              : online
                ? "Connection restored"
                : "Unable to reach the control plane"}
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            {dashboard
              ? online
                ? "Latest sample data"
                : "Cached sample from 42 seconds ago. Retry to refresh."
              : online
                ? "The demo gateway responded in 84 ms. You can reopen the dashboard."
                : "The upstream service did not respond. Retry or open the cached dashboard."}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {!online && (
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                setOnline(true);
                if (!dashboard) setView("recovered");
              }}
            >
              <RotateCcw className="h-4 w-4" /> Retry
            </Button>
          )}
          {!dashboard && (
            <Button type="button" variant="outline" onClick={() => setView("dashboard")}>
              <Home className="h-4 w-4" /> Dashboard
            </Button>
          )}
          {(online || dashboard) && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setView("fault");
                setOnline(false);
              }}
            >
              Reset demo
            </Button>
          )}
        </div>
        {dashboard ? (
          <dl className="mt-7 grid gap-3 @lg:grid-cols-3">
            {Object.entries(
              online
                ? { Requests: "14.2K", Latency: "84 ms", Errors: "0.4%" }
                : { Requests: "13.8K", Latency: "99 ms", Errors: "0.7%" },
            ).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-hairline bg-surface-1 p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-2 font-mono text-xl text-neon-cyan">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <DiagnosticPanel
            className="mt-7 text-start"
            items={[
              online
                ? {
                    severity: "pass",
                    title: "API gateway available",
                    detail: "Responded in 84 ms.",
                  }
                : {
                    severity: "error",
                    title: "API gateway unavailable",
                    detail: "Connection timed out after 8s.",
                  },
              { severity: "pass", title: "Client configuration valid" },
              {
                severity: "info",
                title: "Last successful heartbeat",
                detail: online ? "Just now" : "42 seconds ago",
              },
            ]}
          />
        )}
      </div>
    </div>
  );
}
