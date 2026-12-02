import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { DistributionBar } from "../../../components/distribution-bar/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/DistributionBar",
  component: DistributionBar,
  parameters: { layout: "padded" },
  args: {
    emptyText: "No items yet",
    parts: [
      { label: "Direct", count: 12, color: "green" },
      { label: "Search", count: 5, color: "blue" },
      { label: "Referral", count: 3, color: "yellow" },
      { label: "Social", count: 0, color: "neutral" },
    ],
  },
} satisfies Meta<typeof DistributionBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { className: "max-w-md" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("img", { name: "Direct: 12, Search: 5, Referral: 3" }),
    ).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await expectNoPageScroll();
  },
};

export const WithoutLegend: Story = {
  args: { className: "max-w-md", legend: false },
};

export const LongLabels: Story = {
  args: {
    parts: [
      {
        label: "A very long part label that has to wrap on narrow screens",
        count: 7,
        color: "lilac",
      },
      { label: "Supercalifragilisticexpialidociouslylongunbrokenlabel", count: 2, color: "sky" },
      { label: "Short", count: 1, color: "rose" },
    ],
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("listitem")).toHaveLength(3);
    await expectNoPageScroll();
  },
};

export const EmptyTotal: Story = {
  args: {
    className: "max-w-md",
    parts: [
      { label: "Direct", count: 0, color: "green" },
      { label: "Referral", count: 0, color: "yellow" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("No items yet")).toBeVisible();
    await expect(canvas.queryByRole("img")).toBeNull();
    await expectNoPageScroll();
  },
};
