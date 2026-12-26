import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/registry/ui/avatar";
export function AvatarStack({
  members,
  limit = 4,
  size = "md",
  className,
}: {
  members: { name: string; src?: string }[];
  limit?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const visible = members.slice(0, Math.max(0, limit));
  const dimensions = { sm: "size-8", md: "size-11", lg: "size-14" }[size];
  return (
    <ul className={cn("flex -space-x-2 rtl:space-x-reverse", className)}>
      {visible.map(({ name, src }, i) => (
        <li
          key={i}
          aria-label={name}
          title={name}
          className="relative rounded-full ring-2 ring-background hover:z-10 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
        >
          <Avatar className={cn("bg-surface-1", dimensions)}>
            {src && <AvatarImage src={src} alt="" />}
            <AvatarFallback aria-hidden style={{ color: "var(--chart-" + (1 + (i % 5)) + ")" }}>
              {name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((s) => Array.from(s)[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </li>
      ))}
      {members.length > visible.length && (
        <li
          aria-label={members
            .slice(visible.length)
            .map((m) => m.name)
            .join(", ")}
          className={cn(
            "relative grid place-items-center rounded-full border border-hairline bg-surface-2 font-mono text-xs ring-2 ring-background",
            dimensions,
          )}
        >
          +{members.length - visible.length}
        </li>
      )}
    </ul>
  );
}
