"use client";
import { useState } from "react";
import { Braces, Play } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { CopyButton } from "@/registry/ui/copy-button";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const routes = [
  { path: "/v1/regions", body: ["fra", "sin", "sfo"] },
  { path: "/v1/status", body: { online: true, version: "2.4" } },
  { path: "/v1/unknown", body: { error: "Route not found" } },
];
export function ApiPlayground() {
  const [route, setRoute] = useState(0);
  const [sent, setSent] = useState<number | null>(0);
  const [tab, setTab] = useState("Body");
  const response =
    sent === null
      ? ""
      : tab === "Body"
        ? JSON.stringify(routes[sent].body, null, 2)
        : "Content-Type: application/json\nCache-Control: no-store";
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Braces aria-hidden className="text-neon-pink" />
            API playground
          </h2>
          <span className="text-xs leading-relaxed text-muted-foreground">
            Mock server · Offline
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-hairline bg-surface-1 p-3">
          <span className="font-mono text-sm text-neon-green">GET</span>
          <div className="min-w-0 flex-auto">
            <NativeSelect
              aria-label="Endpoint"
              className="font-mono"
              value={route}
              onChange={(e) => {
                setRoute(+e.target.value);
                setSent(null);
              }}
            >
              {routes.map((r, i) => (
                <option key={r.path} value={i}>
                  {r.path}
                </option>
              ))}
            </NativeSelect>
          </div>
          <Button type="button" variant="primary" onClick={() => setSent(route)}>
            <Play />
            Send
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl
            options={["Body", "Headers"].map((value) => ({ value, label: value }))}
            label="Response view"
            value={tab}
            onValueChange={setTab}
          />
          <span role="status" className={sent === 2 ? "text-neon-yellow" : "text-neon-cyan"}>
            {sent === null ? "Ready" : sent === 2 ? "404 Not Found" : "200 OK"}
          </span>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-1 p-3">
          <div className="mb-3 flex justify-end">
            <CopyButton value={response} disabled={!response} />
          </div>
          <pre className="rounded-xl border border-hairline bg-surface-0 p-4 font-mono text-xs leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] text-neon-cyan">
            {response || "Send to inspect this endpoint."}
          </pre>
        </div>
      </div>
    </section>
  );
}
