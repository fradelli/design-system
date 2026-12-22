import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../../components/button/index.js";
import { Checkbox } from "../../../components/checkbox/index.js";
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
