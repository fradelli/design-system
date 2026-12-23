import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../../components/accordion/index.js";

const meta = { title: "Components/Accordion", component: Accordion } satisfies Meta<
  typeof Accordion
>;
export default meta;
export const Keyboard: StoryObj<typeof meta> = {
  render: () => (
    <Accordion>
      <AccordionItem value="details">
        <AccordionTrigger>Details</AccordionTrigger>
        <AccordionContent>Additional information.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Details" });
    // The accordion clips overflow, so the keyboard focus outline must be drawn inward.
    // The trigger transitions all properties, so wait for the final values.
    const expectInwardOutline = () =>
      waitFor(async () => {
        const style = getComputedStyle(trigger);
        await expect(style.outlineStyle).toBe("solid");
        await expect(style.outlineOffset).toBe("-2px");
      });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expectInwardOutline();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expectInwardOutline();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const Dividers: StoryObj<typeof meta> = {
  render: () => (
    <Accordion>
      {["First", "Second"].map((name) => (
        <AccordionItem key={name} value={name}>
          <AccordionTrigger>{name}</AccordionTrigger>
          <AccordionContent>Additional information.</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-slot="accordion"]')!;
    const [first, last] = Array.from(root.querySelectorAll('[data-slot="accordion-item"]'));
    await expect(getComputedStyle(root).borderTopColor).toBe("rgb(43, 43, 48)");
    await expect(getComputedStyle(first!).borderBottomWidth).toBe("1px");
    await expect(getComputedStyle(first!).borderBottomColor).toBe("rgb(43, 43, 48)");
    await expect(getComputedStyle(last!).borderBottomWidth).toBe("0px");
    // Only the open item has a background.
    const closed = "rgba(0, 0, 0, 0)";
    await expect(getComputedStyle(first!).backgroundColor).toBe(closed);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "First" }));
    await expect(getComputedStyle(first!).backgroundColor).not.toBe(closed);
    await expect(getComputedStyle(last!).backgroundColor).toBe(closed);
  },
};
