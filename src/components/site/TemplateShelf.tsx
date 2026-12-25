import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { templates } from "@/registry/landing.json";
import { BlockTile } from "./BlockTile";

export function TemplateShelf() {
  const row = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    const el = row.current;
    if (!el) return;
    const step = (el.firstElementChild?.clientWidth ?? 0) + 16;
    const end = el.scrollWidth - el.clientWidth;
    const target = el.scrollLeft + direction * step;
    el.scrollTo({
      left:
        el.scrollLeft >= end - 2 && direction > 0
          ? 0
          : el.scrollLeft < 2 && direction < 0
            ? end
            : target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-[-.04em] sm:text-[28px]">
            Application templates
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Try complete workflows with sample data, then take the source.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/blocks"
            search={{ category: "Template" }}
            className="me-3 flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            View all <ArrowRight size={15} />
          </Link>
          {[-1, 1].map((n) => (
            <button
              key={n}
              type="button"
              className="grid size-9 place-items-center rounded-lg border border-hairline hover:bg-surface-2"
              onClick={() => scroll(n)}
              aria-label={n === 1 ? "Next templates" : "Previous templates"}
            >
              {n === 1 ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={row}
        className="-m-1.5 flex snap-x snap-mandatory gap-4 overflow-x-auto p-1.5 [scrollbar-width:none]"
      >
        {templates.map((block) => (
          <div
            key={block.slug}
            className="w-[86%] shrink-0 snap-start scroll-ms-1.5 sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]"
          >
            <BlockTile block={block} />
          </div>
        ))}
      </div>
    </section>
  );
}
