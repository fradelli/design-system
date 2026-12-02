import type { Meta, StoryObj } from "@storybook/react-vite";
import { BoldIcon, BookmarkIcon, ItalicIcon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";

import { Toggle } from "../../../components/toggle/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Bold">
        <BoldIcon aria-hidden="true" />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic">
        <ItalicIcon aria-hidden="true" />
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <BookmarkIcon aria-hidden="true" data-icon="inline-start" />
        Saved
      </Toggle>
      <Toggle size="sm" variant="outline">
        Small
      </Toggle>
      <Toggle size="lg" variant="outline">
        Large
      </Toggle>
      <Toggle disabled>Disabled</Toggle>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const bold = within(canvasElement).getByRole("button", { name: "Bold" });
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expectNoPageScroll();
  },
};
