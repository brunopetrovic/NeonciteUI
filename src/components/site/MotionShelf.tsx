import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { Ribbon } from "@/components/motion/Ribbon";
import { SplitText, type SplitTextProps } from "@/registry/ui/split-text";

const entrances = [
  { title: "Rise", effect: "rise", by: "word" },
  { title: "Mask", effect: "mask", by: "character" },
  { title: "Hinge", effect: "hinge", by: "character" },
] as const satisfies readonly (Pick<SplitTextProps, "effect" | "by"> & { title: string })[];

export function MotionShelf() {
  const [selected, select] = useState(1);
  const [take, replay] = useState(0);
  const { by, effect } = entrances[selected];
  return (
    <section
      aria-label="Typography playground"
      className="relative isolate mt-14 grid overflow-hidden rounded-2xl border border-hairline bg-surface-1 md:grid-cols-[.8fr_1.2fr]"
    >
      <div className="grid justify-items-start content-center gap-3 p-6 sm:p-9">
        <h2 className="text-[28px] font-semibold tracking-[-.045em]">Motion Lab</h2>
        <p className="max-w-[35ch] text-sm leading-relaxed text-zinc-400">
          Try a headline reveal, tune a spring or copy the React and CSS for an interaction.
        </p>
        <Link
          to="/docs/motion"
          className="group mt-2 inline-flex items-center gap-2 text-sm font-medium text-neon-cyan"
        >
          Explore Motion Lab{" "}
          <ArrowUpRight
            aria-hidden
            size={16}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
      <div className="relative isolate grid min-h-56 place-items-center overflow-hidden border-t border-hairline bg-black md:border-s md:border-t-0">
        <div className="absolute inset-0 -z-10 opacity-90">
          <Ribbon />
        </div>
        <div className="absolute inset-x-5 top-4 flex justify-between font-mono text-[10px] uppercase tracking-[.13em] text-zinc-400">
          <Link
            to="/components/$slug"
            params={{ slug: "split-text" }}
            className="inline-flex items-center gap-1 hover:text-white"
          >
            Split text <ArrowUpRight size={12} aria-hidden />
          </Link>
          <span className="text-neon-pink motion-reduce:hidden">Live preview</span>
        </div>
        <p className="text-[clamp(34px,5vw,66px)] font-semibold tracking-[-.06em] text-white [text-shadow:0_3px_18px_#000]">
          <SplitText
            key={selected + "-" + take}
            text="In motion."
            effect={effect}
            by={by}
            stagger={by === "word" ? 80 : 34}
            duration={460}
          />
        </p>
        <div
          role="group"
          aria-label="Headline animation"
          className="absolute bottom-4 flex items-center gap-1 rounded-full border border-white/15 bg-surface-1/95 p-1 text-xs text-zinc-400 motion-reduce:hidden"
        >
          {entrances.map(({ title }, i) => (
            <button
              type="button"
              key={title}
              aria-pressed={i === selected}
              onClick={() => {
                select(i);
                replay((n) => n + 1);
              }}
              className="h-8 rounded-full px-3 hover:text-white aria-pressed:bg-surface-3 aria-pressed:text-white motion-safe:transition-colors"
            >
              {title}
            </button>
          ))}
          <button
            type="button"
            aria-label="Replay headline"
            onClick={() => replay((n) => n + 1)}
            className="grid size-8 place-items-center rounded-full text-neon-cyan hover:bg-surface-3"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
