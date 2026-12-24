import { Combobox } from "@/registry/ui/combobox";
export function Preview() {
  return (
    <Combobox
      options={[
        { value: "fra", label: "Frankfurt" },
        { value: "iad", label: "Virginia" },
        { value: "sin", label: "Singapore" },
      ]}
      placeholder="Select region…"
    />
  );
}
export const usage = `import { Combobox } from "@/components/neoncite/combobox";

export function Demo() {
  return (
    <Combobox
      options={[
        { value: "fra", label: "Frankfurt" },
        { value: "iad", label: "Virginia" },
        { value: "sin", label: "Singapore" },
      ]}
      placeholder="Select region…"
    />
  );
}
`;
