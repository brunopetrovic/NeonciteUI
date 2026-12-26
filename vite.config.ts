// vite-tanstack-config includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, Nitro (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { playgroundPlugin } from "./scripts/playground.mjs";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// Nitro builds the Cloudflare Worker from this entry. Wrangler deploys the prebuilt module.
export default defineConfig({
  vite: { plugins: [playgroundPlugin], optimizeDeps: { include: ["fflate"] } },
  tanstackStart: {
    server: { entry: "server" },
  },
});
