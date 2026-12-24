import { HudPanel } from "@/registry/ui/hud-panel";
export function Preview() {
  return (
    <HudPanel className="w-80" label="NODE/07" corner="LIVE">
      <div className="grid grid-cols-2 gap-4 font-mono">
        <div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
            Throughput
          </div>
          <div className="mt-1 text-xl neon-cyan">8.4 GB/s</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">Health</div>
          <div className="mt-1 text-xl neon-green">99.99%</div>
        </div>
      </div>
    </HudPanel>
  );
}
export const usage = `import { HudPanel } from "@/components/neoncite/hud-panel";

export function Demo() {
  return (
    <HudPanel className="w-80" label="NODE/07" corner="LIVE">
      <div className="grid grid-cols-2 gap-4 font-mono">
        <div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
            Throughput
          </div>
          <div className="mt-1 text-xl neon-cyan">8.4 GB/s</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
            Health
          </div>
          <div className="mt-1 text-xl neon-green">99.99%</div>
        </div>
      </div>
    </HudPanel>
  );
}
`;
