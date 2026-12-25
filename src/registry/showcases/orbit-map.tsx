import { OrbitMap } from "@/registry/ui/orbit-map";

export function Preview() {
  return (
    <OrbitMap
      label="Origin"
      nodes={["AMS", "FRA", "SIN", "SYD", "SFO", "IAD"]}
      className="w-72 max-w-full"
    />
  );
}

export const usage = `import { OrbitMap } from "@/components/neoncite/orbit-map";

export function Demo() {
  return (
    <OrbitMap
      label="Origin"
      nodes={["AMS", "FRA", "SIN", "SYD", "SFO", "IAD"]}
      className="w-72 max-w-full"
    />
  );
}
`;
