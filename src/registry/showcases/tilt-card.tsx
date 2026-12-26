import { Sparkles } from "lucide-react";
import { TiltCard } from "@/registry/ui/tilt-card";

export function Preview() {
  return (
    <TiltCard className="w-72 max-w-full bg-linear-to-br from-neon-purple/30 via-surface-1 to-neon-pink/20">
      <Sparkles aria-hidden className="text-neon-pink" />
      <p className="mt-9 text-xl font-semibold tracking-tight">Studio pass</p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">N° 0432 / ALPHA</p>
    </TiltCard>
  );
}

export const usage = `import { Sparkles } from "lucide-react";
import { TiltCard } from "@/components/neoncite/tilt-card";

export function Demo() {
  return (
    <TiltCard className="w-72 max-w-full bg-linear-to-br from-neon-purple/30 via-surface-1 to-neon-pink/20">
      <Sparkles aria-hidden className="text-neon-pink" />
      <p className="mt-9 text-xl font-semibold tracking-tight">Studio pass</p>
      <p className="mt-1 font-mono text-xs text-muted-foreground">N° 0432 / ALPHA</p>
    </TiltCard>
  );
}
`;
