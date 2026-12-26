import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CopyButton } from "@/registry/ui/copy-button";
import { TextReveal } from "@/registry/ui/text-reveal";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("announces a failed clipboard write and retries without losing focus", async () => {
  const writeText = vi
    .fn()
    .mockRejectedValueOnce(new Error("Blocked"))
    .mockResolvedValueOnce(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const copied = vi.fn();
  render(<CopyButton iconOnly value="npm run build" onCopied={copied} />);
  const button = screen.getByRole("button", { name: "Copy" });
  button.focus();
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-busy", "true");
  await screen.findByRole("button", { name: /Retry copy/ });
  expect(copied).not.toHaveBeenCalled();
  fireEvent.click(button);
  await screen.findByRole("button", { name: "Copied" });
  expect(button).toHaveFocus();
  expect(copied).toHaveBeenCalledOnce();
  expect(writeText).toHaveBeenLastCalledWith("npm run build");
});

it("discards a late clipboard result if the selected source changes", async () => {
  let complete!: () => void;
  const writeText = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        complete = resolve;
      }),
  );
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const copied = vi.fn();
  const view = render(<CopyButton value="before" onCopied={copied} />);
  const button = screen.getByRole("button");
  fireEvent.click(button);
  fireEvent.click(button);
  expect(writeText).toHaveBeenCalledOnce();
  view.rerender(<CopyButton value="after" onCopied={copied} />);
  await act(async () => complete());
  expect(copied).not.toHaveBeenCalled();
  expect(button).toHaveAccessibleName("Copy");
});

it("keeps headline motion bounded and long text intact", () => {
  const { container, rerender } = render(<TextReveal text="One two three" stagger={900} />);
  const words = container.querySelectorAll<HTMLElement>("[aria-hidden] span");
  expect(Array.from(words, (word) => word.style.animationDelay)).toEqual(["0ms", "450ms", "900ms"]);
  const text = "word ".repeat(120);
  rerender(<TextReveal text={text} />);
  expect(container.textContent).toBe(text);
  expect(container.querySelector("[aria-hidden]")).toBeNull();
});
