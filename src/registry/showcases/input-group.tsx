import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/ui/input-group";
export function Preview() {
  return (
    <InputGroup className="w-72">
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="API hostname" placeholder="api.example.com" />
    </InputGroup>
  );
}
export const usage = `import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/neoncite/input-group";

export function Demo() {
  return (
    <InputGroup className="w-72">
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="API hostname" placeholder="api.example.com" />
    </InputGroup>
  );
}
`;
