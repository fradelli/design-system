import { expect, userEvent, within, waitFor } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../../../components/input/index.js";
import { Switch } from "../../../components/switch/index.js";
import { useState } from "react";

const meta = {
  title: "Components/Switch",
  component: Switch,
  parameters: { layout: "padded" },
  args: { checked: false, "aria-label": "Notifications" },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
function SwitchExample() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex items-center gap-2 text-sm">
        <Switch
          checked={checked}
          aria-label="Notifications"
          onClick={() => setChecked((value) => !value)}
        />
        {checked ? "On" : "Off"}
      </label>
      <Switch checked aria-label="Disabled on" disabled />
      <Switch checked={false} aria-label="Disabled off" disabled />
    </div>
  );
}
export const Playground: Story = {
  parameters: { controls: { disable: false } },
  args: { checked: false, "aria-label": "Notifications" },
};
export const Interactive: Story = { render: () => <SwitchExample /> };

Interactive.play = async ({ canvasElement }) => {
  const control = within(canvasElement).getByRole("switch", { name: "Notifications" });
  const off = getComputedStyle(control).backgroundColor;
  await userEvent.click(control);
  await expect(control).toHaveAttribute("aria-checked", "true");
  await waitFor(() => expect(getComputedStyle(control).backgroundColor).not.toBe(off));
};

export const Invalid: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Switch aria-label="Invalid off" aria-invalid="true" />
      <Switch defaultChecked aria-label="Invalid on" aria-invalid="true" />
      <Input aria-label="Invalid input" aria-invalid="true" className="max-w-40" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = getComputedStyle(canvas.getByRole("textbox"));
    // The error looks the same as in the other controls, and not like the text color.
    for (const control of canvas.getAllByRole("switch")) {
      const style = getComputedStyle(control);
      await expect(style.borderTopColor).toBe(input.borderTopColor);
      await expect(style.boxShadow).toBe(input.boxShadow);
      await expect(style.boxShadow).not.toContain(style.color);
    }
  },
};
