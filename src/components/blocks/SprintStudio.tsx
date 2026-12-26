"use client";
import { useLayoutEffect, useRef, useState } from "react";
import {
  Layers3,
  Plus,
  Search,
  RotateCcw,
  CheckCheck,
  CircleDashed,
  CircleDot,
  CircleCheck,
} from "lucide-react";
import { useLayoutMotion } from "@/registry/ui/motion-control";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { NativeSelect } from "@/registry/ui/native-select";
import { Progress } from "@/registry/ui/progress";
import { SegmentedControl } from "@/registry/ui/segmented-control";

const lanes = [
  { name: "Backlog", icon: CircleDashed, tone: "text-muted-foreground" },
  { name: "In progress", icon: CircleDot, tone: "text-neon-yellow" },
  { name: "Completed", icon: CircleCheck, tone: "text-neon-green" },
];
const team = ["Mina", "Rio", "Lev"];
const seed = [
  { id: 24, title: "Test the offline queue on mobile", owner: "Rio", points: 3, lane: 0 },
  { id: 23, title: "Add a status badge to the footer", owner: "Mina", points: 2, lane: 0 },
  { id: 22, title: "Profile the import pipeline", owner: "Lev", points: 5, lane: 1 },
  { id: 21, title: "Polish empty search results", owner: "Rio", points: 2, lane: 1 },
  { id: 20, title: "Map the new approval flow", owner: "Mina", points: 3, lane: 2 },
  { id: 19, title: "Audit focus order in settings", owner: "Lev", points: 1, lane: 2 },
];
type Issue = (typeof seed)[number];
function sum(list: Issue[]) {
  return list.reduce((n, i) => n + i.points, 0);
}

