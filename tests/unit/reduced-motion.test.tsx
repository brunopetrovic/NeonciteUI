import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, it, expect, vi } from "vitest";
import { Typewriter } from "@/registry/ui/typewriter";
import { ScrambleText } from "@/registry/ui/scramble-text";
import { RevealOnScroll } from "@/registry/ui/reveal-on-scroll";
import { RippleButton } from "@/registry/ui/ripple-button";
import { RetroGrid } from "@/registry/ui/retro-grid";
import { Marquee } from "@/registry/ui/marquee";

function preferences(initial = false) {
  const query = Object.assign(new EventTarget(), { matches: initial });
  vi.stubGlobal("matchMedia", () => query);
  return (matches: boolean) => {
    query.matches = matches;
    act(() => {
      query.dispatchEvent(new Event("change"));
    });
  };
}

function animationSpy() {
  const animation = { cancel: vi.fn(), pause: vi.fn(), play: vi.fn() };
  const animate = vi.fn(() => animation);
  Object.defineProperty(HTMLElement.prototype, "animate", { value: animate, configurable: true });
  Object.defineProperty(HTMLElement.prototype, "getAnimations", {
    value: () => [animation],
    configurable: true,
  });
  return { animate, ...animation };
}
const originalAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "animate");
const originalGetAnimations = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  "getAnimations",
);
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  if (originalAnimate) Object.defineProperty(HTMLElement.prototype, "animate", originalAnimate);
  else Reflect.deleteProperty(HTMLElement.prototype, "animate");
  if (originalGetAnimations)
    Object.defineProperty(HTMLElement.prototype, "getAnimations", originalGetAnimations);
  else Reflect.deleteProperty(HTMLElement.prototype, "getAnimations");
});

describe("live reduced motion preference", () => {
  it("finishes decorative text immediately and releases both intervals", () => {
    vi.useFakeTimers();
    const reduce = preferences();
    const { rerender } = render(
      <>
        <Typewriter text="Hello" />
        <ScrambleText text="Status" alphabet="X" />
      </>,
    );
    act(() => {
      vi.advanceTimersByTime(75);
    });
    expect(screen.getAllByText("Hello")).toHaveLength(1);
    expect(screen.getAllByText("Status")).toHaveLength(1);
    reduce(true);
    expect(screen.getAllByText("Hello")).toHaveLength(2);
    expect(screen.getAllByText("Status")).toHaveLength(2);
    expect(vi.getTimerCount()).toBe(0);
    rerender(
      <>
        <Typewriter text="Updated" />
        <ScrambleText text="Changed" />
      </>,
    );
    expect(screen.getAllByText("Updated")).toHaveLength(2);
    expect(screen.getAllByText("Changed")).toHaveLength(2);
    reduce(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("avoids creating background animations until permitted and cancels them on change", () => {
    const reduce = preferences(true);
    const { animate, cancel } = animationSpy();
    const { unmount } = render(<RetroGrid animated />);
    expect(animate).not.toHaveBeenCalled();
    reduce(false);
    expect(animate).toHaveBeenCalledTimes(1);
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(1);
    unmount();
    reduce(false);
    expect(animate).toHaveBeenCalledTimes(1);
  });

  it("preserves explicit marquee pauses while changing preferences", () => {
    const reduce = preferences();
    const { animate, pause, cancel } = animationSpy();
    render(<Marquee items={["Logs", "Spans"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause marquee" }));
    expect(pause).toHaveBeenCalledTimes(1);
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(1);
    reduce(false);
    expect(animate).toHaveBeenCalledTimes(2);
    expect(pause).toHaveBeenCalledTimes(2);
  });

  it("cancels the ripple and leaves the action available", () => {
    const reduce = preferences();
    const { animate, cancel } = animationSpy();
    const click = vi.fn();
    render(<RippleButton onClick={click}>Run</RippleButton>);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(animate).toHaveBeenCalledTimes(1);
    cancel.mockClear();
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(1);
    fireEvent.click(button);
    expect(animate).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(2);
  });

  it("cancels scroll reveals without animating again when motion is restored", () => {
    const reduce = preferences();
    const { animate, cancel } = animationSpy();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
        observe() {
          this.callback([{ isIntersecting: true }]);
        }
        disconnect() {}
      },
    );
    render(
      <RevealOnScroll variant="zoom">
        <button>Go</button>
      </RevealOnScroll>,
    );
    expect(animate).toHaveBeenCalledTimes(1);
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(1);
    reduce(false);
    expect(animate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button")).toBeVisible();
  });
});
