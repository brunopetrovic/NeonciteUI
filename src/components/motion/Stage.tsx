import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, RotateCcw, Repeat2, Maximize, Minimize } from "lucide-react";
import type { MotionRecipe, compileMotion } from "@/lib/motion-recipes";
import { Scene } from "./Scene";
import { observeMotion } from "@/registry/ui/motion-control";

import { Ribbon } from "./Ribbon";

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
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [rate, setRate] = useState(1);
  const position = useRef(0);
  const paused = useRef(false);
  const [request, setRequest] = useState(0);
  function transport(ms: number, pause: boolean) {
    paused.current = pause;
    position.current = ms;
    setRequest((id) => id + 1);
  }
  const replay = () => transport(0, false);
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
  useEffect(() => {
    const node = screen.current;
    if (node) return observeMotion(node, setVisible);
  }, []);

  useEffect(() => {
    // Parameter edits can replace the animation even when its viewport is hidden.
    // Preserve a manually scrubbed or paused position across such changes.
    if (!paused.current) position.current = 0;
  }, [track]);

  useEffect(() => {
    const clips =
      screen.current
        ?.getAnimations?.({ subtree: true })
        .filter((a) => "animationName" in a && a.animationName === track.name) ?? [];
    const start = Math.min(position.current, duration);
    const canPlay =
      visible && reduced === false && !paused.current && start < duration && clips.length > 0;
    setPlaying(canPlay);
    if (reduced !== false) {
      // The reduced-motion stylesheet renders the settled pose. Keep the
      // previous position so returning to full motion honors a manual pause.
      if (head.current) {
        head.current.value = String(duration);
        head.current.style.setProperty("--progress", "100%");
      }
      if (readout.current) readout.current.textContent = (duration / 1000).toFixed(2);
      return;
    }
    seek(start);
    for (const clip of clips) {
      clip.currentTime = start;
      clip.playbackRate = rate;
      if (canPlay) clip.play();
      else clip.pause();
    }
    if (!canPlay) return;

    // CSS interpolates on the compositor. Only the timeline and time label
    // are updated per frame, outside the React tree.
    let frame = 0;
    const last = clips[clips.length - 1];
    function tick() {
      const ms =
        last.playState === "finished" ? duration : Math.min(duration, Number(last.currentTime));
      // The playhead also supplies the resume point if the stage leaves the
      // viewport before the next animation frame.
      seek(loop && ms >= duration ? 0 : ms);
      if (ms >= duration) {
        if (!loop) {
          setPlaying(false);
          return;
        }
        for (const clip of clips) {
          clip.currentTime = 0;
          clip.play();
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    // The next effect pauses only the clips still attached to the stage.
    // Pausing a CSS animation canceled by a media query restarts it at frame 0.
    return () => cancelAnimationFrame(frame);
  }, [track, request, visible, reduced, duration, rate, loop, seek]);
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
            disabled={reduced !== false}
            onClick={() =>
              transport(!playing && position.current >= duration ? 0 : position.current, playing)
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
            disabled={reduced !== false}
            onClick={replay}
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="lab-icon"
            title="Loop"
            aria-label="Loop"
            disabled={reduced !== false}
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
            disabled={reduced !== false}
            onChange={(e) => setRate(Number(e.target.value))}
            className="ms-1 max-w-[70px] rounded-md border border-hairline bg-surface-2 p-1 font-mono text-[11px] text-zinc-200 sm:ms-3 [color-scheme:dark]"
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
          disabled={reduced !== false}
          style={{ "--progress": "100%" } as CSSProperties}
          onChange={(e) => transport(e.currentTarget.valueAsNumber, true)}
        />
        <p className="mt-3 text-[13px] leading-5 text-zinc-400">{recipe.description}</p>
      </div>
    </section>
  );
}
