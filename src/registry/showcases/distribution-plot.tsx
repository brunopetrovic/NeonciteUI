import { DistributionPlot } from "@/registry/ui/distribution-plot";

export function Preview() {
  return (
    <DistributionPlot
      className="w-72 max-w-full"
      label="Load times"
      unit=" ms"
      samples={Array.from(
        { length: 180 },
        (_, i) => 22 + ((i * 7) % 23) + ((i * 47) % 31) + ((i * 11) % 18),
      )}
    />
  );
}

export const usage = `import { DistributionPlot } from "@/components/neoncite/distribution-plot";

export function Demo() {
  return (
    <DistributionPlot
      className="w-72 max-w-full"
      label="Load times"
      unit=" ms"
      samples={Array.from(
        { length: 180 },
        (_, i) => 22 + ((i * 7) % 23) + ((i * 47) % 31) + ((i * 11) % 18),
      )}
    />
  );
}
`;
