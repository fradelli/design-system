import { expect, userEvent, within } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../components/button/index.js";
import { Card } from "../../components/card/index.js";
import { ColorSwatch } from "../../components/color-swatch/index.js";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../components/dialog/index.js";
import { NavigationItem } from "../../components/navigation-item/index.js";

const meta = {
  title: "Foundations/Class name overrides",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** A class of the application replaces the style of the package without `!important`. */
export const WithoutImportant: Story = {
  render: () => (
    <div className="grid max-w-md justify-items-start gap-4">
      <Button tone="danger" className="border-white bg-black text-white">
        Remove
      </Button>
      <Button tone="danger" variant="ghost" className="text-white">
        Remove quietly
      </Button>
      <NavigationItem href="#today" aria-current="page" className="bg-black text-white">
        Today
      </NavigationItem>
      <NavigationItem href="#week" className="bg-black">
        Week
      </NavigationItem>
      <ColorSwatch data-testid="swatch" color="red" className="size-8" />
      <Card data-testid="card" className="w-full bg-black p-1">
        Card
      </Card>
      <Dialog>
        <DialogTrigger render={<Button />}>Open question</DialogTrigger>
        <DialogContent showCloseButton={false} className="w-48 rounded-none p-1">
          <DialogTitle>Question</DialogTitle>
        </DialogContent>
      </Dialog>
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    const black = "rgb(0, 0, 0)";
    const white = "rgb(255, 255, 255)";
    const remove = canvas.getByRole("button", { name: "Remove" });
    const getStyle = (element: Element) => getComputedStyle(element);
    await expect(getStyle(remove).backgroundColor).toBe(black);
    await expect(getStyle(remove).borderTopColor).toBe(white);
    await expect(getStyle(remove).color).toBe(white);
    await expect(getStyle(canvas.getByRole("button", { name: "Remove quietly" })).color).toBe(
      white,
    );
    const today = canvas.getByRole("link", { name: "Today" });
    await expect(getStyle(today).backgroundColor).toBe(black);
    await expect(getStyle(today).color).toBe(white);
    await expect(getStyle(canvas.getByRole("link", { name: "Week" })).backgroundColor).toBe(black);
    await expect(getStyle(canvas.getByTestId("swatch")).width).toBe("32px");
    await expect(getStyle(canvas.getByTestId("card")).backgroundColor).toBe(black);
    await expect(getStyle(canvas.getByTestId("card")).paddingTop).toBe("4px");

    await userEvent.click(canvas.getByRole("button", { name: "Open question" }));
    const page = within(canvasElement.ownerDocument.body);
    const dialog = getStyle(await page.findByRole("dialog", { name: "Question" }));
    await expect(dialog.width).toBe("192px");
    await expect(dialog.paddingTop).toBe("4px");
    await expect(dialog.borderTopLeftRadius).toBe("0px");
  },
};
