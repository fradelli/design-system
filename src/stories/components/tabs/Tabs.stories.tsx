import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/tabs/index.js";

async function expectNoPageScroll() {
  const root = document.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-full max-w-sm">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          Archive
        </TabsTrigger>
        <TabsTrigger value="decisions">Decisions</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Goals and the current epic.</TabsContent>
      <TabsContent value="tasks">Tasks in progress.</TabsContent>
      <TabsContent value="archive">Archived tasks.</TabsContent>
      <TabsContent value="decisions">Accepted decisions.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Tasks" }));
    await expect(canvas.getByRole("tabpanel", { name: "Tasks" })).toHaveTextContent(
      "Tasks in progress.",
    );
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Archive" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("tab", { name: "Archive" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Decisions" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("tab", { name: "Decisions" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expectNoPageScroll();
  },
};

export const Line: Story = {
  render: () => (
    <Tabs defaultValue="week">
      <TabsList aria-label="Period" variant="line">
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="week">This week.</TabsContent>
      <TabsContent value="month">This month.</TabsContent>
    </Tabs>
  ),
  play: async () => {
    await expectNoPageScroll();
  },
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList aria-label="Settings">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="general">General settings.</TabsContent>
      <TabsContent value="members">Project members.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "General" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Members" })).toHaveFocus();
    await expectNoPageScroll();
  },
};
