"use client";
import { useState } from "react";
import { Quote } from "lucide-react";
import { Switch } from "@/registry/ui/switch";
type Note = { quote: string; name: string; role: string };
const placeholders: Note[] = [
  {
    name: "Contributor name",
    role: "Platform",
    quote: "Describe a workflow that changed after a specific tool or feature was introduced.",
  },
  {
    name: "Contributor name",
    role: "Design",
    quote: "Describe one design decision and its effect on the people using the interface.",
  },
  {
    name: "Contributor name",
    role: "Engineering",
    quote: "Explain how a component fit into an existing project and where it needed adaptation.",
  },
];
export function TestimonialsNotes({ notes }: { notes?: readonly Note[] } = {}) {
  const [compact, setCompact] = useState(false);
  const entries = notes ?? placeholders;
  return (
    <section className="@container text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
            {notes ? "Contributor notes" : "Layout demo · Writing prompts"}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            {notes ? "From the team" : "Testimonial placeholders"}
          </h2>
        </div>
        <label className="flex flex-wrap items-center gap-3 text-sm">
          Compact layout
          <Switch checked={compact} onCheckedChange={setCompact} />
        </label>
      </div>
      <div className={compact ? "grid gap-2" : "grid gap-4 @3xl:grid-cols-3"}>
        {entries.map((note, index) => (
          <figure
            key={index}
            className={`grid gap-4 rounded-xl border border-hairline bg-surface-1 p-5 ${compact ? "@xl:grid-cols-[auto_1fr_10rem] @xl:items-center" : "grid-rows-[auto_1fr_auto]"}`}
          >
            <Quote className="text-neon-pink" size={compact ? 16 : 24} />
            <blockquote className="text-sm leading-6">{note.quote}</blockquote>
            <figcaption className={compact ? "" : "border-t border-hairline pt-4"}>
              <span className="block text-sm font-medium">{note.name}</span>
              <span className="text-xs text-muted-foreground">{note.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {entries.length === 0 && (
        <p className="text-sm text-muted-foreground">No notes to display.</p>
      )}
    </section>
  );
}
