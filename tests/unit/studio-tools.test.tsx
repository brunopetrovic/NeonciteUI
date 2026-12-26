import { Progress } from "@/registry/ui/progress";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi } from "vitest";
import { TagsInput } from "@/registry/ui/tags-input";
import { Rating } from "@/registry/ui/rating";
import { RangeSlider } from "@/registry/ui/range-slider";
import { TransferList } from "@/registry/ui/transfer-list";
import { CurrencyInput } from "@/registry/ui/currency-input";
import { CharacterCounter } from "@/registry/ui/character-counter";
import { PinPad } from "@/registry/ui/pin-pad";
import { DurationInput } from "@/registry/ui/duration-input";
import { ShortcutRecorder } from "@/registry/ui/shortcut-recorder";
import { Highlight } from "@/registry/ui/highlight";
import { ExpandableText } from "@/registry/ui/expandable-text";
import { Countdown } from "@/registry/ui/countdown";
import { RelativeTime } from "@/registry/ui/relative-time";
import { ScrollProgress } from "@/registry/ui/scroll-progress";
import { JsonTree } from "@/registry/ui/json-tree";
import { DiffViewer } from "@/registry/ui/diff-viewer";
import { FunnelChart } from "@/registry/ui/funnel-chart";
import { DistributionPlot } from "@/registry/ui/distribution-plot";
import { ContributionRing } from "@/registry/ui/contribution-ring";
import { WaterfallChart } from "@/registry/ui/waterfall-chart";
import { Constellation } from "@/registry/ui/constellation";
import { ScrambleText } from "@/registry/ui/scramble-text";
import { Typewriter } from "@/registry/ui/typewriter";

describe("Specialized fields", () => {
  it("deduplicates pasted tags, retains overflow and submits repeated values", async () => {
    const user = userEvent.setup();
    const commit = vi.fn();
    render(
      <form aria-label="Post">
        <TagsInput
          label="Topics"
          name="topic"
          limit={3}
          value={["A", "B"]}
          onValueChange={commit}
        />
      </form>,
    );
    const input = screen.getByRole("textbox");
    await user.click(input);
    await user.paste("B,C, C, D");
    expect(commit).toHaveBeenLastCalledWith(["A", "B", "C"]);
    expect(input).toHaveValue("D");
    expect(new FormData(screen.getByRole("form") as HTMLFormElement).getAll("topic")).toEqual([
      "A",
      "B",
    ]);
    await user.click(screen.getByRole("button", { name: "Remove A" }));
    expect(commit).toHaveBeenLastCalledWith(["B"]);
    expect(input).toHaveFocus();
  });
  it("supports keyboard selection on a named native rating group", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<Rating label="Score" max={4} value={2} onValueChange={change} />);
    await user.tab();
    expect(screen.getByRole("radio", { name: "2 of 4" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(change).toHaveBeenCalledWith(3);
  });
  it("names the slider bounds and honors the minimum gap", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <RangeSlider
        label="Budget"
        value={[1, 4]}
        onValueChange={change}
        minStepsBetweenThumbs={2}
        format={(n) => "$" + n}
      />,
    );
    expect(screen.getByRole("slider", { name: "Budget maximum" })).toHaveAttribute(
      "aria-valuetext",
      "$4",
    );
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(change).toHaveBeenCalledWith([2, 4]);
  });
  it("moves only marked items from the chosen side", async () => {
    const user = userEvent.setup();
    const commit = vi.fn();
    render(
      <TransferList
        label="Regions"
        value={["Oslo"]}
        options={["Oslo", "Lima", "Perth"]}
        onValueChange={commit}
      />,
    );
    await user.click(screen.getByRole("checkbox", { name: "Oslo" }));
    await user.click(screen.getByRole("checkbox", { name: "Lima" }));
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(commit).toHaveBeenCalledWith(["Oslo", "Lima"]);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(commit).toHaveBeenCalledWith([]);
  });
  it("retains decimal precision and respects currency fraction digits", () => {
    const change = vi.fn();
    const { rerender } = render(
      <CurrencyInput label="Price" value="1200.50" onValueChange={change} />,
    );
    expect(screen.getByText("$1,200.50")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "42,30" } });
    expect(change).toHaveBeenCalledWith("42.30");
    rerender(<CurrencyInput label="Price" value="2" currency="JPY" onValueChange={change} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "42.3" } });
    expect(change).toHaveBeenCalledTimes(1);
  });
  it("counts grapheme clusters without truncating over-limit text", () => {
    render(<CharacterCounter label="Bio" limit={1} value="👩‍🚀!" onValueChange={vi.fn()} />);
    const field = screen.getByRole("textbox");
    expect(field).toBeInvalid();
    expect(field).toHaveAccessibleDescription("Over limit · 2 / 1");
    expect(field).toHaveValue("👩‍🚀!");
  });
  it("sanitizes pasted digits, preserves leading zeros and caps length", () => {
    const change = vi.fn();
    render(<PinPad label="PIN" value="02" onValueChange={change} />);
    fireEvent.change(screen.getByLabelText("PIN", { selector: "input" }), {
      target: { value: "01ab238" },
    });
    expect(change).toHaveBeenCalledWith("0123");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(change).toHaveBeenLastCalledWith("0");
  });
  it("converts duration units and clamps each field", () => {
    const change = vi.fn();
    render(<DurationInput label="Interval" value={3605} onValueChange={change} />);
    fireEvent.change(screen.getByRole("spinbutton", { name: "Minutes" }), {
      target: { value: "61" },
    });
    expect(change).toHaveBeenCalledWith(3605 + 59 * 60);
  });
});

