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
// --fd-color-border, not the text color that a border without a color takes.
const borderColor = "rgb(43, 43, 48)";

export const Items: StoryObj<typeof meta> = {
  render: () => (
    <Accordion>
      <AccordionItem value="details">
        <AccordionTrigger>Details</AccordionTrigger>
        <AccordionContent>Additional information.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="history">
        <AccordionTrigger>History</AccordionTrigger>
        <AccordionContent>Previous changes.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const style = (slot: string) =>
      getComputedStyle(canvasElement.querySelector(`[data-slot="${slot}"]`)!);
    await expect(style("accordion").borderTopColor).toBe(borderColor);
    await expect(style("accordion-item").borderBottomWidth).toBe("1px");
    await expect(style("accordion-item").borderBottomColor).toBe(borderColor);
  },
};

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
