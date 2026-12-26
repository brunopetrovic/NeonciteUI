import { useHydrated } from "@tanstack/react-router";
import { PUBLIC_VERSION, SOURCE_IS_PUBLIC, SOURCE_VERSION } from "@/lib/release-status";

// A registry override selects the sources. The CLI itself supplies the theme.
export const PUBLIC_REGISTRY = "https://neoncite-ui.thorus.workers.dev/r";
export const PUBLIC_CLI = `npx neoncite@${PUBLIC_VERSION}`;

export function useRegistrySetup() {
  const hydrated = useHydrated();
  const preview =
    hydrated &&
    /^(?:neoncite-ui-pr-\d+\.thorus\.workers\.dev|localhost|127\.0\.0\.1)$/.test(location.hostname);
  const registry = preview ? location.origin + "/r" : PUBLIC_REGISTRY;
  const recommendStarter = !SOURCE_IS_PUBLIC;
  const cli = recommendStarter ? `npx --no-install neoncite@${SOURCE_VERSION}` : PUBLIC_CLI;
  return {
    preview,
    recommendStarter,
    registry,
    cli,
    command: `${cli} init -y --registry ${registry}`,
  };
}
