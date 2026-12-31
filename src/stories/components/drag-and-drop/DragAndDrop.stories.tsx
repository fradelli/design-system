import { useState } from "react";
import { DragOverlay, useDraggable, useDroppable } from "@dnd-kit/react";
import { GripVertical } from "lucide-react";
import { expect, fireEvent, fn, userEvent, waitFor, within } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../../components/button/index.js";
import { Dialog, DialogContent, DialogTitle } from "../../../components/dialog/index.js";
import {
  DragCopy,
  dragItemClassName,
  DragProvider,
  dropTargetClassName,
} from "../../../components/drag-and-drop/index.js";

const LISTS = ["Ready", "Done"];
const itemClassName = "flex items-center gap-2 rounded-md border border-border p-3";

function DragExample({ onAction }: { onAction: () => void }) {
  const [list, setList] = useState("Ready");
  return (
    <DragProvider
      pointerArea="item"
      messages={{
        instructions: "Press Space to pick up. Escape cancels.",
        started: "Picked up.",
        dropped: "Dropped.",
        canceled: "Canceled.",
      }}
      onDragEnd={({ canceled, operation: { target } }) => {
        if (!canceled && target) setList(String(target.id));
      }}
    >
      <div className="flex gap-4">
        {LISTS.map((name) => (
          <List key={name} name={name}>
            {name === list && <Item onAction={onAction} />}
          </List>
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        <DragCopy className={itemClassName}>Item</DragCopy>
      </DragOverlay>
    </DragProvider>
  );
}

function List({ name, children }: { name: string; children: React.ReactNode }) {
  const { ref, isDropTarget } = useDroppable({ id: name });
  return (
    <section
      ref={ref}
      aria-label={name}
      data-target={isDropTarget}
      className={`h-40 w-56 rounded-lg border border-border p-3 ${dropTargetClassName}`}
    >
      <h2 className="fd-text-label">{name}</h2>
      {children}
    </section>
  );
}

function Item({ onAction }: { onAction: () => void }) {
  const { ref, handleRef, isDragSource } = useDraggable({ id: "item" });
  return (
    <div
      ref={ref}
      data-testid="item"
      data-held={isDragSource ? "pointer" : undefined}
      className={`${itemClassName} ${dragItemClassName}`}
    >
      <Button ref={handleRef} variant="ghost" size="icon-sm" aria-label="Move the item">
        <GripVertical aria-hidden="true" />
      </Button>
      <span>Item</span>
      <Button data-no-drag size="sm" onClick={onAction}>
        Open
      </Button>
    </div>
  );
}

const meta = {
  title: "Components/Drag and drop",
  component: DragExample,
  parameters: { layout: "padded" },
  args: { onAction: fn() },
} satisfies Meta<typeof DragExample>;
export default meta;
type Story = StoryObj<typeof meta>;

type Point = { clientX: number; clientY: number };
const centerOf = (element: Element): Point => {
  const box = element.getBoundingClientRect();
  return { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 };
};
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Presses, moves in steps, and releases with real pointer events. */
async function drag(from: Element, to: Point, pointerType: "mouse" | "touch", holdMs = 0) {
  const doc = from.ownerDocument;
  const start = centerOf(from);
  const pointer = { pointerId: 1, pointerType, isPrimary: true, button: 0, buttons: 1 };
  // A browser sends these events to the element under the pointer.
  const under = ({ clientX, clientY }: Point) => doc.elementFromPoint(clientX, clientY) ?? doc.body;
  await fireEvent.pointerDown(from, { ...pointer, ...start });
  await pause(holdMs);
  for (let step = 1; step <= 8; step++) {
    const point = {
      clientX: start.clientX + ((to.clientX - start.clientX) * step) / 8,
      clientY: start.clientY + ((to.clientY - start.clientY) * step) / 8,
    };
    await fireEvent.pointerMove(under(point), { ...pointer, ...point });
    await pause(20);
  }
  return () => fireEvent.pointerUp(under(to), { ...pointer, ...to, buttons: 0 });
}

export const Example: Story = {};

export const Mouse: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const item = () => canvas.getByTestId("item");
    const text = () => within(item()).getByText("Item");
    const { clientX, clientY } = centerOf(text());

    // Less than 6 px is still a press.
    await (
      await drag(text(), { clientX: clientX + 4, clientY }, "mouse")
    )();
    await expect(item()).not.toHaveAttribute("data-held");

    // A control inside the item keeps its own press.
    const open = canvas.getByRole("button", { name: "Open" });
    const releaseOpen = await drag(open, centerOf(canvas.getByLabelText("Done")), "mouse");
    await expect(item()).not.toHaveAttribute("data-held");
    await releaseOpen();
    await userEvent.click(open);
    await expect(args.onAction).toHaveBeenCalledTimes(1);

    const release = await drag(text(), centerOf(canvas.getByLabelText("Done")), "mouse");
    await waitFor(() => expect(item()).toHaveAttribute("data-held", "pointer"));
    await waitFor(() =>
      expect(canvas.getByLabelText("Done")).toHaveAttribute("data-target", "true"),
    );
    await release();
    await waitFor(() => expect(canvas.getByLabelText("Done")).toContainElement(item()));
  },
};

export const Touch: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = () => canvas.getByTestId("item");
    const text = () => within(item()).getByText("Item");
    const done = canvas.getByLabelText("Done");

    // A swipe scrolls the page, so it does not hold the item.
    await (
      await drag(text(), centerOf(done), "touch")
    )();
    await expect(canvas.getByLabelText("Ready")).toContainElement(item());

    const release = await drag(text(), centerOf(done), "touch", 300);
    await waitFor(() => expect(item()).toHaveAttribute("data-held", "pointer"));
    await release();
    await waitFor(() => expect(done).toContainElement(item()));
  },
};

