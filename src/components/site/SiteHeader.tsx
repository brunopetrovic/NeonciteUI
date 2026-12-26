import type { ReactNode } from "react";
import { Link, useHydrated, useRouterState } from "@tanstack/react-router";
import { Github, Menu } from "lucide-react";
import { CommandPaletteTrigger } from "@/components/site/CommandPalette";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ui/sheet";

import { primaryLinks } from "./navigation";

export function SiteHeader({ action }: { action?: ReactNode }) {
  const hydrated = useHydrated();
  // Motion has its own entry even though its route sits under Docs.
  const motionPage = useRouterState({
    select: (state) => state.location.pathname.startsWith("/docs/motion"),
  });
  return (
    <header className="site-bar sticky top-0 z-40 w-full border-b border-[color:var(--hairline)] bg-[color:var(--surface-0)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-2 px-6 sm:gap-6 sm:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <img src="/neoncite.svg" alt="" width="31" height="27" />
          <span className="text-xl font-semibold tracking-[-.05em] text-white">
            Neoncite<span className="font-normal text-muted-foreground">/ui</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex me-auto xl:ms-6"
          aria-label="Primary navigation"
        >
          {primaryLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/docs" && motionPage, includeSearch: false }}
              className="site-link relative rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 hover:text-white aria-[current=page]:text-white focus-visible:text-white motion-safe:transition-colors"
            >
              {item.label}
              <span aria-hidden className="site-line" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {action}
          <CommandPaletteTrigger />
          <a
            href="https://github.com/brunopetrovic/NeonciteUI"
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 w-8 items-center justify-center rounded-[10px] border border-transparent text-muted-foreground transition-colors hover:border-[color:var(--hairline)] hover:bg-white/5 hover:text-foreground sm:flex"
            aria-label="Open NeonciteUI on GitHub"
          >
            <Github size={15} strokeWidth={2} />
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-transparent text-muted-foreground transition-colors hover:border-[color:var(--hairline)] hover:bg-white/5 hover:text-foreground lg:hidden"
                disabled={!hydrated}
                aria-label="Open navigation menu"
              >
                <Menu size={18} strokeWidth={2} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="max-h-dvh w-[280px] scroll-py-2 overflow-y-auto overscroll-contain bg-[color:var(--surface-0)] p-0 sm:max-w-[320px]"
              onFocus={(event) => {
                // Radix wraps focus with preventScroll, which can hide the next link after a swipe.
                if (event.target.matches(":focus-visible")) {
                  event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
                }
              }}
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate Neoncite documentation, components, Blocks, themes, and project updates.
              </SheetDescription>

              <div className="flex h-14 items-center border-b border-[color:var(--hairline)] px-4">
                <SheetClose asChild>
                  <Link to="/" className="flex items-center gap-2">
                    <img src="/neoncite.svg" alt="" width="24" height="22" />
                    <span className="text-lg font-semibold tracking-[-.05em] text-white">
                      Neoncite<span className="font-normal text-muted-foreground">/ui</span>
                    </span>
                  </Link>
                </SheetClose>
              </div>

              <nav className="flex flex-col gap-0.5 p-3" aria-label="Mobile navigation">
                {primaryLinks.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={{
                        exact: item.to === "/docs" && motionPage,
                        includeSearch: false,
                      }}
                      className="rounded-lg border-s-2 border-transparent px-3 py-2.5 text-sm font-medium text-zinc-400 hover:bg-white/5 hover:text-foreground motion-safe:transition-colors aria-[current=page]:border-neon-cyan aria-[current=page]:bg-neon-cyan/5 aria-[current=page]:text-white"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="space-y-2 border-t border-[color:var(--hairline)] p-3">
                <SheetClose asChild>
                  <Link
                    to="/docs/installation"
                    className="flex h-9 items-center justify-center rounded-[10px] bg-[color:var(--neon-pink)] font-mono text-[12px] font-semibold uppercase tracking-wider text-black shadow-[0_0_24px_rgba(255,42,157,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)]"
                  >
                    Install
                  </Link>
                </SheetClose>
                <a
                  href="https://github.com/brunopetrovic/NeonciteUI"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 items-center justify-center gap-2 rounded-[10px] border border-[color:var(--hairline)] font-mono text-[12px] uppercase tracking-wider text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  <Github size={14} /> GitHub
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
