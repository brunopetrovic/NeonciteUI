import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vitest";
import { MagneticButton } from "@/registry/ui/magnetic-button";
import { SlidingTabs } from "@/registry/ui/sliding-tabs";
import { SplitText } from "@/registry/ui/split-text";
import { RollingNumber } from "@/registry/ui/rolling-number";
import { KineticText } from "@/registry/ui/kinetic-text";

const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "animate");
afterEach(() => {
  vi.unstubAllGlobals();
  if (original) Object.defineProperty(HTMLElement.prototype, "animate", original);
  else Reflect.deleteProperty(HTMLElement.prototype, "animate");
});

function environment() {
  const media = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => media);
  let intersect: (value: boolean) => void;
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        intersect = (value) => callback([{ isIntersecting: value }]);
      }
      observe() {}
      disconnect = disconnect;
    },
  );
  const cancel = vi.fn(),
    play = vi.fn(),
    pause = vi.fn();
  const animate = vi.fn(() => ({
    cancel,
    play,
    pause,
    playState: "running",
    addEventListener: vi.fn(),
  }));
  Object.defineProperty(HTMLElement.prototype, "animate", { value: animate, configurable: true });
  return {
    cancel,
    play,
    pause,
    animate,
    disconnect,
    visible: (value: boolean) => intersect(value),
    reduce: (value: boolean) => {
      media.matches = value;
      media.dispatchEvent(new Event("change"));
    },
  };
}

describe("Micro motion", () => {
  it("keeps a native button target while its face follows and resets", async () => {
    const user = userEvent.setup();
    const { reduce } = environment();
    const clicked = vi.fn(),
      move = vi.fn();
    render(
      <MagneticButton strength={12} onPointerMove={move} onClick={clicked}>
        Launch
      </MagneticButton>,
    );
    const button = screen.getByRole("button", { name: "Launch" });
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 120, 56));
    fireEvent.pointerMove(button, { clientX: 120, clientY: 28 });
    expect(button.style.getPropertyValue("--magnetic-x")).toBe("12px");
    expect(move).toHaveBeenCalledOnce();
    fireEvent.pointerLeave(button);
    expect(button.style.getPropertyValue("--magnetic-x")).toBe("");
    reduce(true);
    fireEvent.pointerMove(button, { clientX: 120, clientY: 28 });
    expect(button.style.getPropertyValue("--magnetic-x")).toBe("");
    button.focus();
    await user.keyboard("{Enter}");
    expect(clicked).toHaveBeenCalledOnce();
  });
  it("skips disabled tabs using arrows and links panels by accessible name", async () => {
    const user = userEvent.setup();
    const items = [
      { value: "a", label: "One", content: "First" },
      { value: "b", label: "Two", content: "Unavailable", disabled: true },
      { value: "c", label: "Three", content: "Last" },
    ];
    render(<SlidingTabs label="Pages" items={items} />);
    screen.getByRole("tab", { name: "One" }).focus();
    await user.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus());
    expect(screen.getByRole("tabpanel", { name: "Three" })).toHaveTextContent("Last");
    await user.keyboard("{Home}");
    await waitFor(() => expect(screen.getByRole("tab", { name: "One" })).toHaveFocus());
  });
  it("leaves selection to a controlled parent", () => {
    const change = vi.fn();
    render(
      <SlidingTabs
        label="Workspace"
        value="a"
        onValueChange={change}
        items={[
          { value: "a", label: "Draft", content: "Draft work" },
          { value: "b", label: "Sent", content: "Sent work" },
        ]}
      />,
    );
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Sent" }), { button: 0 });
    expect(change).toHaveBeenCalledWith("b");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Draft work");
  });
  it("reveals intact graphemes and cancels animation on live reduced motion", () => {
    const { animate, cancel, visible, reduce } = environment();
    const { container } = render(<SplitText text="👩‍💻 é" />);
    expect(animate).not.toHaveBeenCalled();
    visible(true);
    expect(animate).toHaveBeenCalledTimes(2);
    expect(container.querySelector(".sr-only")?.textContent).toBe("👩‍💻 é");
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(container.querySelector("[aria-hidden]")?.textContent).toBe("👩‍💻 é");
  });
  it("pauses kinetic text offscreen and recreates it when motion is restored", () => {
    const { animate, cancel, visible, pause, play, reduce, disconnect } = environment();
    const { unmount } = render(<KineticText animated text="Go" />);
    visible(true);
    visible(false);
    expect(pause).toHaveBeenCalledTimes(2);
    visible(true);
    expect(play).toHaveBeenCalledTimes(2);
    reduce(true);
    expect(cancel).toHaveBeenCalledTimes(2);
    reduce(false);
    expect(animate).toHaveBeenCalledTimes(4);
    unmount();
    expect(disconnect).toHaveBeenCalledOnce();
    expect(cancel).toHaveBeenCalledTimes(4);
  });
  it("keeps motion opt-in and bounds long phrases", () => {
    const { animate } = environment();
    render(
      <>
        <KineticText text="Safe" />
        <SplitText text={"a".repeat(900)} />
      </>,
    );
    expect(animate).not.toHaveBeenCalled();
  });
  it("interpolates numerically from the last frame and exposes only the final value", () => {
    const { visible, reduce } = environment();
    let tick: FrameRequestCallback;
    const cancel = vi.fn();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      tick = callback;
      return 3;
    });
    vi.stubGlobal("cancelAnimationFrame", cancel);
    const { container, rerender } = render(<RollingNumber value={800} duration={1000} />);
    const visual = container.querySelector("[aria-hidden]");
    visible(true);
    act(() => {
      tick(0);
      tick(500);
    });
    expect(visual).toHaveTextContent("700");
    expect(container.querySelector(".sr-only")).toHaveTextContent("800");
    visible(false);
    expect(cancel).toHaveBeenCalledWith(3);
    rerender(<RollingNumber value={-1000} duration={1000} />);
    visible(true);
    act(() => tick(800));
    expect(visual).toHaveTextContent("700");
    reduce(true);
    expect(visual).toHaveTextContent("-1,000");
  });
});
