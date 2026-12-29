import { expect } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../components/button/index.js";
import { Input } from "../../components/input/index.js";
import { Switch } from "../../components/switch/index.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/tabs/index.js";

const meta = {
  title: "Foundations/System theme",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** The test browser prefers a light theme, and the package has only the dark one. */
export const LightSystem: Story = {
  render: () => (
    <div className="grid max-w-md justify-items-start gap-4">
      <Button variant="outline">Outline</Button>
      <Input aria-label="Display name" placeholder="Your name" />
      <Switch aria-label="Reminders" />
      <Tabs defaultValue="day">
        <TabsList>
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
        </TabsList>
        <TabsContent value="day">Today</TabsContent>
      </Tabs>
      <span data-testid="variant" className="hidden dark:block">
        The dark variant applies.
      </span>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(window.matchMedia("(prefers-color-scheme: light)").matches).toBe(true);
    await expect(canvas.getByTestId("variant")).toBeVisible();
    await expect(canvas.getByRole("textbox")).not.toHaveStyle({
      backgroundColor: "rgba(0, 0, 0, 0)",
    });
  },
};
