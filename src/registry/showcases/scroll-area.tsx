import { ScrollArea } from "@/registry/ui/scroll-area";
export function Preview() {
  return (
    <ScrollArea className="h-36 w-72 rounded-[12px] border border-[color:var(--hairline)] p-3">
      <div className="space-y-2 font-mono text-[11px]">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="border-b border-white/[.04] pb-2 text-muted-foreground">
            event/{String(index + 1).padStart(2, "0")} · ok
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
export const usage = `import { ScrollArea } from "@/components/neoncite/scroll-area";

export function Demo() {
  return (
    <ScrollArea className="h-36 w-72 rounded-[12px] border border-[color:var(--hairline)] p-3">
      <div className="space-y-2 font-mono text-[11px]">
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            className="border-b border-white/[.04] pb-2 text-muted-foreground"
          >
            event/{String(index + 1).padStart(2, "0")} · ok
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
`;