describe("Text, navigation and timing utilities", () => {
  it("records only while armed and lets Tab exit", async () => {
    const change = vi.fn();
    const user = userEvent.setup();
    render(
      <>
        <ShortcutRecorder label="Find" value="" onValueChange={change} />
        <button>Next</button>
      </>,
    );
    const record = screen.getByRole("button", { name: /Find/ });
    await user.click(record);
    await user.keyboard("{Control>}k{/Control}");
    expect(change).toHaveBeenCalledWith("Ctrl + K");
    await user.click(record);
    await user.tab();
    expect(record).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Next")).toHaveFocus();
  });
  it("escapes literal queries, preserving the original casing", () => {
    const { container, rerender } = render(<Highlight text="C++ c++ <div>" query="c++" />);
    expect([...container.querySelectorAll("mark")].map((el) => el.textContent)).toEqual([
      "C++",
      "c++",
    ]);
    rerender(<Highlight text="[$] .*" query="[$]" />);
    expect(container.querySelector("mark")).toHaveTextContent("[$]");
  });
  it("expands at a word boundary and skips controls for short text", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ExpandableText text="One two three" words={2} />);
    expect(screen.getByText("One two…")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Read more" }));
    expect(screen.getByText("One two three")).toBeVisible();
    rerender(<ExpandableText text="Short" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("tracks the deadline to the millisecond and fires only once", () => {
    vi.useFakeTimers();
    try {
      const done = vi.fn();
      const target = Date.now() + 1510;
      const { rerender } = render(<Countdown label="Launch" target={target} onComplete={done} />);
      act(() => vi.advanceTimersByTime(1509));
      expect(done).not.toHaveBeenCalled();
      act(() => vi.advanceTimersByTime(1));
      expect(screen.getByRole("status")).toHaveTextContent("Launch complete");
      rerender(<Countdown label="Launch" target={target} onComplete={() => done()} />);
      act(() => vi.advanceTimersByTime(1000));
      expect(done).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });
  it("emits the exact timestamp alongside relative labels", () => {
    render(<RelativeTime now={120000} date={0} />);
    expect(screen.getByText("2 minutes ago")).toHaveAttribute(
      "datetime",
      "1970-01-01T00:00:00.000Z",
    );
  });
  it("uses the viewport scrollable range and clamps overscroll", () => {
    render(<ScrollProgress label="Article">Hello</ScrollProgress>);
    const region = screen.getByRole("region");
    Object.defineProperties(region, { clientHeight: { value: 200 }, scrollHeight: { value: 400 } });
    fireEvent.scroll(region, { target: { scrollTop: 50 } });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    fireEvent.scroll(region, { target: { scrollTop: 280 } });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("Visualizations and motion", () => {
  it("renders nested JSON on demand and treats markup as plain text", async () => {
    const user = userEvent.setup();
    const { container } = render(<JsonTree label="API" data={{ links: ["<b>test</b>"] }} />);
    expect(screen.queryByText(/test/)).toBeNull();
    await user.click(screen.getByText("links"));
    expect(await screen.findByText(/test/)).toHaveTextContent("<b>test</b>");
    expect(container.querySelector("b")).toBeNull();
  });
  it("maintains separate line numbers across additions and deletions", () => {
    render(
      <DiffViewer
        label="File"
        newStart={9}
        oldStart={5}
        lines={[
          { type: "add", text: "A" },
          { type: "remove", text: "B" },
          { type: "context", text: "C" },
        ]}
      />,
    );
    expect(screen.getByRole("region")).toHaveTextContent(/9.*A.*5.*B.*6.*10.*C/);
  });
  it("handles zero baselines, constant samples, overachievement and negative balances", () => {
    const { container } = render(
      <>
        <FunnelChart label="Views" data={[{ label: "First", value: 0 }]} />
        <DistributionPlot label="Values" samples={[7, 7, NaN]} />
        <ContributionRing label="Items" max={10} value={13} />
        <WaterfallChart
          label="Balance"
          data={[
            { label: "Loss", value: -3 },
            { label: "Gain", value: 1 },
          ]}
        />
      </>,
    );
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    expect(screen.getByText("Median 7")).toBeVisible();
    expect(screen.getByText("Net -2")).toBeVisible();
    expect(container.querySelector("circle[pathLength]")).toHaveAttribute("stroke-dashoffset", "0");
  });
  it("generates stable star coordinates and bounds path complexity", () => {
    const markup = renderToStaticMarkup(<Constellation seed={7} count={80} />);
    expect(renderToStaticMarkup(<Constellation seed={7} count={800} />)).toBe(markup);
    expect(renderToStaticMarkup(<Constellation seed={4} count={80} />)).not.toBe(markup);
  });
  it("skips animated text effects when reduced motion is requested", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    try {
      render(
        <>
          <ScrambleText text="Status" />
          <Typewriter text="Hello" />
        </>,
      );
      expect(screen.getAllByText("Status")).toHaveLength(2);
      expect(screen.getAllByText("Hello")).toHaveLength(2);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe("Progress", () => {
  it("keeps the visible fraction and accessible range synchronized", () => {
    const { rerender } = render(<Progress aria-label="Upload" max={400} value={90} />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar).toHaveAttribute("aria-valuemax", "400");
    expect(bar).toHaveAttribute("aria-valuenow", "90");
    expect(bar.firstElementChild).toHaveStyle({ width: "22.5%" });
    rerender(<Progress max={400} value={500} />);
    expect(bar).toHaveAttribute("aria-valuenow", "400");
    expect(bar).toHaveAttribute("data-state", "complete");
    rerender(<Progress value={null} />);
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(bar).toHaveAttribute("data-state", "indeterminate");
  });
});
