import { JsonTree } from "@/registry/ui/json-tree";

export function Preview() {
  return (
    <JsonTree
      className="w-72 max-w-full"
      label="response"
      data={{ status: 200, ready: true, region: "eu-west", links: ["origin", "edge"] }}
    />
  );
}

export const usage = `import { JsonTree } from "@/components/neoncite/json-tree";

export function Demo() {
  return (
    <JsonTree
      className="w-72 max-w-full"
      label="response"
      data={{ status: 200, ready: true, region: "eu-west", links: ["origin", "edge"] }}
    />
  );
}
`;
