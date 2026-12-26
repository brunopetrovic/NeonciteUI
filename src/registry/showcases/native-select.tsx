import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/ui/native-select";
export function Preview() {
  return (
    <NativeSelect aria-label="Region" className="w-56">
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption>Frankfurt</NativeSelectOption>
        <NativeSelectOption>Paris</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOption>Tokyo</NativeSelectOption>
    </NativeSelect>
  );
}
export const usage = `import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/neoncite/native-select";
export function Demo() {
  return (
    <NativeSelect aria-label="Region" className="w-56">
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption>Frankfurt</NativeSelectOption>
        <NativeSelectOption>Paris</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOption>Tokyo</NativeSelectOption>
    </NativeSelect>
  );
}
`;
