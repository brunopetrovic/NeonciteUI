"use client";
import { useState } from "react";
import { Clock, Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { NativeSelect } from "@/registry/ui/native-select";
import { CopyButton } from "@/registry/ui/copy-button";

const projects = ["Research", "Design", "Engineering"];
const initial = [
  { id: 1, project: 0, minutes: 90 },
  { id: 2, project: 1, minutes: 60 },
  { id: 3, project: 2, minutes: 120 },
];
const duration = (m: number) => Math.floor(m / 60) + "h " + (m % 60) + "m";
export function TimeLedger() {
  const [entries, setEntries] = useState(initial);
  const [project, setProject] = useState(1);
  const [minutes, setMinutes] = useState(45);
  const total = entries.reduce((n, e) => n + e.minutes, 0);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Clock className="text-neon-pink" aria-hidden />
            Time ledger
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Local demo
          </span>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-1 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span role="status" className="font-mono text-3xl tracking-tight tabular-nums">
              {duration(total)}
            </span>
            <CopyButton
              value={[
                "Project,Minutes",
                ...entries.map((e) => projects[e.project] + "," + e.minutes),
              ].join("\n")}
              idleLabel="Copy CSV"
              disabled={!entries.length}
            />
          </div>
          <div className="my-4 flex h-3 overflow-hidden rounded-full bg-surface-3" aria-hidden>
            {projects.map((p, i) => (
              <div
                key={p}
                className={["bg-neon-cyan", "bg-neon-yellow", "bg-neon-pink"][i]}
                style={{
                  width:
                    (100 *
                      entries.filter((e) => e.project === i).reduce((n, e) => n + e.minutes, 0)) /
                      (total || 1) +
                    "%",
                }}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            {projects.map((p, i) => (
              <span key={p} className="flex flex-wrap items-center gap-2">
                <span
                  className={
                    "size-2 rounded-full " + ["bg-neon-cyan", "bg-neon-yellow", "bg-neon-pink"][i]
                  }
                />
                {p}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <NativeSelect
            aria-label="Project"
            value={project}
            onChange={(e) => setProject(+e.target.value)}
          >
            {projects.map((p, i) => (
              <option key={p} value={i}>
                {p}
              </option>
            ))}
          </NativeSelect>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              aria-label="Subtract 15 minutes"
              onClick={() => setMinutes(minutes - 15)}
              disabled={minutes <= 15}
            >
              <Minus />
            </Button>
            <code>{duration(minutes)}</code>
            <Button
              type="button"
              size="sm"
              aria-label="Add 15 minutes"
              disabled={minutes >= 480}
              onClick={() => setMinutes(minutes + 15)}
            >
              <Plus />
            </Button>
          </div>
          <Button
            type="button"
            size="sm"
            variant="primary"
            onClick={() =>
              setEntries([...entries, { id: (entries.at(-1)?.id ?? 0) + 1, project, minutes }])
            }
          >
            Log time
          </Button>
        </div>
        <ul className="divide-y divide-hairline">
          {entries.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              {projects[e.project]}
              <span className="flex flex-wrap items-center gap-2">
                {duration(e.minutes)}
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={"Remove " + projects[e.project] + " entry " + e.id}
                  onClick={() => setEntries(entries.filter((other) => other !== e))}
                >
                  <Trash2 />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
