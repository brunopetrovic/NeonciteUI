import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { SiteMain } from "@/components/site/SiteMain";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  useDeferredValue,
  startTransition,
  useOptimistic,
} from "react";
import { Check, Plus, ArrowUpRight, LayoutGrid, List, ListFilter, Search, X } from "lucide-react";
import { CopyButton } from "@/registry/ui/copy-button";
import { PreviewRegistry } from "@/components/docs/PreviewRegistry";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { REGISTRY, CATEGORIES, type RegistryItem } from "@/registry";
import { useComponentShowcase } from "@/registry/showcase-loader";

// Render the first row with the route, even before the client hydrates.
const initialPreviews = import.meta.glob<import("react").ComponentType>(
  "../registry/showcases/{button,input,textarea}.tsx",
  { eager: true, import: "Preview" },
);

type CatalogSearch = {
  pick?: string;
  collection?: "studio";
  category?: string;
  q?: string;
  view?: "list";
};

export const Route = createFileRoute("/components/")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch => ({
    pick: typeof search.pick === "string" ? search.pick : undefined,
    collection: search.collection === "studio" ? "studio" : undefined,
    category:
      search.collection === "studio"
        ? undefined
        : CATEGORIES.find(({ id }) => id === search.category)?.id,
    q: typeof search.q === "string" ? search.q : undefined,
    view: search.view === "list" ? "list" : undefined,
  }),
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

