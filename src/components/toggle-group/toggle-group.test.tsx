// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as React from "react";
import { afterEach, expect, it } from "vitest";

import { ToggleGroup, ToggleGroupItem } from "./index.js";

afterEach(cleanup);

// The documented single-selection pattern: ignore the empty value that Base UI emits when
// the pressed item is pressed again, so exactly one item stays selected.
function ProjectFilter() {
  const [value, setValue] = React.useState(["all"]);
  return (
    <ToggleGroup
      aria-label="Project"
      value={value}
      onValueChange={(next) => {
        if (next.length > 0) setValue(next);
      }}
    >
      <ToggleGroupItem value="all">All</ToggleGroupItem>
      <ToggleGroupItem value="design-system">Design system</ToggleGroupItem>
      <ToggleGroupItem value="playbook">Playbook</ToggleGroupItem>
    </ToggleGroup>
  );
}

function pressed() {
  return screen
    .getAllByRole("button")
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
}

it("keeps exactly one item selected by pointer", async () => {
  const user = userEvent.setup();
  render(<ProjectFilter />);

  expect(pressed()).toEqual(["All"]);
  await user.click(screen.getByRole("button", { name: "All" }));
  expect(pressed()).toEqual(["All"]);
  await user.click(screen.getByRole("button", { name: "Playbook" }));
  expect(pressed()).toEqual(["Playbook"]);
  await user.click(screen.getByRole("button", { name: "Playbook" }));
  expect(pressed()).toEqual(["Playbook"]);
});

it("keeps exactly one item selected by keyboard", async () => {
  const user = userEvent.setup();
  render(<ProjectFilter />);

  await user.tab();
  expect(screen.getByRole("button", { name: "All" })).toHaveFocus();
  await user.keyboard(" ");
  expect(pressed()).toEqual(["All"]);
  await user.keyboard("{Enter}");
  expect(pressed()).toEqual(["All"]);
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("button", { name: "Design system" })).toHaveFocus();
  await user.keyboard(" ");
  expect(pressed()).toEqual(["Design system"]);
  await user.keyboard(" ");
  expect(pressed()).toEqual(["Design system"]);
});

it("passes the group variant and size to every item", () => {
  render(
    <ToggleGroup aria-label="View" variant="outline" size="sm" spacing={0}>
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
    </ToggleGroup>,
  );

  const group = screen.getByRole("group", { name: "View" });
  expect(group).toHaveAttribute("data-slot", "toggle-group");
  expect(group).toHaveAttribute("data-spacing", "0");
  for (const item of screen.getAllByRole("button")) {
    expect(item).toHaveAttribute("data-slot", "toggle-group-item");
    expect(item).toHaveAttribute("data-variant", "outline");
    expect(item).toHaveAttribute("data-size", "sm");
    expect(item).toHaveClass("border-input", "h-6");
  }
});