async function findOpenDialog(canvasElement: HTMLElement) {
  const page = within(canvasElement.ownerDocument.body);
  const dialog = await page.findByRole("dialog", { name: "Lists" });
  // The dialog moves while it opens.
  await waitFor(() =>
    expect(dialog.getAnimations().every(({ playState }) => playState === "finished")).toBe(true),
  );
  return within(dialog);
}

/** The whole list is inside the dialog, which must not count as a control of the item. */
export const InsideDialog: Story = {
  render: (args) => (
    <Dialog defaultOpen>
      <DialogContent closeLabel="Close" className="sm:max-w-lg">
        <DialogTitle>Lists</DialogTitle>
        <DragExample {...args} />
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement, args }) => {
    const dialog = await findOpenDialog(canvasElement);
    const item = () => dialog.getByTestId("item");
    const done = dialog.getByLabelText("Done");

    // A control inside the item still keeps its own press.
    const open = dialog.getByRole("button", { name: "Open" });
    const releaseOpen = await drag(open, centerOf(done), "mouse");
    await expect(item()).not.toHaveAttribute("data-held");
    await releaseOpen();
    await userEvent.click(open);
    await expect(args.onAction).toHaveBeenCalledTimes(1);

    const release = await drag(within(item()).getByText("Item"), centerOf(done), "mouse");
    await waitFor(() => expect(item()).toHaveAttribute("data-held", "pointer"));
    await release();
    await waitFor(() => expect(done).toContainElement(item()));
  },
};

export const InsideDialogTouch: Story = {
  ...InsideDialog,
  play: async ({ canvasElement }) => {
    const dialog = await findOpenDialog(canvasElement);
    const item = () => dialog.getByTestId("item");
    const done = dialog.getByLabelText("Done");

    const release = await drag(within(item()).getByText("Item"), centerOf(done), "touch", 300);
    await waitFor(() => expect(item()).toHaveAttribute("data-held", "pointer"));
    await release();
    await waitFor(() => expect(done).toContainElement(item()));
  },
};

export const Keyboard: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const item = () => canvas.getByTestId("item");
    const handle = canvas.getByRole("button", { name: "Move the item" });
    await waitFor(() =>
      expect(handle).toHaveAccessibleDescription("Press Space to pick up. Escape cancels."),
    );

    handle.focus();
    await userEvent.keyboard("[Space]");
    await waitFor(() => expect(item()).toHaveAttribute("data-held"));
    await expect(await page.findByText("Picked up.")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(item()).not.toHaveAttribute("data-held"));
    await expect(await page.findByText("Canceled.")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Ready")).toContainElement(item());
  },
};
