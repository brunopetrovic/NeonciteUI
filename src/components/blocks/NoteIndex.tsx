"use client";
import { useState } from "react";
import { NotebookPen, Pin, Plus } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Textarea } from "@/registry/ui/textarea";
import { CopyButton } from "@/registry/ui/copy-button";

const notes = [
  {
    id: 1,
    title: "Design critique",
    body: "Bring three layouts to the next review. Compare density, touch targets and focus states.",
    pinned: true,
  },
  { id: 2, title: "Research", body: "Ask which step felt slowest and why.", pinned: false },
  { id: 3, title: "Reading list", body: "Read about variable font axes.", pinned: false },
];
export function NoteIndex() {
  const [items, setItems] = useState(notes);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(1);
  const visible = items
    .filter((n) => (n.title + " " + n.body).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  const note = visible.find((n) => n.id === active) ?? visible[0];
  function edit(patch: Partial<typeof note>) {
    setItems(items.map((n) => (n.id === note.id ? { ...n, ...patch } : n)));
    setQuery("");
    setActive(note.id);
  }
  return (
    <section className="@container overflow-hidden rounded-2xl border border-hairline bg-surface-0 text-sm text-foreground">
      <div className="space-y-5 p-4 @lg:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <NotebookPen className="text-neon-yellow" aria-hidden />
            Field notes
          </h2>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              const id = items.length + 1;
              setItems([{ id, title: "", body: "", pinned: false }, ...items]);
              setQuery("");
              setActive(id);
            }}
          >
            <Plus />
            New note
          </Button>
        </div>
        <div className="grid items-center gap-5 @xl:grid-cols-[1fr_1.5fr]">
          <div className="space-y-4">
            <Input
              type="search"
              aria-label="Filter notes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notebook"
            />
            <div className="max-h-60 space-y-1 overflow-y-auto">
              {visible.map((n) => (
                <button
                  type="button"
                  key={n.id}
                  aria-pressed={note === n}
                  onClick={() => setActive(n.id)}
                  className="flex w-full items-center gap-2 rounded-lg border border-transparent p-3 text-start hover:bg-surface-1 aria-pressed:border-neon-cyan/40 aria-pressed:bg-neon-cyan/10"
                >
                  {n.pinned && <Pin className="shrink-0 text-neon-yellow" size={14} aria-hidden />}
                  <span className="truncate">{n.title || "Untitled"}</span>
                </button>
              ))}
            </div>
          </div>
          {note ? (
            <div className="rounded-xl border border-hairline bg-surface-1 p-4">
              <Input
                aria-label="Note title"
                placeholder="Untitled"
                value={note.title}
                maxLength={70}
                onChange={(e) => edit({ title: e.target.value })}
              />
              <Textarea
                className="my-3 min-h-40"
                aria-label="Note body"
                placeholder="Start writing…"
                value={note.body}
                maxLength={4000}
                onChange={(e) => edit({ body: e.target.value })}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button
                  type="button"
                  size="sm"
                  aria-pressed={note.pinned}
                  onClick={() => edit({ pinned: !note.pinned })}
                >
                  <Pin />
                  {note.pinned ? "Unpin" : "Pin"}
                </Button>
                <CopyButton value={note.title + "\n" + note.body} />
              </div>
            </div>
          ) : (
            <p role="status">No matching notes</p>
          )}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Session demo · Copy anything you want to keep before reloading.
        </p>
      </div>
    </section>
  );
}
