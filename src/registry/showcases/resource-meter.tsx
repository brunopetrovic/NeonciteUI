import { ResourceMeter } from "@/registry/ui/resource-meter";
export function Preview() {
  return (
    <div className="w-72">
      <ResourceMeter label="Memory" value={68} detail="10.8 / 16 GB" />
    </div>
  );
}
export const usage = `import { ResourceMeter } from "@/components/neoncite/resource-meter";

export function Demo() {
  return (
    <div className="w-72">
      <ResourceMeter label="Memory" value={68} detail="10.8 / 16 GB" />
    </div>
  );
}
`;
