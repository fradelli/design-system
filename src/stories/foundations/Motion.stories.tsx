import { expect, userEvent, waitFor, within } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/accordion/index.js";
import { Button } from "../../components/button/index.js";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../components/dialog/index.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/dropdown-menu/index.js";

const meta = {
  title: "Foundations/Motion",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const getMotion = (element: Element) => getComputedStyle(element).animationName;

/** The classes of the recipes need a style sheet that defines them, or the parts open without motion. */
export const OpenAndClose: Story = {
  render: () => (
    <div className="grid max-w-md justify-items-start gap-4">
      <Dialog>
        <DialogTrigger render={<Button />}>Open question</DialogTrigger>
        <DialogContent closeLabel="Close question">
          <DialogTitle>Question</DialogTitle>
        </DialogContent>
      </Dialog>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Accordion>
        <AccordionItem value="details">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>More text</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(canvas.getByRole("button", { name: "Open question" }));
    const dialog = await page.findByRole("dialog", { name: "Question" });
    // On a small screen the dialog is a bottom panel, with the motion of a sheet.
    await expect(["enter", "fradelli-sheet-enter-bottom"]).toContain(getMotion(dialog));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    await userEvent.click(canvas.getByRole("button", { name: "Actions" }));
    const menu = await page.findByRole("menu");
    await expect(getMotion(menu)).toBe("enter");
    const closing: string[] = [];
    menu.addEventListener("animationstart", (event) => closing.push(event.animationName));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(closing).toContain("exit");

    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    const panel = await canvas.findByRole("region", { name: "Details" });
    await expect(getMotion(panel)).toBe("accordion-down");
  },
};
