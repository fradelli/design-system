// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index.js";

afterEach(cleanup);

function ProjectTabs({ orientation }: { orientation?: "horizontal" | "vertical" }) {
  return (
    <Tabs defaultValue="overview" orientation={orientation}>
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tasks">Tasks</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          Archive
        </TabsTrigger>
        <TabsTrigger value="decisions">Decisions</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview panel</TabsContent>
      <TabsContent value="tasks">Tasks panel</TabsContent>
      <TabsContent value="archive">Archive panel</TabsContent>
      <TabsContent value="decisions">Decisions panel</TabsContent>
    </Tabs>
  );
}

// Base UI keeps a disabled tab focusable, as the ARIA tabs pattern allows, but never
// activates it. The catalog records this behavior.
it("moves the focus between the tabs with the arrow keys and activates only enabled tabs", async () => {
  const user = userEvent.setup();
  render(<ProjectTabs />);

  await user.tab();
  expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Tasks" })).toHaveFocus();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Archive" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("tab", { name: "Archive" })).toHaveAttribute("aria-selected", "false");
  expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Decisions" })).toHaveFocus();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
  await user.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}");
  expect(screen.getByRole("tab", { name: "Tasks" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("tab", { name: "Tasks" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tabpanel", { name: "Tasks" })).toHaveTextContent("Tasks panel");
});

it("follows the vertical orientation with the up and down arrows", async () => {
  const user = userEvent.setup();
  render(<ProjectTabs orientation="vertical" />);

  expect(screen.getByRole("tablist", { name: "Project" })).toHaveAttribute(
    "aria-orientation",
    "vertical",
  );
  await user.tab();
  await user.keyboard("{ArrowDown}");
  expect(screen.getByRole("tab", { name: "Tasks" })).toHaveFocus();
  await user.keyboard("{ArrowUp}");
  expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
});

it("links each tab to the panel it names and selects by pointer", async () => {
  const user = userEvent.setup();
  render(<ProjectTabs />);

  const overview = screen.getByRole("tab", { name: "Overview" });
  const panel = screen.getByRole("tabpanel", { name: "Overview" });
  expect(overview).toHaveAttribute("aria-controls", panel.id);
  expect(panel).toHaveAttribute("aria-labelledby", overview.id);

  await user.click(screen.getByRole("tab", { name: "Decisions" }));
  const decisions = screen.getByRole("tab", { name: "Decisions" });
  expect(decisions).toHaveAttribute("aria-selected", "true");
  expect(decisions).toHaveAttribute(
    "aria-controls",
    screen.getByRole("tabpanel", { name: "Decisions" }).id,
  );
  expect(screen.getByRole("tab", { name: "Archive" })).toHaveAttribute("aria-disabled", "true");
});

it("applies the mapped colors and the line variant", () => {
  render(
    <Tabs defaultValue="a">
      <TabsList aria-label="Default">
        <TabsTrigger value="a">A</TabsTrigger>
      </TabsList>
      <TabsList aria-label="Line" variant="line">
        <TabsTrigger value="b">B</TabsTrigger>
      </TabsList>
    </Tabs>,
  );

  expect(screen.getByRole("tablist", { name: "Default" })).toHaveClass("bg-surface-interactive");
  expect(screen.getByRole("tablist", { name: "Line" })).toHaveAttribute("data-variant", "line");
  expect(screen.getByRole("tab", { name: "A" })).toHaveClass(
    "fd-focus-managed",
    "focus-visible:border-focus-ring",
  );
});
