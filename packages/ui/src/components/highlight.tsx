import { cn } from "../lib/utils";
export function Highlight({
  text,
  query,
  caseSensitive = false,
  variant = "marker",
  className,
}: {
  text: string;
  query: string;
  caseSensitive?: boolean;
  variant?: "marker" | "underline";
  className?: string;
}) {
  const pattern = query.replace(/[.*+?^\x24{}()|[\]\\]/g, "\\$&");
  const parts = query
    ? text.split(new RegExp("(" + pattern + ")", caseSensitive ? "u" : "iu"))
    : [text];
  return (
    <span className={cn("break-words", className)}>
      {parts.map((part, i) =>
        i % 2 ? (
          <mark
            key={i}
            className={
              variant === "marker"
                ? "rounded-sm bg-neon-yellow/25 text-neon-yellow"
                : "bg-transparent text-neon-cyan underline underline-offset-4"
            }
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </span>
  );
}
