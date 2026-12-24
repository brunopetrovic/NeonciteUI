import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { memo, useEffect, useRef, useState, useDeferredValue } from "react";
import { ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { REGISTRY, CATEGORIES, type RegistryItem } from "@/registry";
import { useComponentShowcase } from "@/registry/showcase-loader";

// Render the first row with the route, even before the client hydrates.
const initialPreviews = import.meta.glob<import("react").ComponentType>(
  "../registry/showcases/{button,input,textarea}.tsx",
  { eager: true, import: "Preview" },
);

export const Route = createFileRoute("/components/")({
  head: () => ({
    meta: [
      { title: "Components — Neoncite/UI" },
      {
        name: "description",
        content:
          "Search Neoncite React components, inspect working examples and install source files.",
      },
    ],
  }),
  component: ComponentsIndex,
});

const Tile = memo(function Tile({ item, compact }: { item: RegistryItem; compact: boolean }) {
  const initial = initialPreviews[`../registry/showcases/${item.slug}.tsx`];
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || compact || initial) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: "350px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [compact, initial]);
  const showcase = useComponentShowcase(!compact && near ? item.slug : "");
  const Preview = initial ?? showcase?.Preview;
  return (
    <div
      ref={ref}
      className="group relative min-w-0 overflow-hidden rounded-2xl border border-hairline bg-surface-1 transition-colors hover:border-zinc-600 focus-within:border-primary"
    >
      {!compact && (
        <div
          data-preview-container
          inert
          aria-hidden
          className="pointer-events-none flex h-48 items-center justify-center overflow-hidden bg-grid bg-surface-2/50"
        >
          <div className="flex w-full min-w-0 items-center justify-center px-2 [zoom:.83]">
            {Preview ? <Preview /> : <item.icon size={32} className="text-muted-foreground" />}
          </div>
        </div>
      )}
      <div
        className={compact ? "flex items-center gap-4 px-5 py-4" : "border-t border-hairline p-5"}
      >
        <h2 className="flex items-center gap-2 font-semibold text-[15px]">
          <item.icon size={16} className={item.accent} />
          <Link
            to="/components/$slug"
            params={{ slug: item.slug }}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {item.name}
          </Link>
          {!compact && (
            <ArrowUpRight size={16} className="ms-auto text-zinc-500 group-hover:text-white" />
          )}
        </h2>
        <p
          className={
            compact
              ? "hidden flex-1 truncate text-sm text-zinc-400 sm:block"
              : "mt-2 text-[13px] leading-relaxed text-zinc-400"
          }
        >
          {item.description}
        </p>
        {compact && (
          <ArrowUpRight size={16} className="ms-auto text-zinc-500 group-hover:text-white" />
        )}
      </div>
    </div>
  );
});

function ComponentsIndex() {
  const hydrated = useHydrated();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [compact, setCompact] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const filter = useDeferredValue(query).trim().toLowerCase().split(/\s+/);
  const matches = REGISTRY.filter((item) =>
    filter.every((term) =>
      [item.name, item.slug, item.description, ...item.dependencies]
        .join(" ")
        .toLowerCase()
        .includes(term),
    ),
  );
  const items = matches.filter((item) => category === "all" || item.category === category);
  function reset() {
    setCategory("all");
    setQuery("");
    search.current?.focus();
  }
  return (
    <div className="min-h-screen bg-black">
      <SiteHeader />
      <main className="mx-auto max-w-[1280px] px-6 pt-12 sm:px-10 sm:pt-16">
        <header className="mb-9">
          <h1 className="flex items-start gap-3 text-[clamp(2rem,10vw,3rem)] font-semibold tracking-[-.055em] sm:text-6xl">
            Components{" "}
            <span className="mt-1 rounded-lg border border-neon-pink/25 bg-neon-pink/10 px-2 py-1 font-mono text-xs tracking-normal text-neon-pink">
              {REGISTRY.length}
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-zinc-400">
            Explore live examples, inspect the source and install what you need.
          </p>
        </header>
        <div className="flex items-center gap-3">
          <div className="flex h-12 flex-1 min-w-0 items-center gap-3 rounded-xl border border-hairline bg-surface-1 px-4 focus-within:border-primary">
            <Search size={18} className="shrink-0 text-muted-foreground" />
            <input
              ref={search}
              disabled={!hydrated}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("");
              }}
              aria-label="Filter components"
              placeholder="Search components…"
              className="h-full min-w-0 flex-1 text-sm focus-visible:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  search.current?.focus();
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>
          <div className="flex rounded-xl border border-hairline bg-surface-1 p-1">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                type="button"
                key={i}
                aria-label={i ? "List view" : "Grid view"}
                aria-pressed={compact === !!i}
                onClick={() => setCompact(!!i)}
                className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:text-white aria-pressed:bg-surface-3 aria-pressed:text-white"
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
        <div
          className="mb-7 mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Component categories"
        >
          {[{ id: "all", label: "All" }, ...CATEGORIES].map(({ id, label }) => (
            <button
              type="button"
              aria-pressed={category === id}
              key={id}
              onClick={() => setCategory(id)}
              className="flex items-center gap-2 rounded-lg border border-hairline px-3 py-2 text-[13px] text-zinc-400 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
            >
              {label}
              <span className="font-mono text-[11px] opacity-80">
                {id === "all" ? matches.length : matches.filter((i) => i.category === id).length}
              </span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {items.length} {items.length === 1 ? "component" : "components"}
        </p>
        {items.length ? (
          <div className={compact ? "grid gap-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
            {items.map((item) => (
              <Tile key={item.slug} item={item} compact={compact} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-hairline p-12 text-center">
            <h2 className="font-semibold">No matching components</h2>
            <button type="button" className="mt-3 text-sm text-neon-pink" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
