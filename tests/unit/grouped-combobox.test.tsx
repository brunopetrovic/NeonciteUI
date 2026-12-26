import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import { Combobox } from "@/registry/ui/combobox";
it("searches descriptions, toggles multiple values and restores focus on clear", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Combobox
      label="Regions"
      multiple
      clearable
      onValueChange={change}
      defaultValue={["lon"]}
      options={[
        { group: "Europe", label: "London", value: "lon" },
        { group: "Asia", label: "Tokyo", value: "tyo", description: "Backup" },
        { group: "Asia", label: "Singapore", value: "sin", disabled: true },
      ]}
    />,
  );
  const trigger = screen.getByRole("combobox", { name: /Regions/ });
  trigger.focus();
  await user.keyboard("{ArrowDown}");
  const filter = await screen.findByPlaceholderText("Search…");
  await user.type(filter, "backup");
  await user.keyboard("{Enter}");
  expect(change).toHaveBeenLastCalledWith(["lon", "tyo"]);
  expect(screen.getByText("2 selected")).toBeInTheDocument();
  await user.keyboard("{Escape}");
  await user.click(screen.getByRole("button", { name: "Clear Regions" }));
  expect(change).toHaveBeenLastCalledWith([]);
  expect(trigger).toHaveFocus();
});
