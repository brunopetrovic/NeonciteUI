import { Database } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { EmptyState } from "@/registry/ui/empty-state";
export function Preview() {
  return (
    <EmptyState
      className="w-[360px] max-w-full"
      icon={<Database className="h-5 w-5" />}
      title="No telemetry yet"
      description="Connect a runtime to begin streaming metrics."
      action={<Button size="sm">Connect runtime</Button>}
    />
  );
}
export const usage = `import { Database } from "lucide-react";
import { Button } from "@/components/neoncite/button";
import { EmptyState } from "@/components/neoncite/empty-state";

export function Demo() {
  return (
    <EmptyState
      className="w-[360px] max-w-full"
      icon={<Database className="h-5 w-5" />}
      title="No telemetry yet"
      description="Connect a runtime to begin streaming metrics."
      action={<Button size="sm">Connect runtime</Button>}
    />
  );
}
`;
