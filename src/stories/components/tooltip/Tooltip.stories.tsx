import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Button } from "../../../components/button/index.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../components/tooltip/index.js";

const meta = {
  title: "Components/Tooltip",
  component: TooltipContent,
  parameters: { layout: "padded" },
  args: { children: "Opens the task and its dependencies", side: "bottom" },
  render: (args) => (
    <TooltipProvider>
      <div className="flex min-h-40 flex-col items-center gap-2 pt-4">
        <Tooltip defaultOpen>
          <TooltipTrigger render={<Button variant="outline" />}>Open task</TooltipTrigger>
          <TooltipContent {...args} />
        </Tooltip>
        <p className="max-w-80 text-sm text-status-info">
          Page content behind the tooltip shows through the glass surface and stays hidden behind
          the solid one.
        </p>
      </div>
    </TooltipProvider>
  ),
} satisfies Meta<typeof TooltipContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const parts = async () => {
  const popup = await waitFor(() => {
    const element = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]');
    if (!element) throw new Error("The tooltip is closed.");
    return element;
  });
  const arrow = popup.querySelector<HTMLElement>('[data-slot="tooltip-arrow"]')!;
  return { popup, arrow };
};
const background = (element: HTMLElement) => getComputedStyle(element).backgroundColor;
const elevated = "rgb(28, 28, 31)";

export const Solid: Story = {
  play: async () => {
    const { popup, arrow } = await parts();
    await expect(background(popup)).toBe(elevated);
    await expect(background(arrow)).toBe(elevated);
    await expect(getComputedStyle(popup).backdropFilter).toBe("none");
  },
};

export const Glass: Story = {
  args: { surface: "glass" },
  play: async () => {
    const { popup, arrow } = await parts();
    await expect(background(popup)).toMatch(/ \/ 0\.5\)$/u);
    await expect(background(arrow)).toBe(background(popup));
    await expect(getComputedStyle(popup).backdropFilter).toBe("blur(4px)");
  },
};

export const ReducedTransparency: Story = {
  args: { surface: "glass" },
  beforeEach: () => {
    document.documentElement.dataset.fdTransparency = "reduce";
    return () => delete document.documentElement.dataset.fdTransparency;
  },
  play: async () => {
    const { popup, arrow } = await parts();
    await expect(background(popup)).toBe(elevated);
    await expect(background(arrow)).toBe(elevated);
    await expect(getComputedStyle(popup).backdropFilter).toBe("none");
  },
};
