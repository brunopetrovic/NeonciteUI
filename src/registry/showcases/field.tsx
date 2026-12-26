import { Field, FieldLabel, FieldDescription } from "@/registry/ui/field";
export function Preview() {
  return (
    <Field>
      <FieldLabel htmlFor="alias">Project alias</FieldLabel>
      <input
        id="alias"
        aria-describedby="hint"
        defaultValue="atlas"
        className="rounded-lg border border-hairline bg-surface-0 p-2"
      />
      <FieldDescription id="hint">Used in preview URLs.</FieldDescription>
    </Field>
  );
}
export const usage = `import { Field, FieldLabel, FieldDescription } from "@/components/neoncite/field";
export function Demo() {
  return (
    <Field>
      <FieldLabel htmlFor="alias">Project alias</FieldLabel>
      <input
        id="alias"
        aria-describedby="hint"
        defaultValue="atlas"
        className="rounded-lg border border-hairline bg-surface-0 p-2"
      />
      <FieldDescription id="hint">Used in preview URLs.</FieldDescription>
    </Field>
  );
}
`;
