import { SiteMain } from "@/components/site/SiteMain";
import {
  type ErrorComponentProps,
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

import { Toaster } from "@/registry/ui/sonner";
import { CommandPaletteProvider } from "@/components/site/CommandPalette";

const ORIGIN = "https://neoncite-ui.thorus.workers.dev";

function NotFoundComponent() {
  return (
    <SiteMain className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] neon-pink">Signal lost</p>
        <h1 className="mt-3 font-mono text-7xl font-bold tracking-tighter neon-white">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The route does not exist or has moved.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[10px] border border-[color:var(--neon-pink)]/40 bg-[color:var(--neon-pink)] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,42,157,0.3)] transition-shadow hover:shadow-[0_0_30px_rgba(255,42,157,0.45)]"
          >
            Return home
          </Link>
        </div>
      </div>
    </SiteMain>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <SiteMain className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] neon-red">Runtime fault</p>
        <h1 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something failed while rendering this route. Retry the request or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-[10px] bg-[color:var(--neon-pink)] px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-[10px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[color:var(--surface-2)]"
          >
            Go home
          </a>
        </div>
      </div>
    </SiteMain>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      { title: "Neoncite/UI — Machined components for the web" },
      {
        name: "description",
        content:
          "An opinionated React component library with OLED-black surfaces, hardware rim lighting, and neon accents. Built on Radix UI and Tailwind CSS v4.",
      },
      { name: "author", content: "Neoncite" },
      { property: "og:title", content: "Neoncite/UI — Machined components for the web" },
      {
        property: "og:description",
        content:
          "OLED-black surfaces, hardware rim lighting, and neon accents. Source components built on Radix UI and Tailwind CSS v4.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Neoncite/UI" },
      { property: "og:image", content: `${ORIGIN}/og-neoncite.svg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Neoncite/UI — machined React components for technical products",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${ORIGIN}/og-neoncite.svg` },
      {
        name: "twitter:image:alt",
        content: "Neoncite/UI — machined React components for technical products",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/neoncite.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-[10px] bg-[color:var(--neon-pink)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black focus:not-sr-only"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const router = useRouter();
  useEffect(() => {
    // Pair focus with the same history entry TanStack uses for scroll restoration.
    const targets = new Map<string, string>();
    const save = router.subscribe("onBeforeLoad", ({ fromLocation, pathChanged }) => {
      const key = fromLocation?.state.__TSR_key;
      if (!key || !pathChanged || !/^\/components(?:\/|$)/.test(fromLocation.pathname)) return;
      const active = document.activeElement;
      targets.set(key, active?.closest("main") && active.id ? active.id : "main-content");
    });
    const restore = router.subscribe("onRendered", ({ toLocation }) => {
      const key = toLocation.state.__TSR_key;
      const target = key && targets.get(key);
      if (!target) return;
      targets.delete(key);
      document.getElementById(target)?.focus({ preventScroll: true });
    });
    return () => {
      save();
      restore();
    };
  }, [router]);

  return (
    <CommandPaletteProvider>
      <Outlet />
      <Toaster />
    </CommandPaletteProvider>
  );
}
