"use client";
import { useState } from "react";
import { Grid2X2, Plus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { NativeSelect } from "@/registry/ui/native-select";

const quadrants = [
  { name: "Do now", description: "Important · Urgent", tone: "text-neon-pink" },
  { name: "Schedule", description: "Important · Later", tone: "text-neon-cyan" },
  { name: "Delegate", description: "Lower impact · Urgent", tone: "text-neon-yellow" },
  { name: "Defer", description: "Lower impact · Later", tone: "text-muted-foreground" },
];
const seed = [
  { id: 1, title: "Review urgent patch", lane: 0 },
  { id: 2, title: "Plan customer interviews", lane: 1 },
  { id: 3, title: "Book workshop space", lane: 2 },
  { id: 4, title: "Refresh slide styles", lane: 3 },
];
export function PriorityMatrix() {
  const [tasks, setTasks] = useState(seed);
  const [draft, setDraft] = useState("");
  const [lane, setLane] = useState(0);
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Grid2X2 className="text-neon-cyan" aria-hidden />
            Priority matrix
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Local · {tasks.length} tasks
          </span>
        </div>
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setTasks([...tasks, { lane, title: draft.trim(), id: tasks.length + 1 }]);
            setDraft("");
          }}
        >
          <Input
            className="min-w-0 flex-auto @xl:w-40"
            aria-label="New task"
            placeholder="Add a task"
            maxLength={60}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <NativeSelect
            aria-label="Initial priority"
            value={lane}
            onChange={(e) => setLane(+e.target.value)}
          >
            {quadrants.map((q, i) => (
              <option key={q.name} value={i}>
                {q.name}
              </option>
            ))}
          </NativeSelect>
          <Button type="submit" disabled={!draft.trim()} variant="primary">
            <Plus />
            Add
          </Button>
        </form>
        <div className="grid gap-3 @xl:grid-cols-2">
          {quadrants.map((q, i) => (
            <article key={q.name} className="rounded-xl border border-hairline bg-surface-1 p-4">
              <h3 className={q.tone}>{q.name}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{q.description}</p>
              {tasks
                .filter((t) => t.lane === i)
                .map((t) => (
                  <div
                    key={t.id}
                    className="mt-3 space-y-3 rounded-lg border border-hairline bg-surface-2 p-3"
                  >
                    <p className="[overflow-wrap:anywhere]">{t.title}</p>
                    <NativeSelect
                      aria-label={"Move " + t.title}
                      value={i}
                      onChange={(e) =>
                        setTasks(
                          tasks.map((item) =>
                            item === t ? { ...item, lane: +e.target.value } : item,
                          ),
                        )
                      }
                    >
                      {quadrants.map((item, n) => (
                        <option key={item.name} value={n}>
                          {item.name}
                        </option>
                      ))}
                    </NativeSelect>
                  </div>
                ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
