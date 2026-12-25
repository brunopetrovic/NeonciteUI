"use client";
import { cn } from "../lib/utils";
import { useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
export function Marquee({
  items,
  duration = 18,
  reverse = false,
  className,
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const animation = useRef<Animation | null>(null);
  useEffect(() => {
    const el = track.current;
    if (!el?.animate) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      animation.current?.cancel();
      animation.current = motion.matches
        ? null
        : el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }], {
            duration: Math.max(4, duration) * 1000,
            iterations: Infinity,
            direction: reverse ? "reverse" : "normal",
          });
      if (animation.current && el.dataset.paused === "true") animation.current.pause();
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      animation.current?.cancel();
    };
  }, [duration, reverse]);
  useEffect(() => {
    if (paused || hover) animation.current?.pause();
    else animation.current?.play();
  }, [paused, hover]);
  return (
    <div className={cn("flex w-full items-center gap-2", className)}>
      <div
        dir="ltr"
        className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-auto"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          ref={track}
          data-paused={paused || hover}
          className="flex w-max min-w-[200%] motion-reduce:min-w-full"
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={cn(
                "flex flex-1 items-center justify-around",
                copy && "motion-reduce:hidden",
              )}
            >
              {items.map((item, i) => (
                <li
                  key={i}
                  dir="auto"
                  className="mx-2 whitespace-nowrap rounded-full border border-hairline bg-surface-1 px-4 py-2 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Play marquee" : "Pause marquee"}
        onClick={() => setPaused(!paused)}
        className="grid size-9 place-items-center rounded-full border border-hairline text-neon-cyan motion-reduce:hidden"
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
