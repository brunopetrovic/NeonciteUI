import { useHydrated } from "@tanstack/react-router";
import { CopyButton } from "@/registry/ui/copy-button";

export function PreviewRegistry() {
  const hydrated = useHydrated();
  if (!hydrated || !/^neoncite-ui-pr-\d+\.thorus\.workers\.dev$/.test(location.hostname))
    return null;
  const registry = location.origin + "/r";
  return (
    <aside className="mb-5 rounded-xl border border-neon-cyan/25 bg-neon-cyan/5 p-4 text-sm">
      <h2 className="font-semibold text-neon-cyan">Preview registry</h2>
      <p className="mt-1 text-zinc-300">
        For this build, initialize a new project with the command below. In an existing project, set{" "}
        <code>registry</code> in <code>neoncite.json</code> to{" "}
        <code className="break-all">{registry}</code>. The npm package follows the public release.
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <code className="break-all text-xs">npx neoncite@latest init --registry {registry}</code>
        <CopyButton
          value={`npx neoncite@latest init --registry ${registry}`}
          idleLabel="Copy setup"
        />
      </div>
    </aside>
  );
}
