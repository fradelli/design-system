import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Textarea } from "../../../components/textarea/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => (
    <div className="grid max-w-md gap-4">
      <Textarea aria-label="Notes" placeholder="Write a note" />
      <Textarea aria-label="Read only" readOnly value="Read only text" />
      <Textarea aria-label="Unavailable" disabled placeholder="Unavailable" />
      <Textarea aria-label="Invalid" aria-invalid="true" defaultValue="Review this text" />
    </div>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};
