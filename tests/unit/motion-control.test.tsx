import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionControl, observeMotionCanvas } from "@/registry/ui/motion-control";
import { Marquee } from "@/registry/ui/marquee";
import { Aurora } from "@/registry/ui/aurora";
import { Constellation } from "@/registry/ui/constellation";
import { BorderBeam } from "@/registry/ui/border-beam";
import { RetroGrid } from "@/registry/ui/retro-grid";

const original = Object.getOwnPropertyDescriptor(Element.prototype, "animate");
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (original) Object.defineProperty(Element.prototype, "animate", original);
  else Reflect.deleteProperty(Element.prototype, "animate");
});

function environment() {
  const track = { cancel: vi.fn(), pause: vi.fn(), play: vi.fn() };
  const animate = vi.fn(() => track);
  Object.defineProperty(Element.prototype, "animate", { configurable: true, value: animate });
  const visibility = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => preference);
  const listeners = new Set<(value: boolean) => void>();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      notify: (value: boolean) => void;
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        this.notify = (value) => callback([{ isIntersecting: !value }, { isIntersecting: value }]);
      }
      observe() {
        listeners.add(this.notify);
      }
      disconnect() {
        listeners.delete(this.notify);
      }
    },
  );
  return {
    ...track,
    animate,
    listeners,
    visible: (value: boolean) => listeners.forEach((listener) => listener(value)),
    hidden: (value: boolean) => {
      visibility.mockReturnValue(value);
      document.dispatchEvent(new Event("visibilitychange"));
    },
    reduce: (matches: boolean) => {
      preference.matches = matches;
      preference.dispatchEvent(new Event("change"));
    },
  };
}

describe("Motion controls", () => {
  it("supports keyboard control with a stable focus target and named region", async () => {
    const user = userEvent.setup();
    function Scene() {
      const [playing, setPlaying] = useState(true);
      return (
        <>
          <div id="field" />
          <MotionControl
            label="stars"
            controls="field"
            compact
            playing={playing}
            onPlayingChange={setPlaying}
          />
        </>
      );
    }
    render(<Scene />);
    const button = screen.getByRole("button", { name: "Pause stars" });
    expect(button).toHaveAttribute("aria-controls", "field");
    await user.tab();
    await user.keyboard(" ");
    expect(button).toHaveAccessibleName("Play stars");
    await user.keyboard("{Enter}");
    expect(button).toHaveAccessibleName("Pause stars");
    expect(button).toHaveFocus();
  });

  it("keeps intentional pauses when marquee visibility or tab state changes", () => {
    const env = environment();
    const { unmount } = render(<Marquee items={["One", "Two"]} />);
    expect(screen.getAllByRole("list")).toHaveLength(1);
    expect(env.animate).not.toHaveBeenCalled();
    env.visible(true);
    fireEvent.click(screen.getByRole("button", { name: "Pause marquee" }));
    env.play.mockClear();
    env.hidden(true);
    env.hidden(false);
    env.visible(false);
    env.visible(true);
    expect(env.play).not.toHaveBeenCalled();
    env.visible(false);
    fireEvent.click(screen.getByRole("button", { name: "Play marquee" }));
    expect(env.play).not.toHaveBeenCalled();
    env.visible(true);
    expect(env.play).toHaveBeenCalledOnce();
    expect(env.animate).toHaveBeenCalledOnce();
    unmount();
    expect(env.listeners.size).toBe(0);
    expect(env.cancel).toHaveBeenCalledOnce();
  });

  it("bounds pulsing star tracks and suspends the entire scene in the background", () => {
    const env = environment();
    const { container, unmount } = render(
      <>
        <Constellation count={80} animated />
        <Aurora animated />
        <RetroGrid animated />
        <BorderBeam repeat />
      </>,
    );
    const beam = container.querySelector("span span") as HTMLElement;
    expect(beam.style.animationPlayState).toBe("paused");
    env.visible(true);
    expect(beam.style.animationPlayState).toBe("running");
    expect(env.animate).toHaveBeenCalledTimes(7);
    env.hidden(true);
    expect(env.pause).toHaveBeenCalledTimes(7);
    expect(beam.style.animationPlayState).toBe("paused");
    env.hidden(false);
    env.reduce(true);
    expect(beam.style.animationPlayState).toBe("paused");
    expect(env.animate).toHaveBeenCalledTimes(7);
    unmount();
    expect(env.listeners.size).toBe(0);
    expect(env.cancel).toHaveBeenCalledTimes(7);
  });

  it("coalesces pointer geometry reads and redraws an idle canvas only at 30 Hz", () => {
    const env = environment();
    const { container } = render(<canvas />);
    const canvas = container.querySelector("canvas")!;
    vi.spyOn(canvas, "clientWidth", "get").mockReturnValue(960);
    vi.spyOn(canvas, "clientHeight", "get").mockReturnValue(360);
    const bounds = vi
      .spyOn(canvas, "getBoundingClientRect")
      .mockReturnValue(new DOMRect(0, 0, 960, 360));
    let frame: FrameRequestCallback | undefined;
    vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) => {
      frame = fn;
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {
      frame = undefined;
    });
    const ctx = {
      clearRect: vi.fn(),
      setTransform: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
    const paint = vi.fn();
    const stop = observeMotionCanvas(
      canvas,
      ctx,
      { animated: true, interactive: true, speed: 1 },
      paint,
    );
    env.visible(true);
    frame?.(100);
    paint.mockClear();
    frame?.(117);
    expect(paint).not.toHaveBeenCalled();
    frame?.(134);
    expect(paint).toHaveBeenCalledOnce();
    fireEvent.pointerMove(container, { clientX: 40, clientY: 100 });
    fireEvent.pointerMove(container, { clientX: 200, clientY: 300 });
    expect(bounds).not.toHaveBeenCalled();
    frame?.(151);
    expect(bounds).toHaveBeenCalledOnce();
    expect(paint.mock.lastCall?.[0]).toMatchObject({ px: 200, py: 300 });
    env.hidden(true);
    expect(frame).toBeUndefined();
    stop?.();
    expect(env.listeners.size).toBe(0);
  });
});
