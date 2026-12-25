import { useHydrated } from "@tanstack/react-router";

// The published CLI's default still targets an earlier Workers subdomain.
export function useRegistrySetup() {
  const hydrated = useHydrated();
  const preview = hydrated && /^neoncite-ui-pr-\d+\.thorus\.workers\.dev$/.test(location.hostname);
  const registry = (preview ? location.origin : "https://neoncite-ui.thorus.workers.dev") + "/r";
  return { preview, registry, command: "npx neoncite@latest init -y --registry " + registry };
}
