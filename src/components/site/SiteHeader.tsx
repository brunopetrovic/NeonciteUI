import { Link, useHydrated } from "@tanstack/react-router";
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

const nav = [
  { to: "/docs", label: "Docs" },
  { to: "/components", label: "Components" },
  { to: "/blocks", label: "Blocks" },
  { to: "/docs/motion", label: "Motion" },
  { to: "/themes", label: "Themes" },
  { to: "/changelog", label: "Changelog" },
] as const;

export function SiteHeader() {
  const hydrated = useHydrated();
  return (
    <header className="site-bar sticky top-0 z-40 w-full border-b border-[color:var(--hairline)] bg-[color:var(--surface-0)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-6 px-6 sm:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <img src="/neoncite.svg" alt="" width="31" height="27" />
          <span className="text-xl font-semibold tracking-[-.05em] text-white">
            Neoncite<span className="font-normal text-muted-foreground">/ui</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex me-auto ms-6"
          aria-label="Primary navigation"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/docs" }}
              className="rounded-[10px] px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-foreground"
              activeProps={{
                className:
                  "rounded-[10px] border border-[color:var(--hairline)] bg-white/[0.06] px-3 py-1.5 text-[13px] font-medium text-foreground",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
              className="w-[280px] bg-[color:var(--surface-0)] p-0 sm:max-w-[320px]"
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
                {nav.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      className="rounded-[10px] px-3 py-2.5 text-[14px] font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                      activeProps={{
                        className:
                          "rounded-[10px] border border-[color:var(--hairline)] bg-white/[0.06] px-3 py-2.5 text-[14px] font-medium text-foreground",
                      }}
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
