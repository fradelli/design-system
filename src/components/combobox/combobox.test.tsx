// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as React from "react";
import { afterEach, expect, it, vi } from "vitest";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "./index.js";

afterEach(cleanup);

type Result = { value: string; label: string; detail: string };

const results: Result[] = [
  { value: "ds-e02-t09", label: "Form recipes", detail: "Design system" },
  { value: "ds-e02-t10", label: "Navigation recipes", detail: "Design system" },
  { value: "pb-e01-t01", label: "Roadmap viewer", detail: "Playbook" },
];

// The consumer owns filtering: it filters `results` itself and turns off the Base UI filter.
function Search({ onSelect = () => {} }: { onSelect?: (value: Result | null) => void }) {
  const [query, setQuery] = React.useState("");
  const items = results.filter((result) =>
    result.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Combobox<Result>
      items={items}
      filter={null}
      inputValue={query}
      onInputValueChange={setQuery}
      onValueChange={onSelect}
      itemToStringLabel={(item) => item.label}
    >
      <ComboboxInput aria-label="Search tasks" placeholder="Search" />
      <ComboboxContent>
        <ComboboxEmpty>No task found</ComboboxEmpty>
        <ComboboxList>
          {(item: Result) => (
            <ComboboxItem key={item.value} value={item}>
              <span>{item.label}</span>
              <span data-testid="secondary" className="text-muted-foreground">
                {item.detail}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function highlighted() {
  return document.querySelector('[data-slot="combobox-item"][data-highlighted]');
}

// Base UI `loopFocus` (default) wraps through the input: one step leaves no result
// highlighted, the next continues at the other end of the list.
it("wraps the arrow keys at both ends of the consumer results", async () => {
  const user = userEvent.setup();
  render(<Search />);
  const input = screen.getByRole("combobox", { name: "Search tasks" });

  await user.click(input);
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(highlighted()).toHaveTextContent("Form recipes"));
  await user.keyboard("{ArrowUp}");
  await waitFor(() => expect(highlighted()).toBeNull());
  expect(input).toHaveFocus();
  await user.keyboard("{ArrowUp}");
  await waitFor(() => expect(highlighted()).toHaveTextContent("Roadmap viewer"));
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(highlighted()).toBeNull());
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(highlighted()).toHaveTextContent("Form recipes"));
});

it("selects the highlighted result with Enter", async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(<Search onSelect={onSelect} />);
  const input = screen.getByRole("combobox", { name: "Search tasks" });

  await user.click(input);
  await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");

  expect(onSelect).toHaveBeenLastCalledWith(results[1], expect.anything());
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  expect(input).toHaveValue("Navigation recipes");
});

it("selects a result by pointer", async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(<Search onSelect={onSelect} />);

  await user.click(screen.getByRole("combobox", { name: "Search tasks" }));
  await user.click(await screen.findByRole("option", { name: /Roadmap viewer/ }));

  expect(onSelect).toHaveBeenLastCalledWith(results[2], expect.anything());
});

it("closes with Escape and keeps the focus on the input", async () => {
  const user = userEvent.setup();
  render(<Search />);
  const input = screen.getByRole("combobox", { name: "Search tasks" });

  await user.click(input);
  await user.keyboard("{ArrowDown}");
  expect(await screen.findByRole("listbox")).toBeInTheDocument();
  await user.keyboard("{Escape}");

  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  expect(input).toHaveFocus();
  expect(input).toHaveAttribute("aria-expanded", "false");
});

it("shows ComboboxEmpty when the consumer returns no result", async () => {
  const user = userEvent.setup();
  render(<Search />);

  await user.type(screen.getByRole("combobox", { name: "Search tasks" }), "zzz");

  expect(await screen.findByText("No task found")).toHaveAttribute("data-slot", "combobox-empty");
  expect(screen.queryAllByRole("option")).toHaveLength(0);
});

it("renders the consumer results with a secondary text each", async () => {
  const user = userEvent.setup();
  render(<Search />);

  await user.type(screen.getByRole("combobox", { name: "Search tasks" }), "recipes");

  const options = await screen.findAllByRole("option");
  expect(options).toHaveLength(2);
  expect(options[0]).toHaveTextContent("Form recipes");
  expect(screen.getAllByTestId("secondary").map((node) => node.textContent)).toEqual([
    "Design system",
    "Design system",
  ]);
});

it("maps the recipe colors to the package tokens", async () => {
  const user = userEvent.setup();
  render(<Search />);

  await user.click(screen.getByRole("combobox", { name: "Search tasks" }));
  await user.keyboard("{ArrowDown}");

  const popup = document.querySelector('[data-slot="combobox-content"]');
  expect(popup).toHaveClass("bg-surface-elevated", "text-foreground");
  await waitFor(() => expect(highlighted()).toHaveClass("data-highlighted:bg-surface-interactive"));
  expect(document.querySelector('[data-slot="input-group"]')).toHaveClass(
    "has-[[data-slot=input-group-control]:focus-visible]:border-focus-ring",
  );
});
