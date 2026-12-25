import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TreeView } from "@/registry/ui/tree-view";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "private", label: "Private", disabled: true },
      { id: "app", label: "App.tsx" },
      { id: "index", label: "index.ts" },
    ],
  },
  { id: "build", label: "Build", disabled: true },
  { id: "docs", label: "README" },
];

function item(name: string) {
  return screen.getByRole("treeitem", { name });
}

describe("TreeView", () => {
  it("uses a single tab stop and navigates only visible enabled items", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <>
        <TreeView aria-label="Files" nodes={nodes} onSelect={onSelect} />
        <button>After</button>
      </>,
    );
    expect(screen.getByRole("tree", { name: "Files" })).toBeVisible();
    await user.tab();
    expect(item("src")).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(item("README")).toHaveFocus();
    await user.keyboard("{Home}{ArrowRight}");
    expect(item("src")).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{ArrowRight}");
    expect(item("App.tsx")).toHaveFocus();
    expect(item("App.tsx")).toHaveAttribute("aria-level", "2");
    expect(item("Private")).toHaveAttribute("aria-disabled", "true");
    await user.keyboard("{ArrowDown}");
    expect(item("index.ts")).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(item("src")).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(item("src")).toHaveAttribute("aria-expanded", "false");
    await user.keyboard("{End}");
    expect(item("README")).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(item("src")).toHaveFocus();
    expect(onSelect).not.toHaveBeenCalled();
    await user.keyboard("{Enter}{ArrowDown} ");
    expect(onSelect).toHaveBeenLastCalledWith(nodes[0].children?.[1]);
    expect(item("App.tsx")).toHaveAttribute("aria-selected", "true");
    expect(item("src")).toHaveAttribute("aria-selected", "false");
    await user.tab();
    expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
    await user.tab({ shift: true });
    expect(item("App.tsx")).toHaveFocus();
  });

  it("focuses a collapsing parent without changing a controlled selection", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <TreeView nodes={nodes} defaultExpanded={["src"]} selectedId="app" onSelect={onSelect} />,
    );
    await user.tab();
    expect(item("App.tsx")).toHaveFocus();
    await user.click(item("src"));
    expect(item("src")).toHaveFocus();
    expect(item("src")).toHaveAttribute("tabindex", "0");
    expect(item("src")).toHaveAttribute("aria-expanded", "false");
    expect(item("src")).toHaveAttribute("aria-selected", "false");
    expect(screen.queryByRole("treeitem", { name: "App.tsx" })).toBeNull();
    await user.click(item("Build"));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(nodes[0]);
  });
});
