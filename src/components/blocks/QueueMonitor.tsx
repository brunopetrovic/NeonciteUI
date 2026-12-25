"use client";
import { useState } from "react";
import { ListRestart, Play, RotateCcw } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Progress } from "@/registry/ui/progress";

const pending = [
  { id: "A91", task: "Transcode preview", seconds: 32 },
  { id: "A92", task: "Scale thumbnail", seconds: 8 },
  { id: "A93", task: "Extract metadata", seconds: 12 },
  { id: "A94", task: "Prepare archive", seconds: 62 },
];
export function QueueMonitor() {
  const [jobs, setJobs] = useState(pending);
  const [done, setDone] = useState(0);
  const next = jobs[0];
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ListRestart className="text-neon-pink" aria-hidden />
            Media queue
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Worker demo
          </span>
        </div>
        <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs leading-relaxed text-muted-foreground">Remaining work</p>
              <p className="font-mono text-3xl tracking-tight tabular-nums">
                {jobs.reduce((sum, j) => sum + j.seconds, 0)}s
              </p>
            </div>
            <div role="status" className="font-mono text-xs tracking-wide text-neon-cyan">
              {done} / {pending.length} complete
            </div>
          </div>
          <Progress
            className="mt-4"
            aria-label="Queue processed"
            value={(100 * done) / pending.length}
          />
        </div>
        <ol className="divide-y divide-hairline">
          {jobs.map((j, i) => (
            <li className="flex flex-wrap items-center justify-between gap-2 py-3" key={j.id}>
              <div>
                <p>{j.task}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  #{j.id} · {j.seconds}s
                </p>
              </div>
              {i ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={"Prioritize " + j.task}
                  onClick={() => setJobs([j, ...jobs.filter((other) => other !== j)])}
                >
                  Prioritize
                </Button>
              ) : (
                <span className="font-mono text-xs tracking-wide text-neon-cyan">Up next</span>
              )}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setJobs(pending);
              setDone(0);
            }}
          >
            <RotateCcw />
            Reset
          </Button>
          <Button
            type="button"
            disabled={!next}
            variant="primary"
            size="sm"
            onClick={() => {
              setJobs(jobs.slice(1));
              setDone(done + 1);
            }}
          >
            <Play />
            Process next
          </Button>
        </div>
      </div>
    </section>
  );
}
