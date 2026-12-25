"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "../lib/utils";

export type MotionControlProps = {
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  /** Name of the animation, e.g. "background". */
  label: string;
  /** Optional id of the controlled region. */
  controls?: string;
  compact?: boolean;
  className?: string;
};

export function MotionControl({
  playing,
  onPlayingChange,
  label,
  controls,
  compact = false,
  className,
}: MotionControlProps) {
  const action = playing ? "Pause" : "Play";
  const Icon = playing ? Pause : Play;
  const name = (action + " " + label).trim();
  return (
    <button
      type="button"
      aria-label={name}
      aria-controls={controls}
      title={compact ? name : undefined}
      onClick={() => onPlayingChange(!playing)}
      className={cn(
        "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full border border-foreground/25 bg-surface-0/85 text-sm font-medium text-foreground hover:border-neon-cyan/70 hover:text-neon-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-[color,border-color,scale] motion-safe:active:scale-95 motion-reduce:hidden",
        compact ? "w-9" : "min-w-24 px-3",
        className,
      )}
    >
      <Icon aria-hidden size={14} fill="currentColor" />
      {!compact && action}
    </button>
  );
}

/** Observe environmental constraints separately from the user's play/pause choice. */
export function observeMotion(node: Element, sync: (visible: boolean, reduced: boolean) => void) {
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let intersecting = typeof IntersectionObserver === "undefined";
  let disposed = false;
  const notify = () => {
    if (!disposed) sync(intersecting && !document.hidden, !!motion?.matches);
  };
  const observer =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver((entries) => {
          intersecting = entries[entries.length - 1].isIntersecting;
          notify();
        });
  observer?.observe(node);
  document.addEventListener("visibilitychange", notify);
  motion?.addEventListener("change", notify);
  notify();
  return () => {
    disposed = true;
    observer?.disconnect();
    document.removeEventListener("visibilitychange", notify);
    motion?.removeEventListener("change", notify);
  };
}

type Layer = { frames: Keyframe[]; period: number };

/** Animate stable child layers lazily. Pauses preserve each layer's phase. */
export function useMotionLayers<T extends Element = HTMLDivElement>(
  layers: readonly Layer[],
  animated: boolean,
  speed = 1,
) {
  const container = useRef<T>(null);
  const tracks = useRef<Animation[]>([]);
  useEffect(
    () => () => {
      tracks.current.forEach((track) => track.cancel());
      tracks.current = [];
    },
    [layers],
  );
  useEffect(() => {
    const node = container.current;
    if (!animated || !node?.animate) return;
    const stop = observeMotion(node, (visible, reduced) => {
      if (!visible || reduced) {
        tracks.current.forEach((track) => track.pause());
        return;
      }
      if (!tracks.current.length) {
        if (node.children.length < layers.length) return;
        tracks.current = layers.map(({ frames, period }, index) =>
          node.children[index].animate(frames, {
            duration: period,
            iterations: Infinity,
            easing: "ease-in-out",
            direction: "alternate",
          }),
        );
      }
      for (const track of tracks.current) {
        track.playbackRate = Number.isFinite(speed) ? Math.min(3, Math.max(0.25, speed)) : 1;
        track.play();
      }
    });
    return () => {
      stop();
      tracks.current.forEach((track) => track.pause());
    };
  }, [animated, speed, layers]);
  return container;
}

/**
 * Attach ref to the layout container and give each moving child a stable data attribute.
 * Call capture just before updating the state that controls the layout.
 */
export function useLayoutMotion<T extends HTMLElement>(
  layout: unknown,
  keyAttribute: `data-${string}`,
  enabled = true,
) {
  const ref = useRef<T>(null);
  const pending = useRef<{ positions: Map<string, DOMRect>; active?: string } | null>(null);
  const selector = "[" + keyAttribute + "]";

  function capture(active?: string) {
    pending.current = null;
    const root = ref.current;
    if (
      !enabled ||
      !root?.animate ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    )
      return;
    const nodes = root.querySelectorAll<HTMLElement>(selector);
    if (!nodes.length || nodes.length > 24) return;
    // Read the painted positions, including any interrupted transforms.
    const positions = new Map<string, DOMRect>();
    nodes.forEach((node) =>
      positions.set(node.getAttribute(keyAttribute)!, node.getBoundingClientRect()),
    );
    pending.current = { positions, active };
  }

  useLayoutEffect(() => {
    const before = pending.current;
    pending.current = null;
    const root = ref.current;
    if (!enabled || !before || !root) return;
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motion?.matches) return;

    // React has now committed the new layout. Finish all reads before writing
    // any transforms and skip new, stationary or very distant items.
    const nodes = root.querySelectorAll<HTMLElement>(selector);
    if (nodes.length > 24) return;
    const moves = Array.from(nodes, (node) => {
      const key = node.getAttribute(keyAttribute)!;
      const first = before.positions.get(key);
      const last = node.getBoundingClientRect();
      return {
        node,
        active: key === before.active,
        x: first ? first.left - last.left : 0,
        y: first ? first.top - last.top : 0,
      };
    });
    const running: Animation[] = [];
    for (const { node, x, y, active } of moves) {
      if ((Math.abs(x) < 1 && Math.abs(y) < 1) || Math.abs(y) > window.innerHeight * 0.75) continue;
      const zIndex = active ? 2 : 1;
      running.push(
        node.animate(
          [
            { transform: "translate(" + x + "px," + y + "px)", zIndex },
            { transform: "none", zIndex },
          ],
          { duration: active ? 260 : 210, easing: "cubic-bezier(.2,.8,.2,1)" },
        ),
      );
    }
    const cancel = () => running.forEach((animation) => animation.cancel());
    motion?.addEventListener("change", cancel);
    return () => {
      motion?.removeEventListener("change", cancel);
      cancel();
    };
  }, [layout, enabled, keyAttribute, selector]);

  return { ref, capture };
}

