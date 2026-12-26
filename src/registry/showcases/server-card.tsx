import { ServerCard } from "@/registry/ui/server-card";
export function Preview() {
  return (
    <ServerCard className="w-80" name="edge-07" region="fra-1" cpu={34} memory={61} storage={48} />
  );
}
export const usage = `import { ServerCard } from "@/components/neoncite/server-card";

export function Demo() {
  return (
    <ServerCard
      className="w-80"
      name="edge-07"
      region="fra-1"
      cpu={34}
      memory={61}
      storage={48}
    />
  );
}
`;
