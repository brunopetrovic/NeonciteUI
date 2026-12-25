"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/registry/ui/accordion";
const faqs = [
  {
    id: "license",
    q: "Which license applies?",
    a: "The Neoncite/UI repository uses the MIT license. Keep its copyright and permission notice with copies or substantial portions of the software.",
  },
  {
    id: "framework",
    q: "What does my project need?",
    a: "Start with React 18 or 19 and Tailwind CSS v4. The registry delivers TSX files. Interactive components need a client boundary in frameworks that render server components.",
  },
  {
    id: "theme",
    q: "Can I change the theme?",
    a: "Yes. Adjust the dark surface, accent and focus tokens in your stylesheet. Check text contrast and keyboard focus after changing colors.",
  },
  {
    id: "source",
    q: "Where does the source go?",
    a: "The CLI writes source into your project. You can inspect and edit those files directly. Check local changes before replacing an installed component.",
  },
  {
    id: "keyboard",
    q: "How do I test keyboard access?",
    a: "Start with Tab and Shift+Tab to check the focus order. Use Enter or Space on controls, arrow keys in groups and Escape to dismiss overlays.",
  },
];
export function FaqFolded() {
  const [query, setQuery] = useState("");
  const matches = faqs.filter((f) =>
    [f.q, f.a].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
          <div className="relative w-full max-w-64">
            <Search
              size={16}
              className="pointer-events-none absolute start-3 top-3 text-muted-foreground"
            />
            <Input
              type="search"
              className="ps-10"
              placeholder="Search answers"
              aria-label="Search answers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        {matches.length ? (
          <Accordion type="multiple" defaultValue={["license"]}>
            {matches.map((f) => (
              <AccordionItem value={f.id} key={f.id}>
                <AccordionTrigger className="text-start">{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-surface-0 p-4">
            <p role="status">No questions match your search.</p>
            <Button type="button" size="sm" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
