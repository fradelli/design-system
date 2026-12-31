import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../../../components/combobox/index.js";
import { emulateCoarsePointer, expectOwnBoxes } from "../../touch.js";

type Result = { value: string; label: string; detail: string };

const results: Result[] = [
  { value: "textarea", label: "Textarea", detail: "Form recipe" },
  { value: "input-group", label: "Input group", detail: "Form recipe" },
  { value: "combobox", label: "Combobox", detail: "Selection recipe" },
  { value: "toggle-group", label: "Toggle group", detail: "Selection recipe" },
  { value: "button-group", label: "Button group", detail: "Form recipe" },
];

// The consumer filters the results and turns off the Base UI filter with `filter={null}`.
function ConsumerSearch() {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<Result | null>(null);
  const items = results.filter((result) =>
    result.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Combobox<Result>
        items={items}
        filter={null}
        inputValue={query}
        onInputValueChange={setQuery}
        value={selected}
        onValueChange={setSelected}
        itemToStringLabel={(item) => item.label}
      >
        <ComboboxInput aria-label="Search components" placeholder="Search components" />
        <ComboboxContent>
          <ComboboxEmpty>No component found</ComboboxEmpty>
          <ComboboxList>
            {(item: Result) => (
              <ComboboxItem key={item.value} value={item} className="pr-8">
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                <span className="shrink-0 text-muted-foreground">{item.detail}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p className="text-xs text-muted-foreground">Selected: {selected?.label ?? "none"}</p>
    </div>
  );
}

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ConsumerResults: Story = {
  render: () => <ConsumerSearch />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);
    const input = canvas.getByRole("combobox", { name: "Search components" });

    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(await page.findByRole("option", { name: /Input group/ })).toHaveAttribute(
      "data-highlighted",
    );
    await expect(page.getAllByText("Form recipe").length).toBeGreaterThan(0);
    await expectNoPageScroll();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.getByText("Selected: Input group")).toBeInTheDocument());

    await userEvent.clear(input);
    await userEvent.type(input, "zzz");
    await waitFor(() => expect(page.getByText("No component found")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("listbox")).toBeNull());
    await expect(input).toHaveFocus();
    await expectNoPageScroll();
  },
};

export const WithClear: Story = {
  render: () => (
    <Combobox items={results.map((result) => result.label)} defaultValue="Combobox">
      <ComboboxInput aria-label="Component" showClear className="w-full max-w-sm" />
      <ComboboxContent>
        <ComboboxEmpty>No component found</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};

/** With a finger, the area of a remove button covers neither another one nor the field. */
export const Chips: Story = {
  beforeEach: emulateCoarsePointer,
  render: () => (
    <Combobox
      multiple
      items={results.map((result) => result.label)}
      defaultValue={["Textarea", "Combobox", "Toggle group", "Button group"]}
    >
      <ComboboxChips className="w-48">
        {["Textarea", "Combobox", "Toggle group", "Button group"].map((label) => (
          <ComboboxChip key={label}>{label}</ComboboxChip>
        ))}
        <ComboboxChipsInput aria-label="Components" />
      </ComboboxChips>
    </Combobox>
  ),
  play: async ({ canvas, canvasElement }) => {
    await expectOwnBoxes([
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="combobox-chip-remove"]'),
      canvas.getByLabelText("Components"),
    ]);
  },
};
