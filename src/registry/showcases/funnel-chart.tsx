import { FunnelChart } from "@/registry/ui/funnel-chart";

export function Preview() {
  return (
    <FunnelChart
      className="w-80 max-w-full"
      label="Checkout"
      data={[
        { label: "Visits", value: 4130 },
        { label: "Cart", value: 2453 },
        { label: "Payment", value: 1680 },
        { label: "Paid", value: 927 },
      ]}
    />
  );
}

export const usage = `import { FunnelChart } from "@/components/neoncite/funnel-chart";

export function Demo() {
  return (
    <FunnelChart
      className="w-80 max-w-full"
      label="Checkout"
      data={[
        { label: "Visits", value: 4130 },
        { label: "Cart", value: 2453 },
        { label: "Payment", value: 1680 },
        { label: "Paid", value: 927 },
      ]}
    />
  );
}
`;
