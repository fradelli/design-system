import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/accordion/index.js";
import { Button } from "../../../components/button/index.js";
import { Checkbox } from "../../../components/checkbox/index.js";
import { FieldError } from "../../../components/field/index.js";
import { Prose } from "../../../components/prose/index.js";

const meta = {
  title: "Components/Prose",
  component: Prose,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Prose>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Document: Story = {
  render: () => (
    <Prose asChild>
      <article>
        <h1>Release notes</h1>
        <p>
          A document with a <a href="#details">link to a section</a>, <strong>strong text</strong>,
          and inline code such as <code>npm run tokens:build</code>.
        </p>
        <h2 id="details">Details</h2>
        <ul>
          <li>First item</li>
          <li>
            Second item
            <ol>
              <li>Nested step</li>
              <li>Another nested step</li>
            </ol>
          </li>
        </ul>
        <h3>Checklist</h3>
        <ul>
          <li data-check="done">
            <span className="flex items-start gap-2">
              <Checkbox checked readOnly aria-label="Done" className="mt-1" />
              <span>Completed step</span>
            </span>
          </li>
          <li data-check="open">
            <span className="flex items-start gap-2">
              <Checkbox checked={false} readOnly aria-label="Open" className="mt-1" />
              <span>Open step</span>
            </span>
          </li>
        </ul>
        <blockquote>
          <p>A quote that explains the reason for a decision.</p>
        </blockquote>
        <h4>Example</h4>
        <pre tabIndex={0}>
          <code>
            {
              'import { Prose } from "@fradelli/ui/prose";\n\nexport const page = <Prose>A long line that scrolls inside its own block instead of the page</Prose>;'
            }
          </code>
        </pre>
        <hr />
        <p>
          <Button asChild variant="outline">
            <a href="#details">A package component keeps its style</a>
          </Button>
        </p>
      </article>
    </Prose>
  ),
  play: async ({ canvas, canvasElement }) => {
    const root = document.documentElement;
    await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    const style = (selector: string) =>
      getComputedStyle(canvasElement.querySelector<HTMLElement>(selector)!);
    await expect(style("ul").listStyleType).toBe("disc");
    await expect(style("ol").listStyleType).toBe("decimal");
    await expect(style("li[data-check]").listStyleType).toBe("none");
    await expect(style("pre > code").paddingLeft).toBe("0px");
    await expect(style("h1").marginTop).toBe("0px");
    const link = canvas.getByRole("link", { name: "link to a section" });
    await expect(getComputedStyle(link).textDecorationLine).toBe("underline");
    const button = canvas.getByRole("link", { name: "A package component keeps its style" });
    await expect(getComputedStyle(button).textDecorationLine).toBe("none");
  },
};

export const Inline: Story = {
  render: () => (
    <p className="text-xs text-muted-foreground">
      <Prose inline>
        Read <a href="#guide">the guide</a> before running <code>npm run ci</code>.
      </Prose>
    </p>
  ),
};

/** A first block keeps its own padding and border; only the space above it goes away. */
export const FirstBlock: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Prose>
        <pre tabIndex={0}>
          <code>npm run ci</code>
        </pre>
      </Prose>
      <Prose>
        <blockquote>A quote that opens the document.</blockquote>
      </Prose>
      <Prose>
        <hr />
        <p>Text after a rule.</p>
      </Prose>
      <Prose>
        <h2>A section that opens the document</h2>
      </Prose>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const style = (selector: string) =>
      getComputedStyle(canvasElement.querySelector<HTMLElement>(selector)!);
    for (const selector of ["pre", "blockquote"]) {
      await expect(style(selector).marginTop).toBe("0px");
      await expect(style(selector).paddingTop).not.toBe("0px");
      await expect(style(selector).paddingTop).toBe(style(selector).paddingBottom);
    }
    await expect(style("hr").borderTopWidth).toBe("1px");
    await expect(style("h2").paddingTop).toBe("0px");
    await expect(style("h2").borderTopWidth).toBe("0px");
  },
};

/** Package components keep the spacing that they have outside a document. */
export const PackageComponents: Story = {
  render: () => {
    const content = (
      <>
        <Accordion>
          <AccordionItem>
            <AccordionTrigger>Details</AccordionTrigger>
            <AccordionContent>More text</AccordionContent>
          </AccordionItem>
        </Accordion>
        <FieldError errors={[{ message: "Enter a name" }, { message: "Enter a date" }]} />
      </>
    );
    return (
      <div className="flex flex-col gap-6">
        <div data-testid="outside">{content}</div>
        <Prose data-testid="inside">{content}</Prose>
      </div>
    );
  },
  play: async ({ canvas }) => {
    const height = (id: string, slot: string) =>
      canvas.getByTestId(id).querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect().height;
    await expect(height("inside", "accordion")).toBe(height("outside", "accordion"));
    const margin = (id: string, slot: string) =>
      getComputedStyle(canvas.getByTestId(id).querySelector(`[data-slot="${slot}"]`)!).margin;
    for (const slot of ["field-error-list", "field-error-item"]) {
      await expect(margin("inside", slot)).toBe(margin("outside", slot));
    }
  },
};
