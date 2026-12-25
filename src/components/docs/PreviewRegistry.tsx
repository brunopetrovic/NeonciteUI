import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { CopyButton } from "@/registry/ui/copy-button";
export function PreviewRegistry() {
  const { preview, registry, command } = useRegistrySetup();
  if (!preview) return null;
  return (
    <aside className="mb-5 flex flex-wrap items-start justify-between gap-2 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 px-4 py-2 text-sm">
      <details className="min-w-0 flex-1">
        <summary className="py-2 text-neon-cyan">Using the preview registry</summary>
        <p className="mb-2 text-zinc-300">
          Starter ZIPs include this build. For CLI installs in a new project, run the setup below
          first. In existing projects, set <code>registry</code> in <code>neoncite.json</code> to{" "}
          <code className="break-all">{registry}</code>. Package manager tabs install the public npm
          release.
        </p>
        <code className="mb-2 block break-all text-xs">{command}</code>
      </details>
      <CopyButton value={command} idleLabel="Copy setup" />
    </aside>
  );
}
