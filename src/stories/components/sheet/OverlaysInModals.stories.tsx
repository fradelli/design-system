import { StrictMode, useState, type MouseEvent } from "react";
import { expect, fireEvent, fn, userEvent, waitFor, within } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../components/alert-dialog/index.js";
import { Button } from "../../../components/button/index.js";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../../components/dialog/index.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/dropdown-menu/index.js";
import { Popover } from "../../../components/popover/index.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/select/index.js";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "../../../components/sheet/index.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../components/tooltip/index.js";

const meta = {
  title: "Components/Overlays in modals",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Controls() {
  const [chosen, setChosen] = useState("nothing");
  return (
    <div className="grid justify-items-start gap-3">
      <Select items={{ low: "Low", high: "High" }} defaultValue="low">
        <SelectTrigger aria-label="Intensity">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setChosen("Duplicate")}>Duplicate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button variant="outline">Details</Button>
        </Popover.Trigger>
        <Popover.Content>
          <Button onClick={() => setChosen("Details")}>Use details</Button>
        </Popover.Content>
      </Popover.Root>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Help</TooltipTrigger>
        <TooltipContent>Supporting text</TooltipContent>
      </Tooltip>
      <p>Chosen: {chosen}</p>
    </div>
  );
}

/** Uses every floating part inside an open modal by pointer and keyboard. Escape closes one layer at a time. */
async function checkControls(canvasElement: HTMLElement, role: "dialog" | "alertdialog") {
  const page = within(canvasElement.ownerDocument.body);
  const opener = within(canvasElement).getByRole("button", { name: "Open modal" });
  await userEvent.click(opener);
  const modal = await page.findByRole(role, { name: "Preferences" });
  const inModal = within(modal);

  const select = inModal.getByRole("combobox", { name: "Intensity" });
  await userEvent.click(select);
  await userEvent.click(await page.findByRole("option", { name: "High" }));
  await waitFor(() => expect(select).toHaveTextContent("High"));
  await waitFor(() => expect(page.queryByRole("listbox")).not.toBeInTheDocument());
  await waitFor(() => expect(select).toHaveFocus());
  await userEvent.keyboard("{ArrowDown}");
  await page.findByRole("listbox");
  await waitFor(() => expect(page.getByRole("option", { name: "High" })).toHaveFocus());
  await userEvent.keyboard("{ArrowUp}");
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(select).toHaveTextContent("Low"));
  await waitFor(() => expect(page.queryByRole("listbox")).not.toBeInTheDocument());

  await userEvent.click(inModal.getByRole("button", { name: "Actions" }));
  await userEvent.click(await page.findByRole("menuitem", { name: "Duplicate" }));
  await expect(await inModal.findByText("Chosen: Duplicate")).toBeVisible();
  await waitFor(() => expect(page.queryByRole("menu")).not.toBeInTheDocument());

  const details = inModal.getByRole("button", { name: "Details" });
  await userEvent.click(details);
  await userEvent.click(await page.findByRole("button", { name: "Use details" }));
  await expect(await inModal.findByText("Chosen: Details")).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await waitFor(() =>
    expect(page.queryByRole("button", { name: "Use details" })).not.toBeInTheDocument(),
  );
  await expect(modal).toBeVisible();
  await waitFor(() => expect(details).toHaveFocus());

  await userEvent.hover(inModal.getByRole("button", { name: "Help" }));
  await waitFor(() => expect(page.getByText("Supporting text")).toBeVisible());
  await userEvent.unhover(inModal.getByRole("button", { name: "Help" }));
  await waitFor(() => expect(page.queryByText("Supporting text")).not.toBeInTheDocument());

  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(modal).not.toBeInTheDocument());
  await waitFor(() => expect(opener).toHaveFocus());
}

export const InSheet: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Open modal</Button>
      </SheetTrigger>
      <SheetContent closeLabel="Close preferences">
        <SheetTitle>Preferences</SheetTitle>
        <SheetDescription>Every floating part opens over the panel.</SheetDescription>
        <Controls />
      </SheetContent>
    </Sheet>
  ),
  play: ({ canvasElement }) => checkControls(canvasElement, "dialog"),
};

export const InAlertDialog: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Open modal</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Preferences</AlertDialogTitle>
        <AlertDialogDescription>Every floating part opens over the dialog.</AlertDialogDescription>
        <Controls />
        <AlertDialogCancel asChild>
          <Button variant="outline">Cancel</Button>
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: ({ canvasElement }) => checkControls(canvasElement, "alertdialog"),
};

const onCloseAutoFocus = fn((event: { preventDefault: () => void }) => event.preventDefault());

