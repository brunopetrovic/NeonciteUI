import { Button } from "@/registry/ui/button";
import { ButtonGroup } from "@/registry/ui/button-group";
export function Preview() {
  return (
    <ButtonGroup>
      <Button variant="outline">Logs</Button>
      <Button variant="outline">Metrics</Button>
      <Button variant="outline">Events</Button>
    </ButtonGroup>
  );
}
export const usage = `import { Button } from "@/components/neoncite/button";
import { ButtonGroup } from "@/components/neoncite/button-group";

export function Demo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Logs</Button>
      <Button variant="outline">Metrics</Button>
      <Button variant="outline">Events</Button>
    </ButtonGroup>
  );
}
`;
