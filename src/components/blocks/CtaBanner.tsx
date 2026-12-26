"use client";
import { useState } from "react";
import { Copy, ArrowUpRight } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Badge } from "@/registry/ui/badge";
const managers = [
  { name: "npm", runner: "npx" },
  { name: "pnpm", runner: "pnpm dlx" },
  { name: "yarn", runner: "yarn dlx" },
];
export function CtaBanner() {
  const [manager, setManager] = useState("npm");
  const [message, setMessage] = useState("");
  const command = `${managers.find((m) => m.name === manager)!.runner} neoncite add button card dialog`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setMessage(`Copied the ${manager} command.`);
    } catch {
      setMessage("Copy the command above manually.");
    }
  }
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere] overflow-hidden">
      <div className="grid items-center gap-8 bg-linear-to-br from-neon-pink/10 via-transparent to-neon-cyan/5 p-6 @xl:p-10 @3xl:grid-cols-2">
        <div>
          <Badge variant="pink">Source install</Badge>
          <h2 className="my-4 text-[clamp(1.65rem,4cqw,3rem)] font-semibold leading-tight tracking-tight">
            Start with a button.
            <br />
            Build a dialog.
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Add the components to an initialized project. Edit the TSX files alongside your
            application code.
          </p>
          <Button type="button" asChild variant="outline" size="sm">
            <a href="https://neoncite-ui.thorus.workers.dev/docs/installation">
              Setup guide <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4">
          <SegmentedControl
            label="Package manager"
            options={managers.map((m) => ({ value: m.name, label: m.name }))}
            value={manager}
            onValueChange={(name) => {
              setManager(name);
              setMessage("");
            }}
          />
          <code className="my-6 block select-all text-neon-cyan">{command}</code>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <Button type="button" variant="neon" size="sm" onClick={copy}>
              <Copy />
              Copy command
            </Button>
            <span className="text-xs text-muted-foreground" role="status">
              {message}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
