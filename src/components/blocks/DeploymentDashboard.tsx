"use client";
import { useState } from "react";
import { ActivityStream, type ActivityItem } from "@/registry/ui/activity-stream";
import { Button } from "@/registry/ui/button";
import { DeploymentStatus } from "@/registry/ui/deployment-status";
import { DiagnosticPanel } from "@/registry/ui/diagnostic-panel";

const events: ActivityItem[] = [
  { title: "api-edge deployed", detail: "12 regions updated", time: "14:20", status: "online" },
  { title: "worker-sync build started", detail: "Cache restored", time: "14:22", status: "info" },
  {
    title: "Latency check passed",
    detail: "p95 dropped to 171 ms",
    time: "14:23",
    status: "online",
  },
  {
    title: "worker-sync deployed",
    detail: "Preview build started",
    time: "14:24",
    status: "online",
  },
  {
    title: "console preview ready",
    detail: "All release checks passed",
    time: "14:25",
    status: "online",
  },
];
const actions = ["Recheck latency", "Deploy worker", "Finish preview", "Reset demo"];
export function DeploymentDashboard() {
  const [stage, setStage] = useState(0);
  const history = events.slice(0, stage + 2).reverse();
  return (
    <div className="@container rounded-[18px] border border-hairline bg-surface-0">
      <div className="grid gap-4 p-5 @3xl:grid-cols-[1.1fr_.9fr]">
        <div className="min-w-0">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Deployments · Simulation
          </div>
          <div className="space-y-3">
            <DeploymentStatus
              name="api-edge"
              environment="production"
              status="ready"
              commit="9f31a2c"
              duration="52s"
            />
            <DeploymentStatus
              name="worker-sync"
              environment="production"
              status={stage >= 2 ? "ready" : "building"}
              commit="5a7d104"
              duration={stage >= 2 ? "31s" : "18s"}
            />
            <DeploymentStatus
              name="console"
              environment="preview"
              status={stage === 3 ? "ready" : stage === 2 ? "building" : "queued"}
              commit="83bb0d2"
              duration={stage === 3 ? "24s" : undefined}
            />
          </div>
          <div className="mt-5" aria-live="polite">
            <ActivityStream items={history.slice(0, 3)} />
          </div>
        </div>
        <div className="space-y-4">
          <DiagnosticPanel
            title="Release diagnostics"
            items={[
              { severity: "pass", title: "Typecheck" },
              { severity: "pass", title: "Registry integrity" },
              {
                severity: stage ? "pass" : "warning",
                title: "p95 latency",
                detail: (stage ? "171" : "184") + " ms, target 180 ms",
              },
              { severity: "pass", title: "Artifact parity" },
            ]}
          />
          <Button
            type="button"
            variant={stage === 3 ? "outline" : "neon"}
            className="w-full"
            onClick={() => setStage((stage + 1) % actions.length)}
          >
            {actions[stage]}
          </Button>
        </div>
      </div>
    </div>
  );
}
