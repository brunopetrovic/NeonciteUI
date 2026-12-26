"use client";
import { useState } from "react";
import { BookOpen, Bookmark, FileCode2, Layers } from "lucide-react";
import { Button } from "@/registry/ui/button";
const shelf = [
  {
    icon: BookOpen,
    type: "Playbook",
    name: "Incident handoff",
    body: "Record the impact, the latest verified change and the next decision. Name one person to make it.",
  },
  {
    icon: FileCode2,
    type: "Recipe",
    name: "Token inventory",
    body: "List the colors used by one screen. Group them by role and separate decorative accents from state indicators.",
  },
  {
    icon: Layers,
    type: "Exercise",
    name: "Keyboard map",
    body: "Navigate a checkout using only Tab and Enter. Sketch each focus stop and label unexpected jumps.",
  },
];
export function ResourceShelf() {
  const [saved, setSaved] = useState<string[]>([]);
  const [only, setOnly] = useState(false);
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Reading room
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Field notes</h2>
          </div>
          <Button
            type="button"
            variant={only ? "neon" : "outline"}
            aria-pressed={only}
            onClick={() => setOnly(!only)}
          >
            <Bookmark />
            Saved only ({saved.length})
          </Button>
        </div>
        <div className="grid gap-4 @2xl:grid-cols-3">
          {shelf
            .filter((item) => !only || saved.includes(item.name))
            .map((item) => {
              const active = saved.includes(item.name);
              return (
                <article
                  key={item.name}
                  className="overflow-hidden rounded-xl border border-hairline bg-surface-2"
                >
                  <div className="relative grid h-36 place-items-center overflow-hidden bg-surface-0">
                    <div
                      aria-hidden="true"
                      className="absolute size-48 rotate-45 rounded-3xl border border-neon-cyan/30 ring-8 ring-neon-cyan/5"
                    />
                    <item.icon size={48} strokeWidth={1} className="text-neon-cyan" />
                    <Button
                      type="button"
                      size="icon"
                      className="absolute end-3 top-3"
                      aria-label={`Bookmark ${item.name}`}
                      aria-pressed={active}
                      onClick={() =>
                        setSaved(
                          active ? saved.filter((s) => s !== item.name) : [...saved, item.name],
                        )
                      }
                    >
                      <Bookmark fill={active ? "currentColor" : "none"} />
                    </Button>
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
                      {item.type}
                    </p>
                    <h3 className="my-2 text-lg font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.body}</p>
                  </div>
                </article>
              );
            })}
        </div>
        {only && !saved.length && (
          <p role="status" className="rounded-xl border border-hairline bg-surface-0 p-4">
            No saved notes. Turn off Saved only to browse the shelf.
          </p>
        )}
      </div>
    </section>
  );
}