function SiblingModals({ base }: { base: "sheet" | "dialog" }) {
  const [isConfirming, setIsConfirming] = useState(false);
  const finish = <Button onClick={() => setIsConfirming(true)}>Finish</Button>;
  return (
    <StrictMode>
      {base === "sheet" ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button>Open panel</Button>
          </SheetTrigger>
          <SheetContent closeLabel="Close panel">
            <SheetTitle>Item</SheetTitle>
            {finish}
            <SheetClose asChild>
              <a href="#item">Go to the item</a>
            </SheetClose>
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog>
          <DialogTrigger render={<Button />}>Open panel</DialogTrigger>
          <DialogContent closeLabel="Close panel">
            <DialogTitle>Item</DialogTitle>
            {finish}
          </DialogContent>
        </Dialog>
      )}
      <AlertDialog open={isConfirming} onOpenChange={setIsConfirming}>
        <AlertDialogContent onCloseAutoFocus={onCloseAutoFocus}>
          <AlertDialogTitle>Finish the item?</AlertDialogTitle>
          <AlertDialogCancel asChild>
            <Button variant="outline">Cancel</Button>
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </StrictMode>
  );
}

async function checkSiblings(canvasElement: HTMLElement) {
  onCloseAutoFocus.mockClear();
  const page = within(canvasElement.ownerDocument.body);
  await userEvent.click(within(canvasElement).getByRole("button", { name: "Open panel" }));
  const panel = await page.findByRole("dialog", { name: "Item" });
  const finish = within(panel).getByRole("button", { name: "Finish" });
  await userEvent.click(finish);
  await page.findByRole("alertdialog", { name: "Finish the item?" });
  await waitFor(() => expect(page.getByRole("button", { name: "Cancel" })).toHaveFocus());
  await expect(onCloseAutoFocus).not.toHaveBeenCalled();
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(page.queryByRole("alertdialog")).not.toBeInTheDocument());
  await expect(panel).toBeVisible();
  // Preventing the default keeps the focus on the opener, as a native dialog did.
  await waitFor(() => expect(finish).toHaveFocus());
  await expect(onCloseAutoFocus).toHaveBeenCalledTimes(1);
  return { page, panel };
}

/** The dialog is not inside the panel in the React tree, as when a provider of the page asks for a confirmation. */
export const DialogOverSheet: Story = {
  render: () => <SiblingModals base="sheet" />,
  play: async ({ canvasElement }) => {
    const { panel } = await checkSiblings(canvasElement);
    const link = within(panel).getByRole("link", { name: "Go to the item" });
    link.addEventListener("click", (event) => event.preventDefault(), { once: true });
    await userEvent.click(link);
    await expect(panel).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(panel).not.toBeInTheDocument());
  },
};

export const DialogOverDialog: Story = {
  render: () => <SiblingModals base="dialog" />,
  play: async ({ canvasElement }) => {
    const { panel } = await checkSiblings(canvasElement);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(panel).not.toBeInTheDocument());
  },
};

type Opened = "sheet" | "dialog" | "alert" | null;

function ModalsFromDrawing() {
  const [opened, setOpened] = useState<Opened>(null);
  const close = () => setOpened(null);
  const open = (name: Opened) => (event: MouseEvent) => {
    event.preventDefault();
    setOpened(name);
  };
  return (
    <StrictMode>
      <svg viewBox="0 0 300 40" width="300" height="40" className="fill-foreground text-sm">
        <a href="#sheet" onClick={open("sheet")}>
          <text x="0" y="24">
            Panel
          </text>
        </a>
        <a href="#dialog" onClick={open("dialog")}>
          <text x="100" y="24">
            Question
          </text>
        </a>
        <a href="#alert" onClick={open("alert")}>
          <text x="200" y="24">
            Warning
          </text>
        </a>
      </svg>
      <Sheet open={opened === "sheet"} onOpenChange={close}>
        <SheetContent closeLabel="Close panel">
          <SheetTitle>Panel</SheetTitle>
        </SheetContent>
      </Sheet>
      <Dialog open={opened === "dialog"} onOpenChange={close}>
        <DialogContent closeLabel="Close question">
          <DialogTitle>Question</DialogTitle>
        </DialogContent>
      </Dialog>
      <AlertDialog open={opened === "alert"} onOpenChange={close}>
        <AlertDialogContent>
          <AlertDialogTitle>Warning</AlertDialogTitle>
          <AlertDialogCancel asChild>
            <Button variant="outline">Cancel</Button>
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </StrictMode>
  );
}

/** A link of a drawing is not an HTML element, and gets the focus back too. */
export const FromDrawing: Story = {
  render: () => <ModalsFromDrawing />,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    for (const [name, role] of [
      ["Panel", "dialog"],
      ["Question", "dialog"],
      ["Warning", "alertdialog"],
    ] as const) {
      const link = within(canvasElement).getByRole("link", { name });
      link.focus();
      // `userEvent` does not turn Enter into a click on an SVG link, as a browser does.
      await fireEvent.click(link);
      const modal = await page.findByRole(role, { name });
      await waitFor(() => expect(modal).toContainElement(document.activeElement as HTMLElement));
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(modal).not.toBeInTheDocument());
      await waitFor(() => expect(link).toHaveFocus());
    }
  },
};
