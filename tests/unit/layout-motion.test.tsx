import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable, SortableHeader } from "@/registry/ui/data-table";
import { Timeline } from "@/registry/ui/timeline";
import { SprintStudio } from "@/components/blocks/SprintStudio";

const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "animate");

function motionSupport() {
  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal("matchMedia", () => preference);
  const cancel = vi.fn();
  const animate = vi.fn(() => ({ cancel }));
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: animate });
  function reduce(value = true) {
    preference.matches = value;
    preference.dispatchEvent(new Event("change"));
  }
  return { animate, cancel, reduce };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  if (original) Object.defineProperty(HTMLElement.prototype, "animate", original);
  else Reflect.deleteProperty(HTMLElement.prototype, "animate");
});

const columns: ColumnDef<{ name: string }>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column}>Name</SortableHeader>,
  },
];
const data = [{ name: "Beta" }, { name: "Alpha" }];

describe("layout motion", () => {
  it("commits row order immediately, interrupts a sort and honors a live reduction request", () => {
    const { animate, cancel, reduce } = motionSupport();
    vi.spyOn(HTMLTableRowElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLTableRowElement,
    ) {
      return new DOMRect(0, this.sectionRowIndex * 50, 200, 50);
    });
    render(<DataTable columns={columns} data={data} />);
    const sort = screen.getByRole("button", { name: "Name" });
    fireEvent.click(sort);
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Alpha");
    expect(animate).toHaveBeenCalledWith(
      [expect.objectContaining({ transform: "translate(0px,50px)" }), expect.anything()],
      expect.objectContaining({ duration: 210 }),
    );
    fireEvent.click(sort);
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Beta");
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(animate).toHaveBeenCalledTimes(4);
    reduce();
    expect(cancel).toHaveBeenCalledTimes(4);
    fireEvent.click(sort);
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Alpha");
    expect(animate).toHaveBeenCalledTimes(4);
  });

  it("skips layout reads on bulk sorts and with animateRows disabled", () => {
    const { animate } = motionSupport();
    const bounds = vi.spyOn(HTMLTableRowElement.prototype, "getBoundingClientRect");
    const { rerender } = render(<DataTable columns={columns} data={data} animateRows={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    rerender(
      <DataTable
        key="bulk"
        columns={columns}
        data={Array.from({ length: 25 }, (_, i) => ({ name: String(i) }))}
        pageSize={25}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(bounds).not.toHaveBeenCalled();
    expect(animate).not.toHaveBeenCalled();
  });

  it("follows a card into its new lane and keeps keyboard focus even when motion is reduced", () => {
    const { animate, reduce } = motionSupport();
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      const lane = this.parentElement;
      const lanes = lane?.parentElement?.children;
      const index = lane && lanes ? Array.from(lanes).indexOf(lane) : 0;
      return new DOMRect(index * 240, 0, 200, 100);
    });
    render(<SprintStudio />);
    const control = () => screen.getByLabelText("Move NX-24");
    control().focus();
    fireEvent.change(control(), { target: { value: "1" } });
    expect(control()).toHaveFocus();
    expect(animate).toHaveBeenCalledWith(
      [expect.objectContaining({ transform: "translate(-240px,0px)" }), expect.anything()],
      expect.objectContaining({ duration: 260 }),
    );
    reduce();
    fireEvent.change(control(), { target: { value: "2" } });
    expect(control()).toHaveFocus();
    expect(control()).toHaveValue("2");
    expect(animate).toHaveBeenCalledTimes(1);
  });

  it("traces the nearest scroll region while leaving every milestone readable", async () => {
    const { reduce } = motionSupport();
    const { container } = render(
      <div role="region" style={{ overflowY: "auto" }}>
        <Timeline progressive items={[{ title: "Started" }, { title: "Finished" }]} />
      </div>,
    );
    const host = screen.getByRole("region");
    Object.defineProperties(host, { clientHeight: { value: 200 }, scrollHeight: { value: 600 } });
    const root = screen.getByRole("list");
    vi.spyOn(root, "getBoundingClientRect").mockImplementation(
      () => new DOMRect(0, -host.scrollTop, 320, 600),
    );
    const fill = container.querySelector<HTMLElement>("[data-timeline-progress]")!;
    fireEvent.resize(window);
    fireEvent.scroll(host, { target: { scrollTop: 200 } });
    await waitFor(() => expect(fill.style.transform).toBe("scaleY(0.5)"));
    fireEvent.scroll(host, { target: { scrollTop: 399.55 } });
    await waitFor(() => expect(fill.style.transform).toBe("scaleY(1)"));
    reduce();
    expect(fill.style.transform).toBe("scaleY(0)");
    expect(screen.getByText("Finished")).toBeVisible();
    host.scrollTop = 500;
    reduce(false);
    expect(fill.style.transform).toBe("scaleY(1)");
  });
});
