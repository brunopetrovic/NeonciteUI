import { Button } from "@/registry/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/ui/collapsible";
export function Preview() {
  return (
    <Collapsible className="w-72">
      <CollapsibleTrigger asChild>
        <Button variant="outline">Runtime details</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 rounded-[10px] border border-[color:var(--hairline)] p-3 text-xs text-muted-foreground">
        Region fra-1 · Node edge-07
      </CollapsibleContent>
    </Collapsible>
  );
}
export const usage = `import { Button } from "@/components/neoncite/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/neoncite/collapsible";

export function Demo() {
  return (
    <Collapsible className="w-72">
      <CollapsibleTrigger asChild>
        <Button variant="outline">Runtime details</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 rounded-[10px] border border-[color:var(--hairline)] p-3 text-xs text-muted-foreground">
        Region fra-1 · Node edge-07
      </CollapsibleContent>
    </Collapsible>
  );
}
`;
