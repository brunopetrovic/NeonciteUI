import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Scene } from "@/components/motion/Scene";
import { getMotionRecipe } from "@/lib/motion-recipes";

afterEach(() => {
  vi.unstubAllGlobals();
});

function demo(id: string) {
  const replay = vi.fn();
  const view = render(
    <Scene recipe={getMotionRecipe(id)} name={"nc-" + id} parts={[""]} replay={replay} />,
  );
  return { ...view, replay, button: screen.getByRole("button") };
}

it("releases the held surface on blur without replaying on the following keyup", () => {
  const { button, replay } = demo("pressed-surface");
  fireEvent.keyDown(button, { key: " " });
  expect(button).toHaveAttribute("data-held", "true");
  fireEvent.blur(button);
  expect(button).not.toHaveAttribute("data-held");
  fireEvent.keyUp(button, { key: " " });
  expect(replay).toHaveBeenCalledOnce();
});

it("allows retry after a failed registry response and never starts duplicate checks", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(new Response("", { status: 503 }))
    .mockResolvedValueOnce(Response.json({ name: "button", files: [{ path: "button.tsx" }] }));
  vi.stubGlobal("fetch", request);
  const { button } = demo("state-morph");
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-disabled", "true");
  fireEvent.click(button);
  expect(request).toHaveBeenCalledOnce();
  await screen.findByRole("button", { name: "Retry build" });
  expect(screen.getByRole("status")).toHaveTextContent(/failed/i);
  fireEvent.click(button);
  await screen.findByRole("button", { name: "Deployed successfully" });
  expect(request).toHaveBeenCalledTimes(2);
});

it("aborts pending checks on recipe change without replaying a stale result", async () => {
  let signal!: AbortSignal;
  vi.stubGlobal(
    "fetch",
    (_url: string, init: RequestInit) =>
      new Promise((_resolve, reject) => {
        signal = init.signal!;
        signal.addEventListener("abort", () => reject(signal.reason));
      }),
  );
  const { button, replay, unmount } = demo("state-morph");
  fireEvent.click(button);
  await act(async () => unmount());
  expect(signal.aborted).toBe(true);
  expect(replay).toHaveBeenCalledOnce();
});
