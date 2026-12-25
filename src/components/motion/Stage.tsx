import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, RotateCcw, Repeat2, Maximize, Minimize } from "lucide-react";
import type { MotionRecipe, compileMotion } from "@/lib/motion-recipes";
import { Scene } from "./Scene";

const Ribbon = memo(function Ribbon() {
  return (
    <svg
      viewBox="0 0 760 370"
      preserveAspectRatio="none"
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="strands">
          <stop stopColor="var(--neon-pink)" />
          <stop offset=".29" stopColor="#ff46cd" />
          <stop offset=".57" stopColor="#6d29ed" />
          <stop offset=".8" stopColor="#7761ff" />
          <stop offset="1" stopColor="var(--neon-cyan)" />
        </linearGradient>
        <radialGradient id="glass">
          <stop stopColor="#040408" stopOpacity=".93" />
          <stop offset=".85" stopColor="#070709" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#strands)" strokeWidth=".85">
        {Array.from({ length: 58 }, (_, i) => (
          <path
            key={i}
            opacity={0.15 + 0.45 * Math.sin((Math.PI * i) / 58) ** 2}
            d={`M-8 ${106 + i * 2.7} C 186 ${540 - i * 6.6} 182 ${-100 + i * 7.7} 376 ${164 + i * 0.65} S 635 ${465 - i * 8.7} 768 ${97 + i * 3.1}`}
          />
        ))}
      </g>
      <ellipse cx="380" cy="188" rx="300" ry="185" fill="url(#glass)" />
    </svg>
  );
});
type Track = ReturnType<typeof compileMotion>;
export function Stage({
  recipe,
  track,
  duration,
  reduced,
  expanded,
  onExpand,
}: {
  recipe: MotionRecipe;
  track: Track;
  duration: number;
  reduced: boolean | null;
  expanded: boolean;
  onExpand: () => void;
}) {
  const screen = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLInputElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [rate, setRate] = useState(1);
  const [take, setTake] = useState(0);
  const replay = () => setTake((n) => n + 1);
  const position = useRef(duration);
  const seek = useCallback(
    (ms: number) => {
      position.current = ms;
      if (head.current) {
        head.current.value = String(ms);
        head.current.style.setProperty("--progress", (ms / duration) * 100 + "%");
      }
      if (readout.current) readout.current.textContent = (ms / 1000).toFixed(2);
    },
    [duration],
  );
  const animations = useCallback(
    () =>
      screen.current
        ?.getAnimations?.({ subtree: true })
        .filter((a) => "animationName" in a && a.animationName === track.name) ?? [],
    [track.name],
  );
  const pause = useCallback(() => {
    cancelAnimationFrame(frame.current);
    animations().forEach((a) => a.pause());
    setPlaying(false);
  }, [animations]);
  const scrub = (ms: number) => {
    pause();
    animations().forEach((a) => {
      a.currentTime = ms;
    });
    seek(ms);
  };
  const play = useCallback(
    (start: number) => {
      cancelAnimationFrame(frame.current);
      const clips = animations();
      if (reduced !== false || !clips.length) {
        seek(duration);
        setPlaying(false);
        return;
      }
      function begin(ms: number) {
        clips.forEach((a) => {
          a.currentTime = ms;
          a.playbackRate = rate;
          a.play();
        });
      }
      function tick() {
        const last = clips[clips.length - 1];
        const time =
          last.playState === "finished" ? duration : Math.min(duration, Number(last.currentTime));
        seek(time);
        if (time >= duration) {
          if (!loop) {
            setPlaying(false);
            return;
          }
          begin(0);
        }
        frame.current = requestAnimationFrame(tick);
      }
      begin(start);
      setPlaying(true);
      frame.current = requestAnimationFrame(tick);
    },
    [animations, rate, reduced, loop, seek, duration],
  );
  // CSS handles interpolation on the compositor. The only per-frame DOM writes
  // are the timeline thumb and time label, isolated from the React tree.
  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });
  useEffect(() => {
    playRef.current(0);
    return () => cancelAnimationFrame(frame.current);
  }, [track, take, reduced]);
  useEffect(() => {
    if (playing) play(position.current >= duration ? 0 : position.current);
  }, [play, playing, duration]);
  useEffect(() => {
    const hidden = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", hidden);
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            if (!entries[0].isIntersecting) pause();
          });
    if (screen.current) observer?.observe(screen.current);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [pause]);
  return (
    <section
      aria-label="Live motion preview"
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-1"
    >
      <div
        ref={screen}
        className={
          "lab-stage group relative isolate grid place-items-center overflow-hidden " +
          (expanded ? "min-h-[55vh]" : "min-h-72 flex-1 sm:min-h-[350px]")
        }
      >
        <style>{track.css + "\n.lab-stage ." + track.name + "{animation-play-state:paused}"}</style>
        <Ribbon />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.15em] text-zinc-300">
            <span className="size-1.5 rounded-full bg-neon-pink shadow-[var(--glow-pink)]" />
            Preview
          </div>
          <button
            className="lab-icon"
            type="button"
            onClick={onExpand}
            title={expanded ? "Restore workspace" : "Expand preview"}
            aria-label={expanded ? "Restore workspace" : "Expand preview"}
          >
            {expanded ? <Minimize size={16} /> : <Maximize size={16} />}
          </button>
        </div>
        <div className="relative flex w-full max-w-full items-center justify-center px-4">
          <Scene
            key={recipe.id}
            recipe={recipe}
            name={track.name}
            parts={track.parts}
            replay={replay}
          />
        </div>
        <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-2 text-xs">
          <h2 data-testid="motion-recipe-title" className="font-medium text-zinc-100">
            {recipe.title}
          </h2>
          <span className="font-mono text-[10px] text-zinc-400">{duration} ms</span>
        </div>
      </div>
      <div className="border-t border-hairline bg-surface-1 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-1">
          <button
            className="me-1 grid size-9 shrink-0 place-items-center rounded-full bg-white text-black hover:bg-zinc-200 disabled:opacity-40"
            aria-label={playing ? "Pause motion" : "Play motion"}
            disabled={!!reduced}
            onClick={() =>
              playing ? pause() : play(position.current >= duration ? 0 : position.current)
            }
          >
            {playing ? (
              <Pause size={15} fill="currentColor" />
            ) : (
              <Play size={15} fill="currentColor" />
            )}
          </button>
          <button
            type="button"
            className="lab-icon"
            title="Replay"
            aria-label="Replay"
            disabled={!!reduced}
            onClick={replay}
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="lab-icon"
            title="Loop"
            aria-label="Loop"
            disabled={!!reduced}
            aria-pressed={loop}
            onClick={() => setLoop(!loop)}
          >
            <Repeat2 size={17} />
          </button>
          <div className="ms-auto flex items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-400">
            <span ref={readout} className="text-zinc-200">
              {(duration / 1000).toFixed(2)}
            </span>
            <span>/</span>
            {(duration / 1000).toFixed(2)}s
          </div>
          <select
            aria-label="Playback speed"
            value={rate}
            disabled={!!reduced}
            onChange={(e) => setRate(Number(e.target.value))}
            className="ms-1 max-w-[70px] rounded-md border border-hairline bg-surface-2 p-1 font-mono text-[11px] text-zinc-200 sm:ms-3"
          >
            {[0.25, 0.5, 1, 1.5, 2].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 h-3 bg-[repeating-linear-gradient(90deg,transparent_0_3.9%,#45454b_3.9%_4%)]" />
        <input
          className="lab-range block"
          ref={head}
          type="range"
          min={0}
          step={1}
          max={duration}
          aria-label="Timeline in milliseconds"
          defaultValue={duration}
          disabled={!!reduced}
          style={{ "--progress": "100%" } as CSSProperties}
          onChange={(e) => scrub(e.currentTarget.valueAsNumber)}
        />
        <p className="mt-3 text-[13px] leading-5 text-zinc-400">{recipe.description}</p>
      </div>
    </section>
  );
}
