import { AspectRatio } from "@/registry/ui/aspect-ratio";
export function Preview() {
  return (
    <div className="w-64 overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full items-center justify-center bg-grid bg-[color:var(--surface-2)] font-mono text-[11px] text-muted-foreground">
          16:9 telemetry feed
        </div>
      </AspectRatio>
    </div>
  );
}
export const usage = `import { AspectRatio } from "@/components/neoncite/aspect-ratio";

export function Demo() {
  return (
    <div className="w-64 overflow-hidden rounded-[12px] border border-[color:var(--hairline)]">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full items-center justify-center bg-grid bg-[color:var(--surface-2)] font-mono text-[11px] text-muted-foreground">
          16:9 telemetry feed
        </div>
      </AspectRatio>
    </div>
  );
}
`;
