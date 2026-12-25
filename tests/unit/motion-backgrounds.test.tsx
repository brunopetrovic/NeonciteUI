import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DistortionGrid } from "@/registry/ui/distortion-grid";
import { FluidGradient } from "@/registry/ui/fluid-gradient";
import { LightRays } from "@/registry/ui/light-rays";
import { ParticleField } from "@/registry/ui/particle-field";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function environment() {
  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => preference);
  const observers = new Set<(visible: boolean) => void>();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      notify: (visible: boolean) => void;
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        this.notify = (visible) => callback([{ isIntersecting: visible }]);
      }
      observe() {
        observers.add(this.notify);
      }
      disconnect() {
        observers.delete(this.notify);
      }
    },
  );
  const frames = new Map<number, FrameRequestCallback>();
  let id = 0;
  vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => {
    frames.set(++id, run);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (key: number) => frames.delete(key));
  return {
    frames,
    observers,
    visible(value: boolean) {
      observers.forEach((notify) => notify(value));
    },
    reduced(matches: boolean) {
      preference.matches = matches;
      preference.dispatchEvent(new Event("change"));
    },
    tick(now: number) {
      const callbacks = [...frames.values()];
      frames.clear();
      callbacks.forEach((callback) => callback(now));
    },
  };
}

function canvas(width = 320, height = 200) {
  const ctx = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  );
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(width);
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(height);
  vi.stubGlobal("devicePixelRatio", 4);
  return ctx;
}

describe("Decorative motion backgrounds", () => {
  it("renders static server markup without running browser APIs", () => {
    const html = renderToStaticMarkup(
      <>
        <ParticleField animated />
        <DistortionGrid animated />
        <FluidGradient animated />
        <LightRays animated origin="left" />
      </>,
    );
    expect(html.match(/aria-hidden="true"/g)).toHaveLength(4);
    expect(html).toContain("repeating-conic-gradient");
    expect(html).toContain("radial-gradient");
    expect(html).not.toContain("tabindex");
  });
  it("renders a bounded static field by default and avoids work while offscreen", () => {
    const env = environment();
    const ctx = canvas();
    const { container } = render(<ParticleField count={10000} />);
    expect(ctx.clearRect).not.toHaveBeenCalled();
    env.visible(true);
    const field = container.querySelector("canvas")!;
    expect([field.width, field.height]).toEqual([400, 250]);
    expect(ctx.arc.mock.calls.length).toBeGreaterThan(0);
    expect(ctx.arc.mock.calls.length).toBeLessThanOrEqual(330);
    expect(env.frames.size).toBe(0);
  });
  it("caps the backing pixel budget even on very large displays", () => {
    const env = environment();
    canvas(5000, 2000);
    const { container } = render(<DistortionGrid spacing={0} />);
    env.visible(true);
    const field = container.querySelector("canvas")!;
    expect(field.width * field.height).toBeLessThanOrEqual(2000000);
    expect(field.width).toBeGreaterThan(0);
    expect(env.frames.size).toBe(0);
  });
  it.each([ParticleField, DistortionGrid])(
    "pauses canvas loops on live preference, visibility and prop changes",
    (Background) => {
      const env = environment();
      const ctx = canvas();
      const { rerender, unmount } = render(<Background animated />);
      env.reduced(true);
      env.visible(true);
      expect(ctx.clearRect).toHaveBeenCalled();
      expect(env.frames.size).toBe(0);
      env.reduced(false);
      expect(env.frames.size).toBe(1);
      env.tick(100);
      const initial = ctx.clearRect.mock.calls.length;
      env.tick(116);
      expect(ctx.clearRect).toHaveBeenCalledTimes(initial);
      env.tick(134);
      expect(ctx.clearRect).toHaveBeenCalledTimes(initial + 1);
      env.visible(false);
      expect(env.frames.size).toBe(0);
      env.visible(true);
      expect(env.frames.size).toBe(1);
      env.reduced(true);
      expect(env.frames.size).toBe(0);
      env.reduced(false);
      rerender(<Background animated={false} />);
      env.visible(true);
      expect(env.frames.size).toBe(0);
      unmount();
      expect(env.observers.size).toBe(0);
      env.reduced(true);
      env.reduced(false);
      expect(env.frames.size).toBe(0);
    },
  );
  it("warps towards parent pointer coordinates without intercepting clicks", () => {
    const env = environment();
    const ctx = canvas();
    const clicked = vi.fn();
    const { container, getByRole } = render(
      <div>
        <DistortionGrid animated />
        <button onClick={clicked}>Save</button>
      </div>,
    );
    env.visible(true);
    const field = container.querySelector("canvas")!;
    vi.spyOn(field, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 20, 160, 100));
    env.tick(100);
    fireEvent.pointerMove(getByRole("button"), { clientX: 155, clientY: 100 });
    env.tick(160);
    expect(ctx.createRadialGradient.mock.lastCall?.at(0)).toBeGreaterThan(200);
    fireEvent.click(getByRole("button"));
    expect(clicked).toHaveBeenCalledOnce();
  });
  it.each([FluidGradient, LightRays])(
    "keeps layers static until animation is permitted and cancels them on unmount",
    (Background) => {
      const env = environment();
      const track = { play: vi.fn(), pause: vi.fn(), cancel: vi.fn(), playbackRate: 1 };
      const original = Object.getOwnPropertyDescriptor(Element.prototype, "animate");
      const animate = vi.fn(() => track);
      Object.defineProperty(Element.prototype, "animate", { configurable: true, value: animate });
      try {
        const { rerender, unmount } = render(<Background />);
        env.visible(true);
        expect(animate).not.toHaveBeenCalled();
        rerender(<Background animated speed={20} />);
        env.reduced(true);
        env.visible(true);
        expect(animate).not.toHaveBeenCalled();
        env.reduced(false);
        expect(animate).toHaveBeenCalledTimes(3);
        expect(track.playbackRate).toBe(3);
        env.visible(false);
        expect(track.pause).toHaveBeenCalledTimes(3);
        env.visible(true);
        expect(animate).toHaveBeenCalledTimes(3);
        env.reduced(true);
        expect(track.pause).toHaveBeenCalledTimes(6);
        env.reduced(false);
        rerender(<Background animated={false} />);
        expect(track.pause).toHaveBeenCalledTimes(9);
        unmount();
        expect(track.cancel).toHaveBeenCalledTimes(3);
        expect(env.observers.size).toBe(0);
      } finally {
        if (original) Object.defineProperty(Element.prototype, "animate", original);
        else Reflect.deleteProperty(Element.prototype, "animate");
      }
    },
  );
});
