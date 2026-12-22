import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { InfoButton } from "../../../components/info-button/index.js";
import { StatusBadge } from "../../../components/status-badge/index.js";
import { TooltipProvider } from "../../../components/tooltip/index.js";

const text = (
  <>
    Every task of the project, grouped by status. A <StatusBadge tone="lilac" label="Blocked" />{" "}
    task waits for a decision or for another task.
  </>
);

const meta = {
  title: "Components/InfoButton",
  component: InfoButton,
  parameters: { layout: "padded" },
  args: { "aria-label": "About this page", children: text, side: "bottom" },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="flex min-h-40 items-start gap-1">
          <h1 className="font-heading text-2xl font-semibold">Tasks</h1>
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof InfoButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const open = async (canvasElement: HTMLElement) => {
  const button = within(canvasElement).getByRole("button", { name: "About this page" });
  await userEvent.click(button);
  const popup = await waitFor(() => {
    const element = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]');
    if (!element) throw new Error("The tooltip is closed.");
    return element;
  });
  return { button, popup };
};

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { button, popup } = await open(canvasElement);
    await expect(button).toHaveAccessibleDescription(/grouped by status/u);
    await expect(popup).toHaveAttribute("data-surface", "solid");
    await waitFor(async () => {
      const box = popup.getBoundingClientRect();
      await expect(box.left).toBeGreaterThanOrEqual(0);
      await expect(box.right).toBeLessThanOrEqual(window.innerWidth);
    });
    await expect(popup.scrollWidth).toBeLessThanOrEqual(popup.clientWidth);
  },
};

export const Glass: Story = {
  args: { surface: "glass" },
  play: async ({ canvasElement }) => {
    const { popup } = await open(canvasElement);
    await expect(popup).toHaveAttribute("data-surface", "glass");
  },
};
