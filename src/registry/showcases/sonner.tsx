import { toast } from "@/registry/ui/sonner";
import { Button } from "@/registry/ui/button";

export const usage = `// Mount <Toaster /> from the sonner module once in the app shell.
import { toast } from "@/components/neoncite/sonner"
import { Button } from "@/components/neoncite/button"

export function Demo() {
  return (
    <Button onClick={() => toast.success("Deployed", { description: "v0.2.0 is live" })}>Show toast</Button>
  )
}`;

export function Preview() {
  return (
    <Button
      variant="neon"
      onClick={() => toast.success("Deployed", { description: "v0.2.0 is live" })}
    >
      Show toast
    </Button>
  );
}
