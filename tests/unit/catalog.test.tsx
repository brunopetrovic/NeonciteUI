import { render, screen, within, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Questionnaire } from "@/registry/ui/questionnaire";
import { SidebarProvider, SidebarTrigger, Sidebar } from "@/registry/ui/sidebar";
import { Field, FieldLabel, FieldError } from "@/registry/ui/field";
import { NativeSelect } from "@/registry/ui/native-select";
import { CodeBlock } from "@/registry/ui/code-block";
import { Attachment } from "@/registry/ui/attachment";
import { DirectionProvider } from "@/registry/ui/direction";
import { Slider } from "@/registry/ui/slider";
import { MessageScroller } from "@/registry/ui/message-scroller";

describe("New registry items", () => {
  it("preserves choices on Back, enforces required answers and supports explicit skip", async () => {
    const submit = vi.fn();
    const user = userEvent.setup();
    render(
      <Questionnaire
        onComplete={submit}
        questions={[
          { type: "multiple", label: "Regions", id: "regions", options: ["EU", "US"] },
          { type: "text", label: "Why", id: "reason", optional: true },
        ]}
      />,
    );
    expect(screen.getByText("Next")).toBeDisabled();
    await user.click(screen.getByLabelText("EU"));
    await user.click(screen.getByLabelText("US"));
    await user.click(screen.getByText("Next"));
    await user.type(screen.getByRole("textbox"), "cancel");
    await user.click(screen.getByText("Back"));
    expect(screen.getByLabelText("US")).toBeChecked();
    await user.click(screen.getByLabelText("US"));
    await user.click(screen.getByText("Next"));
    await user.click(screen.getByText("Skip"));
    expect(submit).toHaveBeenCalledWith({ regions: ["EU"] });
  });
  it("links native fields and deduplicates error announcements", () => {
    render(
      <DirectionProvider dir="rtl">
        <Field>
          <FieldLabel htmlFor="locale">Locale</FieldLabel>
          <NativeSelect id="locale" aria-describedby="errors">
            <option>Arabic</option>
          </NativeSelect>
          <FieldError id="errors" errors={[{ message: "Invalid" }, { message: "Invalid" }]} />
        </Field>
      </DirectionProvider>,
    );
    const select = screen.getByRole("combobox", { name: "Locale" });
    expect(select).toHaveAccessibleDescription("Invalid");
    expect(select.closest("[dir]")).toHaveAttribute("dir", "rtl");
  });
  it("exposes the sidebar and updates expanded state", async () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      const user = userEvent.setup();
      render(
        <SidebarProvider>
          <SidebarTrigger />
          <Sidebar>Project</Sidebar>
        </SidebarProvider>,
      );
      const trigger = screen.getByRole("button", { name: "Toggle sidebar" });
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      await user.click(trigger);
      expect(screen.queryByText("Project")).toBeNull();
      expect(trigger).toHaveAttribute("aria-expanded", "false");
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it("copies raw code without line numbers", async () => {
    const user = userEvent.setup();
    render(<CodeBlock code={"code\nnext"} lineNumbers filename="demo.ts" />);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(await navigator.clipboard.readText()).toBe("code\nnext");
  });
  it("names attachment progress and removal", async () => {
    const remove = vi.fn();
    render(<Attachment name="app.ts" progress={72} onRemove={remove} />);
    expect(screen.getByRole("progressbar", { name: "Upload app.ts" })).toHaveAttribute(
      "value",
      "72",
    );
    fireEvent.click(screen.getByRole("button", { name: "Remove app.ts" }));
    expect(remove).toHaveBeenCalledTimes(1);
  });
  it("adjusts each thumb independently with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Slider aria-label="CPU" defaultValue={[24, 72]} />);
    const lower = screen.getByRole("slider", { name: "CPU 1 of 2" });
    const upper = screen.getByRole("slider", { name: "CPU 2 of 2" });
    lower.focus();
    await user.keyboard("{ArrowRight}");
    expect(lower).toHaveAttribute("aria-valuenow", "25");
    expect(upper).toHaveAttribute("aria-valuenow", "72");
  });
  it("offers recovery if older history cannot load", async () => {
    const user = userEvent.setup();
    render(
      <MessageScroller onLoadEarlier={vi.fn().mockRejectedValue(new Error("offline"))}>
        hello
      </MessageScroller>,
    );
    const log = within(screen.getByRole("log"));
    await user.click(log.getByText("Load earlier messages"));
    expect(await log.findByText("Retry earlier messages")).toBeEnabled();
  });
});
