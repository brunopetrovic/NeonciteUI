import { DotMatrix } from "@/registry/ui/dot-matrix";

export function Preview() {
  return (
    <DotMatrix className="grid h-48 w-80 max-w-full place-items-center rounded-xl border border-hairline bg-surface-0">
      <span className="rounded-full border border-neon-cyan/40 bg-surface-0 px-4 py-2 font-mono text-xs uppercase tracking-widest">
        Move pointer
      </span>
    </DotMatrix>
  );
}

export const usage = `import { DotMatrix } from "@/components/neoncite/dot-matrix";

export function Demo() {
  return (
    <DotMatrix className="grid h-48 w-80 max-w-full place-items-center rounded-xl border border-hairline bg-surface-0">
      <span className="rounded-full border border-neon-cyan/40 bg-surface-0 px-4 py-2 font-mono text-xs uppercase tracking-widest">
        Move pointer
      </span>
    </DotMatrix>
  );
}
`;
