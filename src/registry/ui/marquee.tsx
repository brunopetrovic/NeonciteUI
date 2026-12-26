"use client";
import { cn } from "@/lib/utils";
import { useId, useRef, useState, useEffect } from "react";
import { MotionControl, observeMotion } from "@/registry/ui/motion-control";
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
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const sync = useRef<(() => void) | null>(null);
  useEffect(() => {
    const el = track.current;
    if (!el?.animate || !items.length) return;
    let animation: Animation | undefined;
    const stop = observeMotion(el, (visible, reduced) => {
      if (reduced) {
        animation?.cancel();
        animation = undefined;
        sync.current = null;
        return;
      }
      if (!animation && visible) {
        animation = el.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
          {
            duration: (Number.isFinite(duration) ? Math.max(4, duration) : 18) * 1000,
            iterations: Infinity,
            direction: reverse ? "reverse" : "normal",
          },
        );
      }
      sync.current = () => {
        if (visible && el.dataset.paused !== "true") animation?.play();
        else animation?.pause();
      };
      sync.current();
    });
    return () => {
      stop();
      sync.current = null;
      animation?.cancel();
    };
  }, [duration, reverse, items.length]);
  useEffect(() => {
    sync.current?.();
  }, [paused, hover]);
  if (!items.length) return null;
  return (
    <div className={cn("flex w-full items-center gap-2", className)}>
      <div
        id={id}
        dir="ltr"
        className="min-w-0 flex-1 overflow-hidden motion-safe:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:overflow-visible"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          ref={track}
          data-paused={paused || hover}
          className="flex w-max min-w-[200%] motion-reduce:w-full motion-reduce:min-w-full"
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={cn(
                "flex flex-1 items-center justify-around motion-reduce:flex-wrap motion-reduce:gap-y-2",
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
      <MotionControl
        label="marquee"
        controls={id}
        compact
        playing={!paused}
        onPlayingChange={(playing) => setPaused(!playing)}
        className="text-neon-cyan"
      />
    </div>
  );
}
