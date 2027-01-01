import { pageHead } from "@/lib/page-head";
import { SiteMain } from "@/components/site/SiteMain";
import { StarterLink } from "@/components/docs/StarterLink";
import { createFileRoute, Link, notFound, useHydrated } from "@tanstack/react-router";
import { ChevronLeft, ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react";
import { useRegistrySetup } from "@/hooks/use-registry-setup";
import { SourceDisclosure } from "@/components/docs/SourceDisclosure";
import { PreviewRegistry } from "@/components/docs/PreviewRegistry";
import * as React from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CopyButton } from "@/registry/ui/copy-button";
import { BLOCKS, type BlockMetadata } from "@/registry/block-index";

export const Route = createFileRoute("/blocks/$slug")({
  loader: async ({ params }) => {
    const { getBlock } = await import("@/registry/block-index");
    const block = getBlock(params.slug);
    if (!block) throw notFound();
    return { block };
  },
  head: ({ match, loaderData }) => {
    const block = loaderData?.block;
    return block
      ? pageHead(
          match.pathname,
          `${block.name} Block — Neoncite/UI`,
          `Preview and install the ${block.name} Neoncite registry Block.`,
          "blocks",
        )
      : {};
  },
  component: BlockDetailPage,
});

type Viewport = "desktop" | "tablet" | "mobile";

const widths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

// Keep a single browsing context so media queries respond to the frame width
// without losing drafts, selections or scroll state when changing devices.
function BlockViewport({ block, viewport }: { block: BlockMetadata; viewport: Viewport }) {
  const frame = React.useRef<HTMLIFrameElement>(null);

  React.useEffect(() => {
    const node = frame.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    let observer: ResizeObserver | undefined;
    let pending = 0;
    function measure() {
      observer?.disconnect();
      cancelAnimationFrame(pending);
      const main = node?.contentDocument?.querySelector("main");
      if (!node || !main) return;
      // A frame height write can trigger another layout inside the embedded
      // document. Commit it outside the ResizeObserver delivery cycle.
      observer = new ResizeObserver(() => {
        cancelAnimationFrame(pending);
        pending = requestAnimationFrame(() => {
          const height = Math.ceil(main.getBoundingClientRect().height) + "px";
          if (node.style.height !== height) node.style.height = height;
        });
      });
      observer.observe(main);
    }
    node.addEventListener("load", measure);
    measure();
    return () => {
      node.removeEventListener("load", measure);
      cancelAnimationFrame(pending);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="bg-surface-1 max-sm:-mx-4 sm:rounded-[18px] sm:border sm:border-hairline sm:p-3 md:p-5">
      <iframe
        ref={frame}
        title={block.name + " " + viewport + " preview"}
        className="mx-auto block h-[75vh] min-h-48 max-w-full border-0 bg-surface-0 motion-safe:transition-[width] motion-safe:duration-200 sm:rounded-[14px]"
        style={{ width: widths[viewport] }}
        src={`/preview/${block.slug}`}
      />
    </div>
  );
}

function BlockDetailPage() {
  const { block } = Route.useLoaderData() as { block: BlockMetadata };

  const [viewport, setViewport] = React.useState<Viewport>("desktop");
  const hydrated = useHydrated();
  const { cli } = useRegistrySetup();
  const command = `${cli} add ${block.slug}`;
  const currentIndex = BLOCKS.findIndex((item) => item.slug === block.slug);
  const previous = currentIndex > 0 ? BLOCKS[currentIndex - 1] : null;
  const next = currentIndex < BLOCKS.length - 1 ? BLOCKS[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[color:var(--surface-0)]">
      <SiteHeader />
      <SiteMain className="flex-1 mx-auto w-full max-w-[1400px] px-4 md:px-8 py-10 md:py-14">
        <Link
          to="/blocks"
          className="mb-6 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-3 w-3" /> All Blocks
        </Link>

        <header className="mb-6 flex flex-col gap-5 border-b border-[color:var(--hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] neon-cyan">
              {block.category} · Sample data
            </p>
            <h1 className="mt-2 font-mono text-[36px] font-semibold leading-tight tracking-[-.05em] text-white md:text-[48px]">
              <span className="inline-block" style={{ viewTransitionName: "block-" + block.slug }}>
                {block.name}
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Try the demo or download the React project. Replace sample data with your own
              services.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StarterLink slug={block.slug} />
            <CopyButton value={command} idleLabel="Copy install" />
            <Link
              to="/preview/$slug"
              params={{ slug: block.slug }}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[color:var(--hairline)] px-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:bg-white/5 hover:text-foreground"
            >
              Full screen <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </header>

        <PreviewRegistry />
        <section className="mb-8">
          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <code className="min-w-0 break-words font-mono text-[11px] text-muted-foreground">
              {command}
            </code>
            <div className="inline-flex self-start rounded-[9px] border border-[color:var(--hairline)] bg-[color:var(--surface-1)] p-1">
              {(
                [
                  ["desktop", Monitor, "Desktop"],
                  ["tablet", Tablet, "Tablet"],
                  ["mobile", Smartphone, "Mobile"],
                ] as const
              ).map(([id, Icon, label]) => (
                <button
                  key={id}
                  disabled={!hydrated}
                  type="button"
                  onClick={() => setViewport(id)}
                  aria-pressed={viewport === id}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-[6px] px-2.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                    viewport === id
                      ? "bg-white/[.07] text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3 w-3" /> {label}
                </button>
              ))}
            </div>
          </div>

          <BlockViewport key={"frame-" + block.slug} block={block} viewport={viewport} />
          <SourceDisclosure key={block.slug} slug={block.slug} />
        </section>

        <nav className="grid grid-cols-2 gap-3 border-t border-[color:var(--hairline)] pt-8">
          {previous ? (
            <Link
              to="/blocks/$slug"
              params={{ slug: previous.slug }}
              className="rounded-[12px] border border-[color:var(--hairline)] p-4 text-sm text-muted-foreground hover:bg-white/[.03] hover:text-foreground"
            >
              <span className="block font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                Previous
              </span>
              <span className="mt-1 block text-foreground">{previous.name}</span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              to="/blocks/$slug"
              params={{ slug: next.slug }}
              className="col-start-2 rounded-[12px] border border-[color:var(--hairline)] p-4 text-right text-sm text-muted-foreground hover:bg-white/[.03] hover:text-foreground"
            >
              <span className="block font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                Next
              </span>
              <span className="mt-1 block text-foreground">{next.name}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </SiteMain>
      <SiteFooter />
    </div>
  );
}
