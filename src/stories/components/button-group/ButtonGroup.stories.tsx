import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronLeftIcon, ChevronRightIcon, MinusIcon, PlusIcon } from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "../../../components/button/index.js";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "../../../components/button-group/index.js";
import { Input } from "../../../components/input/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/Button group",
  component: ButtonGroup,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline" aria-label="Previous page">
          <ChevronLeftIcon aria-hidden="true" />
        </Button>
        <Button variant="outline" aria-label="Next page">
          <ChevronRightIcon aria-hidden="true" />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Actions">
        <Button variant="secondary">Save</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary">Save as</Button>
      </ButtonGroup>
    </div>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};

export const WithText: Story = {
  render: () => (
    <ButtonGroup aria-label="Address" className="w-full max-w-sm">
      <ButtonGroupText render={<label htmlFor="button-group-url" />}>https://</ButtonGroupText>
      <Input id="button-group-url" placeholder="example.com" />
      <Button variant="outline">Go</Button>
    </ButtonGroup>
  ),
  play: async ({ canvas }) => {
    await expectNoPageScroll();
    // --fd-color-border, not the text color that a border without a color takes.
    await expect(getComputedStyle(canvas.getByText("https://")).borderTopColor).toBe(
      "rgb(43, 43, 48)",
    );
  },
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup aria-label="Zoom" orientation="vertical">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};