const studio = new Set([
  "magnetic-button",
  "sliding-tabs",
  "motion-control",
  "timeline",
  "split-text",
  "kinetic-text",
  "rolling-number",
  "particle-field",
  "distortion-grid",
  "fluid-gradient",
  "light-rays",
  "aurora",
  "retro-grid",
  "dot-matrix",
  "constellation",
  "ripple-button",
  "tilt-card",
  "scramble-text",
  "marquee",
  "reveal-on-scroll",
  "typewriter",
  "glow-field",
  "orbit-map",
  "spotlight-card",
  "border-beam",
  "gradient-text",
  "number-roll",
  "text-reveal",
  "segmented-control",
  "compare-slider",
  "action-dock",
  "activity-heatmap",
  "radial-breakdown",
]);
const Tile = memo(function Tile({
  item,
  compact,
  selected,
  toggle,
}: {
  item: RegistryItem;
  compact: boolean;
  selected: boolean;
  toggle: (slug: string) => void;
}) {
  const hydrated = useHydrated();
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
      <button
        type="button"
        disabled={!hydrated}
        onClick={() => toggle(item.slug)}
        aria-pressed={selected}
        aria-label={`Select ${item.name} for installation`}
        className={`absolute z-10 grid size-8 place-items-center rounded-lg border border-hairline bg-black/80 text-zinc-400 hover:text-white aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-black ${compact ? "end-4 top-1/2 -translate-y-1/2" : "top-3 end-3"}`}
      >
        {selected ? <Check size={16} /> : <Plus size={16} />}
      </button>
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
        className={
          compact ? "flex items-center gap-4 ps-5 pe-16 py-4" : "border-t border-hairline p-5"
        }
      >
        <h2 className="flex items-center gap-2 font-semibold text-[15px]">
          <item.icon size={16} className={item.accent} />
          <Link
            id={`component-${item.slug}`}
            to="/components/$slug"
            params={{ slug: item.slug }}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            <span
              style={{ viewTransitionName: "var(--vt-component-" + item.slug + ", none)" }}
              className="inline-block"
            >
              {item.name}
            </span>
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
  const { cli } = useRegistrySetup();
  const { pick, collection, category, q = "", view } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = new Set(pick?.split(","));
  const picks = REGISTRY.filter((item) => selected.has(item.slug));
  const installCommand = `${cli} add ${picks.map((item) => item.slug).join(" ")}`;
  const toggle = useCallback(
    (slug: string) => {
      void navigate({
        replace: true,
        resetScroll: false,
        search: (prev) => {
          const slugs = new Set(prev.pick?.split(","));
          if (slugs.has(slug)) slugs.delete(slug);
          else slugs.add(slug);
          return { ...prev, pick: [...slugs].join(",") || undefined };
        },
      });
    },
    [navigate],
  );
  function update(changes: CatalogSearch) {
    return navigate({
      replace: true,
      resetScroll: false,
      search: (prev) => ({ ...prev, ...changes }),
    });
  }
  function chooseCategory(id: string) {
    update({
      category: id === "studio" || id === "all" ? undefined : id,
      collection: id === "studio" ? "studio" : undefined,
    });
  }
  const compact = view === "list";
  const [query, setQuery] = useOptimistic(q);
  const search = useRef<HTMLInputElement>(null);
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => {
    const field = search.current;
    if (!field || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFilters(!entry.isIntersecting && entry.boundingClientRect.top < 68);
      },
      { rootMargin: "-68px 0px 0px" },
    );
    observer.observe(field);
    return () => observer.disconnect();
  }, []);
  function changeQuery(value: string, changes: CatalogSearch = {}) {
    // Update the controlled input immediately, even while the route is transitioning.
    startTransition(async () => {
      setQuery(value);
      await update({ ...changes, q: value || undefined });
    });
  }
  function focusFilters() {
    search.current?.focus({ preventScroll: true });
    search.current?.scrollIntoView({ block: "start" });
  }
  const filter = useDeferredValue(query).trim().toLowerCase().split(/\s+/);
  const matches = REGISTRY.filter((item) =>
    filter.every((term) =>
      [item.name, item.slug, item.description, ...item.dependencies]
        .join(" ")
        .toLowerCase()
        .includes(term),
    ),
  );
  const current = collection ?? category ?? "all";
  const items = matches.filter((item) =>
    current === "studio" ? studio.has(item.slug) : current === "all" || item.category === current,
  );
  function reset() {
    changeQuery("", { category: undefined, collection: undefined });
    focusFilters();
  }
  return (
    <div className="min-h-screen bg-black">
      <SiteHeader
        action={
          showFilters && (
            <button
              type="button"
              onClick={focusFilters}
              aria-label="Back to filters"
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-hairline bg-surface-2 px-2 text-xs text-zinc-300 hover:text-white"
            >
              <ListFilter size={15} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          )
        }
      />
      <SiteMain className="mx-auto max-w-[1280px] px-6 pt-12 sm:px-10 sm:pt-16">
        <header className="mb-9">
          <h1 className="flex items-start gap-3 text-[clamp(2rem,10vw,3rem)] font-semibold tracking-[-.055em] sm:text-6xl">
            Components{" "}
            <span className="mt-1 rounded-lg border border-neon-pink/25 bg-neon-pink/10 px-2 py-1 font-mono text-xs tracking-normal text-neon-pink">
              {REGISTRY.length}
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-zinc-400">
            Open any component to customize its props and copy the code. Use + to install several
            together.
          </p>
        </header>
        <PreviewRegistry />
        <div className="flex items-center gap-3">
          <div className="flex h-12 flex-1 min-w-0 items-center gap-3 rounded-xl border border-hairline bg-surface-1 px-4 focus-within:border-primary">
            <Search size={18} className="shrink-0 text-muted-foreground" />
            <input
              id="component-filter"
              ref={search}
              disabled={!hydrated}
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") changeQuery("");
              }}
              aria-label="Filter components"
              placeholder="Search components…"
              className="h-full min-w-0 flex-1 scroll-mt-24 text-sm focus-visible:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  changeQuery("");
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
                onClick={() => update({ view: i ? "list" : undefined })}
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
          {[{ id: "all", label: "All" }, { id: "studio", label: "Studio" }, ...CATEGORIES].map(
            ({ id, label }) => (
              <button
                type="button"
                aria-pressed={current === id}
                key={id}
                onClick={() => chooseCategory(id)}
                className="flex items-center gap-2 rounded-lg border border-hairline px-3 py-2 text-[13px] text-zinc-400 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
              >
                {label}
                <span className="font-mono text-[11px] opacity-80">
                  {id === "all"
                    ? matches.length
                    : id === "studio"
                      ? matches.filter((i) => studio.has(i.slug)).length
                      : matches.filter((i) => i.category === id).length}
                </span>
              </button>
            ),
          )}
        </div>
        <p className="sr-only" role="status">
          {items.length} {items.length === 1 ? "component" : "components"}
        </p>
        {items.length ? (
          <div className={compact ? "grid gap-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
            {items.map((item) => (
              <Tile
                key={item.slug}
                item={item}
                compact={compact}
                selected={selected.has(item.slug)}
                toggle={toggle}
              />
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
        {picks.length > 0 && (
          <aside
            aria-label="Install selection"
            className="sticky bottom-4 z-20 mx-auto mt-6 flex max-w-3xl flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-surface-2/95 p-3 shadow-2xl backdrop-blur-md"
          >
            <span className="px-1 text-sm font-medium">{picks.length} selected</span>
            <code className="order-last w-full overflow-x-auto whitespace-nowrap rounded-lg bg-black px-3 py-2 font-mono text-xs text-zinc-300 md:order-none md:w-auto md:flex-1">
              {installCommand}
            </code>
            <CopyButton
              className="ms-auto"
              variant="primary"
              idleLabel="Copy CLI"
              value={installCommand}
            />
            <button
              type="button"
              className="p-2 text-zinc-400 hover:text-white"
              aria-label="Clear selection"
              disabled={!hydrated}
              onClick={() => update({ pick: undefined })}
            >
              <X size={16} />
            </button>
          </aside>
        )}
      </SiteMain>
      <SiteFooter />
    </div>
  );
}
