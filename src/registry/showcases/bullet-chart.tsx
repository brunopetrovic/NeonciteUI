import { BulletChart } from "@/registry/ui/bullet-chart";

export function Preview() {
  return (
    <div className="grid w-72 max-w-full gap-6">
      <BulletChart label="Coverage" value={88} target={80} unit="%" />
      <BulletChart label="Latency" lowerIsBetter value={72} target={60} unit=" ms" />
    </div>
  );
}

export const usage = `import { BulletChart } from "@/components/neoncite/bullet-chart";

export function Demo() {
  return (
    <div className="grid w-72 max-w-full gap-6">
      <BulletChart label="Coverage" value={88} target={80} unit="%" />
      <BulletChart label="Latency" lowerIsBetter value={72} target={60} unit=" ms" />
    </div>
  );
}
`;