export function SprintStudio() {
  const [issues, setIssues] = useState(seed);
  const [member, setMember] = useState("Everyone");
  const [filter, setFilter] = useState("");
  const [view, setView] = useState("Board");
  const [draft, setDraft] = useState("");
  const [owner, setOwner] = useState(team[0]);
  const [points, setPoints] = useState(2);
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState("Local demo · Changes last until reload");
  const shown = issues.filter(
    (i) =>
      (member === "Everyone" || i.owner === member) &&
      ("NX-" + i.id + " " + i.title).toLowerCase().includes(filter.trim().toLowerCase()),
  );
  const done = shown.filter((i) => i.lane === 2);
  const ratio = sum(shown) ? Math.round((sum(done) * 100) / sum(shown)) : 0;
  const board = useLayoutMotion<HTMLDivElement>(issues, "data-issue-id");
  const focus = useRef<number | null>(null);

  // Crossing lanes remounts the card. Restore the original control so keyboard
  // navigation continues in the destination lane.
  useLayoutEffect(() => {
    if (focus.current === null) return;
    const selector = '[data-issue-id="' + focus.current + '"] select';
    board.ref.current?.querySelector<HTMLSelectElement>(selector)?.focus();
    focus.current = null;
  }, [issues, board.ref]);

  function move(issue: Issue, lane: number, control: HTMLSelectElement) {
    board.capture(String(issue.id));
    if (document.activeElement === control) focus.current = issue.id;
    setIssues(issues.map((i) => (i.id === issue.id ? { ...i, lane } : i)));
    setNotice("NX-" + issue.id + " moved to " + lanes[lane].name);
  }
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface-1 px-4 py-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <Layers3 className="text-neon-pink" aria-hidden />
          Sprint studio
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            options={["Board", "Workload"].map((value) => ({ value, label: value }))}
            label="Workspace view"
            value={view}
            onValueChange={setView}
          />
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-label="Reset demo sprint"
            onClick={() => {
              setIssues(seed);
              setFilter("");
              setMember("Everyone");
              setDraft("");
              setAdding(false);
              setView("Board");
              setNotice("Demo sprint restored");
            }}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
              Cycle 08 / Platform
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">Offline experience</h3>
          </div>
          <Button
            type="button"
            size="sm"
            variant="primary"
            aria-expanded={adding}
            onClick={() => setAdding(!adding)}
          >
            <Plus />
            New issue
          </Button>
        </div>
        {adding && (
          <form
            className="flex flex-wrap items-end gap-3 rounded-xl border border-neon-pink/30 bg-surface-1 p-4"
            onSubmit={(e) => {
              e.preventDefault();
              const id = issues[0].id + 1;
              setIssues([{ id, title: draft.trim(), owner, points, lane: 0 }, ...issues]);
              setMember("Everyone");
              setFilter("");
              setView("Board");
              setAdding(false);
              setDraft("");
              setNotice("Created NX-" + id);
            }}
          >
            <label className="grid min-w-0 flex-auto gap-2 text-xs">
              Title
              <Input
                value={draft}
                required
                maxLength={96}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            <label className="grid gap-2 text-xs text-muted-foreground">
              Owner
              <NativeSelect value={owner} onChange={(e) => setOwner(e.target.value)}>
                {team.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </NativeSelect>
            </label>
            <label className="grid gap-2 text-xs text-muted-foreground">
              Points
              <NativeSelect value={points} onChange={(e) => setPoints(+e.target.value)}>
                {[1, 2, 3, 5, 8].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </NativeSelect>
            </label>
            <Button type="submit" disabled={!draft.trim()} variant="neon">
              Create
            </Button>
          </form>
        )}
        <div className="rounded-xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 via-surface-1 to-surface-1 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex flex-wrap items-center gap-2">
              <CheckCheck aria-hidden className="text-neon-cyan" />
              {done.length} of {shown.length} issues done
            </span>
            <span className="font-mono text-xs tracking-wide text-neon-cyan">
              {sum(done)} / {sum(shown)} pts · {ratio}%
            </span>
          </div>
          <Progress className="mt-4" aria-label="Visible sprint points completed" value={ratio} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="relative min-w-0 flex-auto">
            <Search
              aria-hidden
              size={16}
              className="absolute start-3 top-3 text-muted-foreground"
            />
            <Input
              type="search"
              className="ps-10"
              aria-label="Search issues"
              placeholder="Search title or ID"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </label>
          <NativeSelect
            aria-label="Filter by owner"
            value={member}
            onChange={(e) => setMember(e.target.value)}
          >
            {["Everyone", ...team].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </NativeSelect>
        </div>
        {!shown.length ? (
          <div className="rounded-xl border border-hairline bg-surface-1 p-4">
            No matching issues.{" "}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setMember("Everyone");
                setFilter("");
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : view === "Board" ? (
          <div ref={board.ref} className="isolate grid gap-3 @3xl:grid-cols-3">
            {lanes.map(({ name, icon: Icon, tone }, index) => {
              const list = shown.filter((i) => i.lane === index);
              return (
                <div
                  key={name}
                  className="min-w-0 space-y-3 rounded-xl border border-hairline bg-surface-1 p-3"
                >
                  <h4 className="flex flex-wrap items-center gap-2">
                    <Icon size={16} className={tone} aria-hidden />
                    {name}
                    <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                      {list.length}
                    </span>
                  </h4>
                  {list.map((i) => (
                    <article
                      key={i.id}
                      data-issue-id={i.id}
                      className="relative space-y-3 rounded-xl border border-hairline bg-surface-2 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs tracking-wide text-neon-cyan">
                          NX-{i.id}
                        </span>
                        <span className="text-xs leading-relaxed text-muted-foreground">
                          {i.points} pts
                        </span>
                      </div>
                      <p className="min-h-10 font-medium [overflow-wrap:anywhere]">{i.title}</p>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="grid size-7 shrink-0 place-items-center rounded-full bg-neon-purple/20 text-xs"
                          title={i.owner}
                        >
                          <span aria-hidden>{i.owner[0]}</span>
                          <span className="sr-only">{i.owner}</span>
                        </span>
                        <NativeSelect
                          className="h-8 text-xs"
                          aria-label={"Move NX-" + i.id}
                          value={index}
                          onChange={(e) => move(i, +e.target.value, e.currentTarget)}
                        >
                          {lanes.map((l, n) => (
                            <option value={n} key={l.name}>
                              {l.name}
                            </option>
                          ))}
                        </NativeSelect>
                      </div>
                    </article>
                  ))}
                  {!list.length && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      No issues in this lane
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-hairline bg-surface-1 p-4">
            {team
              .filter((t) => member === "Everyone" || member === t)
              .map((t) => {
                const list = shown.filter((i) => i.owner === t);
                return (
                  <div className="space-y-3 border-b border-hairline py-4 last:border-none" key={t}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <strong>{t}</strong>
                      <span className="font-mono text-xs tracking-wide text-neon-cyan">
                        {sum(list)} pts
                      </span>
                    </div>
                    <div className="flex h-3 overflow-hidden rounded-full bg-surface-3" aria-hidden>
                      {lanes.map((l, n) => (
                        <span
                          key={l.name}
                          className={["bg-muted-foreground", "bg-neon-yellow", "bg-neon-green"][n]}
                          style={{
                            width:
                              (100 * sum(list.filter((i) => i.lane === n))) /
                                Math.max(
                                  ...team.map((a) => sum(shown.filter((i) => i.owner === a))),
                                ) +
                              "%",
                          }}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {lanes.map((l, n) => (
                        <span
                          key={l.name}
                          className="text-xs leading-relaxed text-muted-foreground"
                        >
                          {l.name} · {sum(list.filter((i) => i.lane === n))} pts
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}
        <p role="status" className="text-xs leading-relaxed text-muted-foreground">
          {notice}
        </p>
      </div>
    </section>
  );
}
