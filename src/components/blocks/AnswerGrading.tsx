"use client";
import { useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { CopyButton } from "@/registry/ui/copy-button";

const tasks = [
  {
    question: "How do I undo the last change?",
    reply: "Use Undo in the Edit menu, or press Ctrl+Z (⌘Z on Mac).",
  },
  { question: "Can I export a draft?", reply: "Open your project and choose Export." },
  {
    question: "Where are backups?",
    reply: "Open Settings, then History. Choose a snapshot and preview it before restoring.",
  },
];
const criteria = ["Correct", "Complete", "Clear"];
export function AnswerGrading() {
  const [index, setIndex] = useState(0);
  const [grades, setGrades] = useState<number[][]>(tasks.map(() => []));
  const task = tasks[index];
  const score = grades[index];
  const total = grades.flat().length;
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <ClipboardCheck className="text-neon-green" aria-hidden />
            Answer grading
          </h2>
          <span className="rounded-full border border-hairline bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            Sample set · {total}/9 checks
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {tasks.map((t, i) => (
            <button
              type="button"
              className="rounded-lg border border-hairline bg-surface-1 px-3 py-2 text-xs hover:border-neon-cyan focus-visible:outline-ring aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
              key={t.question}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              Q{i + 1} · {grades[i].length}/3
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-hairline bg-surface-1 p-4">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.15em] text-neon-pink">
            Question
          </p>
          <h3 className="mt-2 mb-5 text-lg font-medium">{task.question}</h3>
          <p className="font-mono text-xs tracking-wide text-neon-cyan">Candidate answer</p>
          <p className="mt-2 leading-6">{task.reply}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {criteria.map((criterion, i) => (
            <label
              key={criterion}
              className="flex items-center gap-2 rounded-lg border border-hairline bg-surface-1 p-3"
            >
              <input
                type="checkbox"
                className="size-4 accent-neon-cyan"
                checked={score.includes(i)}
                onChange={(e) =>
                  setGrades(
                    grades.map((g, n) =>
                      n !== index
                        ? g
                        : e.target.checked
                          ? [...score, i]
                          : score.filter((c) => c !== i),
                    ),
                  )
                }
              />
              {criterion}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs leading-relaxed text-muted-foreground">
            Select every criterion met.
          </span>
          <CopyButton
            idleLabel="Copy grades"
            value={JSON.stringify(
              tasks.map((t, i) => ({ ...t, passed: grades[i].map((n) => criteria[n]) })),
              null,
              2,
            )}
          />
        </div>
      </div>
    </section>
  );
}
