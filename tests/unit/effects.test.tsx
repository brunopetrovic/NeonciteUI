import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { ActionDock } from "@/registry/ui/action-dock";
import { ActivityHeatmap } from "@/registry/ui/activity-heatmap";
import { BorderBeam } from "@/registry/ui/border-beam";
import { CompareSlider } from "@/registry/ui/compare-slider";
import { GlowField } from "@/registry/ui/glow-field";
import { NumberRoll } from "@/registry/ui/number-roll";
import { OrbitMap } from "@/registry/ui/orbit-map";
import { RadialBreakdown } from "@/registry/ui/radial-breakdown";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { SpotlightCard } from "@/registry/ui/spotlight-card";

describe("Effects and interactive data controls", () => {
  it("uses native radio semantics, disabled options and form submission", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <form aria-label="Report">
        <SegmentedControl
          label="Range"
          name="range"
          defaultValue="day"
          onValueChange={change}
          options={[
            { label: "Today", value: "day" },
            { label: "Week", value: "week", disabled: true },
            { label: "Month", value: "month" },
          ]}
        />
      </form>,
    );
    await user.tab();
    expect(screen.getByRole("radio", { name: "Today" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Month" })).toBeChecked();
    expect(change).toHaveBeenCalledWith("month");
    expect(new FormData(screen.getByRole("form") as HTMLFormElement).get("range")).toBe("month");
  });
  it("honors controlled comparison positions and announces the split", () => {
    const changed = vi.fn();
    const { rerender } = render(
      <CompareSlider
        label="Light levels"
        before="A"
        after="B"
        value={51}
        onValueChange={changed}
      />,
    );
    const input = screen.getByRole("slider", { name: "Light levels" });
    fireEvent.change(input, { target: { value: "62" } });
    expect(changed).toHaveBeenCalledWith(62);
    expect(input).toHaveAttribute("aria-valuetext", "51% before, 49% after");
    rerender(<CompareSlider label="Light levels" before="A" after="B" value={200} />);
    expect(input).toHaveValue("100");
  });
  it("navigates heatmap columns and selects the focused day", async () => {
    const chosen = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(
      <ActivityHeatmap
        label="Builds"
        rows={2}
        data={Array.from({ length: 6 }, (_, i) => ({ label: "D" + i, value: i }))}
        onSelect={chosen}
      />,
    );
    await user.tab();
    await user.keyboard("{ArrowLeft}{ArrowUp}");
    expect(screen.getByRole("button", { name: "D2, 2" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(chosen).toHaveBeenCalledWith(2);
    expect(screen.getByText("D2 · 2")).toBeInTheDocument();
    rerender(<ActivityHeatmap label="Builds" data={[]} />);
    expect(screen.getByText("No activity")).toBeInTheDocument();
  });
  it("renders a zero-total ring and allows legend toggling", async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(
      <RadialBreakdown
        label="Storage"
        data={[
          { label: "Media", value: 0 },
          { label: "Text", value: -1 },
        ]}
      />,
    );
    expect(container.innerHTML).not.toContain("NaN");
    rerender(
      <RadialBreakdown
        label="Storage"
        data={[
          { label: "Media", value: 3 },
          { label: "Text", value: 1 },
        ]}
      />,
    );
    const button = screen.getByRole("button", { name: "Media, 3, 75%" });
    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("3")).toBeInTheDocument();
    await user.click(button);
    expect(screen.getByText("4")).toBeInTheDocument();
  });
  it("exposes one formatted number to assistive technology", () => {
    const { rerender } = render(<NumberRoll value={1290} />);
    expect(screen.getByText("1,290")).not.toHaveAttribute("aria-hidden");
    rerender(<NumberRoll value={-12.5} locale="de-DE" />);
    expect(screen.getByText("-12,5")).toBeInTheDocument();
  });
  it("generates unique SVG resources, bounds density, and describes the orbit", () => {
    const { container } = render(
      <>
        <GlowField density={200} />
        <GlowField density={1} />
        <OrbitMap label="IQ" nodes={["A", "B"]} />
        <BorderBeam />
      </>,
    );
    const ids = [...container.querySelectorAll("defs [id]")].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(container.querySelectorAll("path")).toHaveLength(68);
    expect(screen.getByRole("img", { name: "IQ, A, B" })).toBeInTheDocument();
  });
  it("keeps actions named, operable and disabled inside a spotlight", async () => {
    const user = userEvent.setup();
    const run = vi.fn();
    render(
      <SpotlightCard>
        <ActionDock
          label="Tools"
          actions={[
            { label: "Run", icon: "▶", onClick: run },
            { label: "Stop", icon: "□", disabled: true, onClick: run },
          ]}
        />
      </SpotlightCard>,
    );
    await user.click(screen.getByRole("button", { name: "Run" }));
    await user.click(screen.getByRole("button", { name: "Stop" }));
    expect(run).toHaveBeenCalledTimes(1);
  });
});
