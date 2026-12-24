import { Stepper } from "@/registry/ui/stepper";
export function Preview() {
  return (
    <div className="w-[520px] max-w-full">
      <Stepper
        current={1}
        items={[{ title: "Configure" }, { title: "Validate" }, { title: "Deploy" }]}
      />
    </div>
  );
}
export const usage = `import { Stepper } from "@/components/neoncite/stepper";

export function Demo() {
  return (
    <div className="w-[520px] max-w-full">
      <Stepper
        current={1}
        items={[{ title: "Configure" }, { title: "Validate" }, { title: "Deploy" }]}
      />
    </div>
  );
}
`;
