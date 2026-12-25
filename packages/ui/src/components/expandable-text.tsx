"use client";
import { cn } from "../lib/utils";
import { useId, useState } from "react";
export function ExpandableText({
  text,
  words = 30,
  defaultExpanded = false,
  more = "Read more",
  less = "Show less",
  className,
}: {
  text: string;
  words?: number;
  defaultExpanded?: boolean;
  more?: string;
  less?: string;
  className?: string;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const end = text.matchAll(/\S+/g);
  let cut = text.length;
  let n = 0;
  for (const match of end) {
    if (++n > Math.max(1, words)) {
      cut = match.index!;
      break;
    }
  }
  return (
    <div className={cn("text-sm leading-relaxed", className)}>
      <p id={id} className="whitespace-pre-line break-words">
        {expanded || cut === text.length ? text : text.slice(0, cut).trimEnd() + "…"}
      </p>
      {cut < text.length && (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={expanded}
          className="mt-2 text-neon-cyan hover:underline"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? less : more}
        </button>
      )}
    </div>
  );
}
