import { pageHead } from "@/lib/page-head";
import { SiteMain } from "@/components/site/SiteMain";
import { createFileRoute, useRouterState, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import { BlockTile } from "@/components/site/BlockTile";
import { Search, LayoutGrid, Play } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BlockFrame } from "@/components/blocks/BlockFrame";
import { BlockPreview } from "@/components/blocks/BlockPreview";
import { BLOCKS } from "@/registry/block-index";
import { PreviewRegistry } from "@/components/docs/PreviewRegistry";

export const Route = createFileRoute("/blocks/")({
  validateSearch: (q: Record<string, unknown>): { category?: string; view?: string } => ({
    category: typeof q.category === "string" ? q.category : undefined,
    view: q.view === "live" ? "live" : undefined,
  }),
  head: ({ match }) =>
    pageHead(
      match.pathname,
      "Blocks — Neoncite/UI",
      "Explore interactive dashboards, AI consoles and landing sections. Inspect their source and install individual React blocks.",
      "blocks",
    ),
  component: BlocksPage,
});
const categories = ["All", ...new Set(BLOCKS.map((block) => block.category))];
const batch = 4;
function BlocksPage() {
  const hydrated = useHydrated();
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [query, setQuery] = useState("");
  const { category: filterName, view } = Route.useSearch();
  const category = filterName && categories.includes(filterName) ? filterName : "All";
  const navigate = Route.useNavigate();
  const [openHash, setOpenHash] = useState(true);
  const live =
    view === "live" || Boolean(hydrated && openHash && BLOCKS.some((b) => b.slug === hash));
  const [limit, setLimit] = useState(batch);
  const results = BLOCKS.filter(
    (block) =>
      (category === "All" || category === block.category) &&
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((term) =>
          [block.slug, block.name, block.category].join(" ").toLowerCase().includes(term),
        ),
  );
  const target = live && results.find((b) => b.slug === hash);
  const visible = target ? [target, ...results.filter((b) => b !== target)] : results;
  function filter(next: string, group: string) {
    setQuery(next);
    if (group !== category)
      void navigate({
        replace: true,
        resetScroll: false,
        search: (prev) => ({ ...prev, category: group === "All" ? undefined : group }),
      });
    setLimit(batch);
  }
  return (
    <div className="min-h-screen bg-black">
      <SiteHeader />
      <SiteMain className="mx-auto max-w-[1280px] px-5 pt-12 sm:px-10 sm:pt-16">
        <header className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="flex items-start gap-3 text-5xl font-semibold tracking-[-.055em] sm:text-6xl">
              Blocks{" "}
              <span className="mt-1 rounded-lg border border-neon-cyan/25 bg-neon-cyan/10 px-2 py-1 font-mono text-xs tracking-normal text-neon-cyan">
                {BLOCKS.length}
              </span>
            </h1>
            <p className="mt-4 text-zinc-400">
              Try a demo with sample data, inspect its source and bring it into your project.
            </p>
          </div>
          <label className="flex h-11 w-full items-center gap-3 rounded-xl border border-hairline bg-surface-1 px-4 text-zinc-400 focus-within:border-primary sm:w-72">
            <Search size={16} />
            <input
              aria-label="Filter blocks"
              disabled={!hydrated}
              className="min-w-0 flex-1 text-sm text-foreground focus-visible:outline-none"
              type="search"
              placeholder="Search blocks…"
              value={query}
              onChange={(e) => filter(e.target.value, category)}
            />
          </label>
        </header>
        <div role="group" aria-label="Block categories" className="mb-8 flex flex-wrap gap-2">
          {categories.map((group) => (
            <button
              type="button"
              className="rounded-lg border border-hairline px-3 py-2 text-[13px] text-zinc-400 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black"
              key={group}
              aria-pressed={group === category}
              onClick={() => filter(query, group)}
            >
              {group}
            </button>
          ))}
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium tracking-tight text-lg">
            {category === "All"
              ? "All blocks"
              : category === "Template"
                ? "Application templates"
                : category}{" "}
            <span className="ms-1 font-mono text-sm text-zinc-400">{visible.length}</span>
          </h2>
          <div
            className="flex rounded-lg border border-hairline bg-surface-1 p-1"
            role="group"
            aria-label="Block layout"
          >
            {["Gallery", "Live"].map((mode, i) => (
              <button
                type="button"
                disabled={!hydrated}
                key={mode}
                aria-pressed={live === Boolean(i)}
                onClick={() => {
                  setOpenHash(false);
                  setLimit(batch);
                  void navigate({
                    replace: true,
                    resetScroll: false,
                    hash: "",
                    search: (prev) => ({ ...prev, view: i ? "live" : undefined }),
                  });
                }}
                className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-zinc-400 aria-pressed:bg-surface-3 aria-pressed:text-white hover:text-white"
              >
                {i ? <Play size={14} /> : <LayoutGrid size={14} />}
                {mode}
              </button>
            ))}
          </div>
        </div>
        {live && <PreviewRegistry />}
        <div className="space-y-12">
          {!live ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((block, i) => (
                <BlockTile block={block} key={block.slug} priority={i < 3} />
              ))}
            </div>
          ) : (
            visible.slice(0, limit).map((block) => (
              <BlockFrame key={block.slug} slug={block.slug} label={block.name}>
                <BlockPreview slug={block.slug} />
              </BlockFrame>
            ))
          )}
          {!visible.length && (
            <div
              role="status"
              className="rounded-2xl border border-dashed border-hairline p-12 text-center"
            >
              No matching blocks{" "}
              <button
                type="button"
                onClick={() => filter("", "All")}
                className="ml-3 text-neon-pink"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
        {live && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <span role="status" className="text-sm text-zinc-400">
              {Math.min(limit, visible.length)} of {visible.length} blocks
            </span>
            {visible.length > limit && (
              <button
                type="button"
                className="rounded-lg border border-hairline bg-surface-2 px-5 py-3 text-sm hover:bg-surface-3"
                onClick={() => setLimit((n) => n + batch)}
              >
                Show more blocks
              </button>
            )}
          </div>
        )}
      </SiteMain>
      <SiteFooter />
    </div>
  );
}
