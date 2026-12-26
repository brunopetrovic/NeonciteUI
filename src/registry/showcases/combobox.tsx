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

Preview.variations = [
  {
    name: "Grouped selection with descriptions",
    usage: `import { Combobox } from "@/components/neoncite/combobox"

export function Demo(){
  return <Combobox multiple clearable label="Replicas" defaultValue={["fra"]}
    options={[
      {label:"Frankfurt", value:"fra", group:"Europe", description:"Primary replica"},
      {label:"London", value:"lon", group:"Europe"},
      {label:"Singapore", value:"sin", group:"Asia"},
      {label:"Tokyo", value:"tyo", group:"Asia", description:"At capacity", disabled:true}
    ]} />
}`,
    preview: (
      <Combobox
        multiple
        clearable
        label="Replicas"
        defaultValue={["fra"]}
        options={[
          { label: "Frankfurt", value: "fra", group: "Europe", description: "Primary replica" },
          { label: "London", value: "lon", group: "Europe" },
          { label: "Singapore", value: "sin", group: "Asia" },
          {
            label: "Tokyo",
            value: "tyo",
            group: "Asia",
            description: "At capacity",
            disabled: true,
          },
        ]}
      />
    ),
  },
];