type CanvasFrame = {
  width: number;
  height: number;
  compact: boolean;
  px: number;
  py: number;
  hover: number;
  delta: number;
};

/** Draw a static frame when motion is disabled. Share one clock, resize handler
 * and pointer sample per canvas regardless of the number of shapes. */
export function observeMotionCanvas(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  { animated, interactive, speed }: { animated: boolean; interactive: boolean; speed: number },
  paint: (frame: CanvasFrame) => void,
) {
  const parent = canvas.parentElement;
  if (!parent) return;
  const rate = Number.isFinite(speed) ? Math.min(3, Math.max(0.25, speed)) : 1;
  let disposed = false;
  let visible = false,
    reduced = false;
  let width = 0,
    height = 0,
    compact = false;
  let frame = 0,
    last = 0;
  let px = 0,
    py = 0,
    hover = 0;
  let active = false;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    compact = width < 600;
    if (!width || !height) return;
    // Bound both backing-store resolution and total pixels on large displays.
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      compact ? 1.25 : 1.75,
      Math.sqrt(2000000 / (width * height)),
    );
    const w = Math.max(1, Math.floor(width * ratio));
    const h = Math.max(1, Math.floor(height * ratio));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  };

  const draw = (delta = 0) => {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    paint({ width, height, compact, px, py, hover, delta });
  };
  // A trackpad can send several events per frame. Read geometry once at draw time.
  let pending: PointerEvent | undefined;
  const move = (event: PointerEvent) => {
    pending = event;
  };
  const position = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    px = ((event.clientX - bounds.left) * width) / bounds.width;
    py = ((event.clientY - bounds.top) * height) / bounds.height;
    active = true;
  };
  const leave = () => {
    active = false;
    pending = undefined;
  };
  const tick = (now: number) => {
    // Keep high-refresh displays from increasing CPU usage.
    const elapsed = now - last;
    if (!last || elapsed >= (compact || (!active && !pending) ? 1000 / 30 : 1000 / 60) - 1) {
      if (pending) {
        position(pending);
        pending = undefined;
      }
      const delta = last ? Math.min(elapsed, 64) : 0;
      last = now;
      hover += ((active ? 1 : 0) - hover) * (1 - Math.exp(-delta * 0.012));
      draw(delta * 0.001 * rate);
    }
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    leave();
    hover = 0;
    parent.removeEventListener("pointermove", move);
    parent.removeEventListener("pointerleave", leave);
    parent.removeEventListener("pointercancel", leave);
    parent.removeEventListener("pointerup", endTouch);
  };
  function endTouch(event: PointerEvent) {
    if (event.pointerType !== "mouse") leave();
  }
  const sync = () => {
    stop();
    if (disposed || !visible) return;
    resize();
    draw();
    if (!animated || reduced || !width || !height || typeof requestAnimationFrame !== "function")
      return;
    if (interactive) {
      parent.addEventListener("pointermove", move, { passive: true });
      parent.addEventListener("pointerleave", leave);
      parent.addEventListener("pointercancel", leave);
      parent.addEventListener("pointerup", endTouch);
    }
    frame = requestAnimationFrame(tick);
  };
  const unsubscribe = observeMotion(canvas, (inView, reduce) => {
    visible = inView;
    reduced = reduce;
    sync();
  });
  const size =
    typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(() => {
          if (canvas.clientWidth !== width || canvas.clientHeight !== height) sync();
        });
  size?.observe(canvas);
  if (!size) window.addEventListener("resize", sync);
  return () => {
    stop();
    disposed = true;
    unsubscribe();
    size?.disconnect();
    window.removeEventListener("resize", sync);
  };
}
