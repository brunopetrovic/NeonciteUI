import { createFileRoute, useRouterState, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BlockFrame } from "@/components/blocks/BlockFrame";
import { BlockPreview } from "@/components/blocks/BlockPreview";
import { BLOCKS } from "@/registry/block-loader";
import { PreviewRegistry } from "@/components/docs/PreviewRegistry";

export const Route = createFileRoute("/blocks/")({
  head: () => ({
    meta: [
      { title: "Blocks — Neoncite/UI" },
      {
        name: "description",
        content:
          "Explore interactive dashboards, AI consoles and landing sections. Inspect their source and install individual React blocks.",
      },
    ],
  }),
  component: BlocksPage,
});
const categories = ["All", ...new Set(BLOCKS.map((block) => block.category))];
const batch = 4;
function BlocksPage() {
  const hydrated = useHydrated();
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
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
  const target = hydrated && results.find((b) => b.slug === hash);
  const visible = target ? [target, ...results.filter((b) => b !== target)] : results;
  function filter(next: string, group: string) {
    setQuery(next);
    setCategory(group);
    setLimit(batch);
  }
  return (
    <div className="min-h-screen bg-black">
      <SiteHeader />
      <main className="mx-auto max-w-[1280px] px-5 pt-12 sm:px-10 sm:pt-16">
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
        <PreviewRegistry />
        <div className="space-y-12">
          {visible.slice(0, limit).map((block) => (
            <BlockFrame key={block.slug} slug={block.slug} label={block.name}>
              <BlockPreview slug={block.slug} />
            </BlockFrame>
          ))}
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
      </main>
      <SiteFooter />
    </div>
  );
}
