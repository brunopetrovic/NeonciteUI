import { MotionControl, observeMotion } from "@/registry/ui/motion-control";
import { useEffect, useRef, useState } from "react";
import { Layers, Layers2, Check } from "lucide-react";

const finishes = [
  { name: "Prism", color: "var(--neon-pink)", hue: 0 },
  { name: "Ion", color: "var(--neon-cyan)", hue: -135 },
  { name: "Ember", color: "var(--neon-orange)", hue: 65 },
] as const;
export function HeroGrid({ playing }: { playing: boolean }) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = grid.current;
    if (!node || !playing) return;
    const stop = observeMotion(node, (visible, reduced) => {
      node.style.animationPlayState = visible && !reduced ? "running" : "paused";
    });
    return () => {
      node.style.animationPlayState = "paused";
      stop();
    };
  }, [playing]);
  return (
    <div
      id="hero-grid"
      ref={grid}
      aria-hidden
      className="home-grid bg-grid-drift absolute -z-10 opacity-60"
    />
  );
}

export function HeroStack({
  playing,
  onPlayingChange,
}: {
  playing: boolean;
  onPlayingChange: (value: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const [finish, setFinish] = useState(0);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return (
    <div className="relative select-none pb-7 sm:pb-4">
      <div
        className="hero-assembly relative aspect-[640/540]"
        aria-hidden
        data-open={expanded}
        data-playing={playing}
        style={{ filter: finish ? `hue-rotate(${finishes[finish].hue}deg)` : undefined }}
        onPointerMove={(event) => {
          if (
            !playing ||
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const el = event.currentTarget;
          const { clientX, clientY } = event;
          cancelAnimationFrame(frame.current);
          frame.current = requestAnimationFrame(() => {
            const bounds = el.getBoundingClientRect();
            el.style.setProperty(
              "--dx",
              ((clientX - bounds.left) / bounds.width - 0.5) * 24 + "px",
            );
            el.style.setProperty(
              "--dy",
              ((clientY - bounds.top) / bounds.height - 0.5) * 20 + "px",
            );
          });
        }}
        onPointerLeave={(event) => {
          cancelAnimationFrame(frame.current);
          event.currentTarget.style.removeProperty("--dx");
          event.currentTarget.style.removeProperty("--dy");
        }}
      >
        {["plane", "base", "core", "cap"].map((layer) => (
          <img
            key={layer}
            draggable={false}
            src={"/stack.svg#" + layer}
            alt=""
            width={640}
            height={540}
            fetchPriority="high"
            className={"pointer-events-none absolute inset-0 w-full hero-" + layer}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-5 flex justify-center sm:bottom-4">
        <div
          role="group"
          aria-label="Illustration controls"
          className="flex items-center rounded-full border border-white/15 bg-surface-1/90 px-2 py-1 shadow-xl"
        >
          <button
            className="flex h-8 items-center gap-2 rounded-full px-3 text-xs font-medium text-zinc-300 hover:bg-surface-2 hover:text-white"
            type="button"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <Layers2 size={15} /> : <Layers size={15} />}
            {expanded ? "Stack layers" : "Expand layers"}
          </button>
          <span className="mx-1 h-4 w-px bg-hairline" />
          {finishes.map((f, i) => (
            <button
              key={f.name}
              type="button"
              title={f.name}
              aria-label={f.name + " lighting"}
              aria-pressed={finish === i}
              onClick={() => setFinish(i)}
              className="grid size-8 place-items-center rounded-full hover:bg-surface-3"
            >
              <span
                className="grid size-4 place-items-center rounded-full text-black"
                style={{
                  background: f.color,
                  boxShadow:
                    i === finish
                      ? "0 0 12px color-mix(in srgb," + f.color + " 55%,transparent)"
                      : undefined,
                }}
              >
                {i === finish && <Check size={12} strokeWidth={3} />}
              </span>
            </button>
          ))}
          <MotionControl
            compact
            controls="hero-grid"
            label="background motion"
            className="ms-1 size-8 border-hairline bg-surface-2"
            playing={playing}
            onPlayingChange={onPlayingChange}
          />
        </div>
      </div>
    </div>
  );
}
