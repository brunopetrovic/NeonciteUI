"use client";
import { useState } from "react";
import { Rocket, GitBranch, Box, Clock, CircleCheck, Undo2 } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Progress } from "@/registry/ui/progress";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const builds = [
  { id: "2.8.0", title: "New routing engine", ref: "901ea72", size: 148, tests: 242 },
  { id: "2.7.1", title: "Fix retry delay", ref: "80ad061", size: 152, tests: 239 },
  { id: "2.7.0", title: "Edge cache", ref: "9ab428c", size: 151, tests: 238 },
];
const baseline = { Staging: 1, Production: 2 };
type Target = keyof typeof baseline;
const checks = ["Verified smoke tests", "Reviewed migrations", "Confirmed recovery plan"];
export function ReleaseCenter() {
  const [target, setTarget] = useState<Target>("Staging");
  const [current, setCurrent] = useState(baseline);
  const [selected, setSelected] = useState(0);
  const [approved, setApproved] = useState<string[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [view, setView] = useState("Prepare");
  const build = builds[selected];
  const live = builds[current[target]];
  const eligible = target === "Staging" || selected === current.Staging;
  const ready = eligible && build !== live && checks.every((c) => approved.includes(c));
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="p-5">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Rocket aria-hidden className="text-neon-pink" />
            Release center
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Edge relay · Deployment simulator
          </p>
        </div>
        <div className="px-5 pb-3 @xl:pt-3">
          <SegmentedControl
            options={["Prepare", "History"].map((value) => ({ value, label: value }))}
            label="Release workspace"
            value={view}
            onValueChange={setView}
          />
        </div>
      </div>
      <div className="grid border-y border-hairline bg-surface-1 @xl:grid-cols-2">
        {(["Staging", "Production"] as const).map((env) => (
          <button
            type="button"
            key={env}
            aria-pressed={target === env}
            onClick={() => {
              setTarget(env);
              setApproved([]);
              setView("Prepare");
            }}
            className="space-y-4 border-b-2 border-transparent p-5 text-start hover:bg-surface-2 aria-pressed:border-neon-cyan aria-pressed:bg-gradient-to-r aria-pressed:from-neon-cyan/10"
          >
            <span className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex flex-wrap items-center gap-2">
                <Box size={18} aria-hidden />
                {env}
              </span>
              <span className="font-mono text-xs tracking-wide text-neon-cyan">● Online</span>
            </span>
            <span className="flex flex-wrap items-center justify-between gap-3">
              <strong className="font-mono text-xl tabular-nums">v{builds[current[env]].id}</strong>
              <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                {builds[current[env]].size} kB
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="space-y-5 p-4 @lg:p-7">
        {view === "Prepare" ? (
          <div className="grid gap-5 @2xl:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-base font-medium tracking-tight">Choose a build</h3>
              {builds.map((b, i) => (
                <button
                  type="button"
                  key={b.id}
                  className="w-full space-y-3 rounded-xl border border-hairline bg-surface-1 p-4 text-start hover:border-neon-pink aria-pressed:border-neon-pink aria-pressed:bg-neon-pink/5"
                  aria-pressed={i === selected}
                  onClick={() => {
                    setSelected(i);
                    setApproved([]);
                  }}
                >
                  <span className="flex flex-wrap items-center justify-between gap-3">
                    <strong>{b.title}</strong>
                    <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                      v{b.id}
                    </span>
                  </span>
                  <span className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex flex-wrap items-center gap-2">
                      <GitBranch aria-hidden size={14} />
                      {b.ref}
                    </span>
                    <span className="text-xs text-neon-green">{b.tests} tests passed</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="text-base font-medium tracking-tight">{target} checklist</h3>
              <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
                <p className="font-mono text-xs tracking-wide text-neon-cyan">
                  v{live.id} → v{build.id}
                </p>
                <p className="my-3 text-xl font-semibold">
                  {build.size - live.size > 0 ? "+" : ""}
                  {build.size - live.size} kB
                </p>
                <Progress
                  aria-label="Review progress"
                  value={(approved.length / checks.length) * 100}
                />
              </div>
              {checks.map((c) => (
                <label key={c} className="flex flex-wrap items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-neon-pink"
                    checked={approved.includes(c)}
                    onChange={(e) =>
                      setApproved(
                        e.target.checked ? [...approved, c] : approved.filter((a) => a !== c),
                      )
                    }
                  />
                  {c}
                </label>
              ))}
              <Button
                type="button"
                className="w-full"
                variant="primary"
                disabled={!ready}
                onClick={() => {
                  setCurrent({ ...current, [target]: selected });
                  setLog([target + " · v" + live.id + " → v" + build.id, ...log]);
                  setApproved([]);
                }}
              >
                {selected > current[target] ? (
                  <>
                    <Undo2 />
                    Simulate revert
                  </>
                ) : (
                  <>
                    <Rocket />
                    Simulate deploy
                  </>
                )}
              </Button>
              <p role="status" className="text-xs leading-relaxed text-muted-foreground">
                {build === live
                  ? "This build is live in " + target
                  : !eligible
                    ? "Deploy this build to staging before production."
                    : ready
                      ? "Ready for " + target
                      : "Complete the review to proceed."}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <Clock aria-hidden />
              Deployment history
            </h3>
            {!log.length && <p>No releases simulated yet.</p>}
            {log.map((entry, i) => (
              <div
                className="rounded-xl border border-hairline bg-surface-1 p-4"
                key={log.length - i}
              >
                <p className="flex flex-wrap items-center gap-2">
                  <CircleCheck aria-hidden className="text-neon-green" size={18} />#{log.length - i}{" "}
                  · {entry}
                </p>
              </div>
            ))}
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setCurrent(baseline);
                setApproved([]);
                setLog([]);
                setTarget("Staging");
                setSelected(0);
                setView("Prepare");
              }}
            >
              Reset demo
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
