import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { Spinner } from "../../../components/spinner/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

// True when the compiled CSS turns the rotation off under prefers-reduced-motion.
function hasReducedMotionRule() {
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    const text = Array.from(rules)
      .map((rule) => rule.cssText)
      .join("\n");
    if (/prefers-reduced-motion: reduce[\s\S]*motion-reduce\\:animate-none/.test(text)) {
      return true;
    }
  }
  return false;
}

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { "aria-label": "Loading tasks" },
  render: (args) => (
    <div className="flex items-center gap-4">
      <Spinner {...args} />
      <Spinner aria-label="Carregando" className="size-6" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole("status", { name: "Loading tasks" });
    await expect(getComputedStyle(status).animationName).toBe("spin");
    await expect(canvas.getByRole("status", { name: "Carregando" })).toBeVisible();
    await expect(hasReducedMotionRule()).toBe(true);
    await expectNoPageScroll();
  },
};
