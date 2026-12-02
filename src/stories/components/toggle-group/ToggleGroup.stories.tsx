import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react";
import * as React from "react";
import { expect, userEvent, within } from "storybook/test";

import { ToggleGroup, ToggleGroupItem } from "../../../components/toggle-group/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

// Single-selection pattern: Base UI emits an empty array when the pressed item is pressed
// again. Ignoring it keeps exactly one item selected, like a segmented control.
function SegmentedControl() {
  const [value, setValue] = React.useState(["all"]);
  return (
    <ToggleGroup
      aria-label="Project"
      variant="outline"
      spacing={0}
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

const meta = {
  title: "Components/Toggle group",
  component: ToggleGroup,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ToggleGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SingleSelection: Story = {
  render: () => <SegmentedControl />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pressed = () =>
      canvas
        .getAllByRole("button")
        .filter((button) => button.getAttribute("aria-pressed") === "true")
        .map((button) => button.textContent);

    await userEvent.click(canvas.getByRole("button", { name: "All" }));
    await expect(pressed()).toEqual(["All"]);
    await userEvent.click(canvas.getByRole("button", { name: "Playbook" }));
    await expect(pressed()).toEqual(["Playbook"]);
    await userEvent.keyboard(" ");
    await expect(pressed()).toEqual(["Playbook"]);
    await userEvent.keyboard("{ArrowLeft} ");
    await expect(pressed()).toEqual(["Design system"]);
    await expectNoPageScroll();
  },
};

export const Multiple: Story = {
  render: () => (
    <ToggleGroup aria-label="Text alignment" multiple defaultValue={["left"]}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon aria-hidden="true" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon aria-hidden="true" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};

export const Vertical: Story = {
  render: () => (
    <ToggleGroup aria-label="Density" orientation="vertical" defaultValue={["comfortable"]}>
      <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
      <ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};
