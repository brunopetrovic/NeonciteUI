import { useToast } from "@/registry/ui/toast";
export function Preview() {
  const { toast } = useToast();
  return (
    <button
      className="rounded-lg border border-hairline bg-surface-2 px-4 py-2"
      onClick={() => toast({ title: "Settings saved", variant: "success" })}
    >
      Show toast
    </button>
  );
}
export const usage = `// Mount <Toaster /> from the toast module once in your app shell.
import { useToast } from "@/components/neoncite/toast";
export function Demo() {
  const { toast } = useToast();
  return (
    <button
      className="rounded-lg border border-hairline bg-surface-2 px-4 py-2"
      onClick={() => toast({ title: "Settings saved", variant: "success" })}
    >
      Show toast
    </button>
  );
}
`;
