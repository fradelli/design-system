import { XIcon } from "@phosphor-icons/react/X";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn, userEvent, waitFor, within } from "storybook/test";
import { ButtonGroup } from "../../../components/button-group/index.js";
import { Button } from "../../../components/button/index.js";
import { controlAt, emulateCoarsePointer, expectOwnBoxes } from "../../touch.js";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    tone: {
      control: "select",
      options: ["neutral", "navigation", "general", "start", "warm", "cool", "danger"],
    },
    variant: {
      control: "select",
      options: ["default", "secondary", "outline", "destructive", "ghost", "link"],
    },
  },
  parameters: { layout: "padded" },
  args: {},
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  parameters: { controls: { disable: false } },
  args: { children: "Save changes", variant: "default", size: "default" },
};
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["default", "secondary", "outline", "destructive", "ghost", "link"] as const).map(
        (variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ),
      )}
      <Button disabled>Unavailable</Button>
    </div>
  ),
};
/** The focus ring is neutral, or has the color of the button. */
export const FocusRing: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Remove</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const expectRing = async (name: string, color: string) => {
      await userEvent.tab();
      const button = canvas.getByRole("button", { name });
      await expect(button).toHaveFocus();
      await waitFor(() => expect(getComputedStyle(button).borderTopColor).toBe(color));
    };
    await expectRing("Cancel", "rgb(244, 244, 245)");
    await expectRing("Remove", "rgb(255, 102, 115)");
  },
};
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const IconSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
        <Button key={size} size={size} aria-label={`Close (${size})`}>
          <XIcon aria-hidden="true" />
        </Button>
      ))}
    </div>
  ),
};

export const TouchLinkNeighbor: Story = {
  beforeEach: emulateCoarsePointer,
  render: () => (
    <div className="flex items-center gap-1">
      <Button size="icon-xs" aria-label="Close">
        <XIcon aria-hidden="true" />
      </Button>
      <a href="#details">Details</a>
    </div>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link");
    const box = link.getBoundingClientRect();
    await expect(document.elementFromPoint(box.left + 3, box.top + box.height / 2)).toBe(link);
  },
};

const iconSizes = { "icon-xs": 20, "icon-sm": 24, icon: 28, "icon-lg": 32 } as const;

/** With a finger, an icon button answers in 44 x 44 px and looks the same. */
export const TouchArea: Story = {
  args: { onClick: fn() },
  beforeEach: emulateCoarsePointer,
  render: ({ onClick }) => (
    <div className="relative grid h-72 w-72 grid-cols-2 place-items-center">
      {(Object.keys(iconSizes) as (keyof typeof iconSizes)[]).map((size) => (
        <Button key={size} size={size} aria-label={size} onClick={onClick}>
          <XIcon aria-hidden="true" />
        </Button>
      ))}
      <Button size="icon" className="relative z-10" aria-label="relative" onClick={onClick}>
        <XIcon aria-hidden="true" />
      </Button>
      <Button
        size="icon"
        className="absolute right-6 bottom-6"
        aria-label="absolute"
        onClick={onClick}
      >
        <XIcon aria-hidden="true" />
      </Button>
    </div>
  ),
  play: async ({ canvas, args }) => {
    for (const button of canvas.getAllByRole("button")) {
      const name = button.getAttribute("aria-label")!;
      const { left, top, width, height } = button.getBoundingClientRect();
      const visible = iconSizes[name as keyof typeof iconSizes] ?? iconSizes.icon;
      await expect([width, height]).toEqual([44, 44]);
      await expect(getComputedStyle(button, "::before").width).toBe(visible + "px");
      const [x, y] = [left + width / 2, top + height / 2];
      for (const [dx, dy] of [
        [20, 0],
        [-20, 0],
        [0, 20],
        [0, -20],
      ] as const) {
        const calls = (args.onClick as ReturnType<typeof fn>).mock.calls.length;
        await fireEvent.click(document.elementFromPoint(x + dx, y + dy)!);
        await expect(args.onClick).toHaveBeenCalledTimes(calls + 1);
        await expect(controlAt(x + dx, y + dy)).toBe(button);
        await expect(controlAt(x + dx * 1.2, y + dy * 1.2)).not.toBe(button);
      }
    }
    await expect(getComputedStyle(canvas.getByLabelText("absolute")).position).toBe("absolute");
  },
};

/** The area of a button never covers the visible box of another one. */
export const TouchAreaNeighbors: Story = {
  beforeEach: emulateCoarsePointer,
  render: () => (
    <div className="grid w-fit gap-1">
      <div className="flex items-center gap-1">
        <Button>Save</Button>
        <Button size="icon" aria-label="Edit">
          <XIcon aria-hidden="true" />
        </Button>
        <Button size="icon" disabled aria-label="Unavailable">
          <XIcon aria-hidden="true" />
        </Button>
        <Button size="icon-xs" aria-label="Close">
          <XIcon aria-hidden="true" />
        </Button>
        <Button>Cancel</Button>
      </div>
      {(["horizontal", "vertical"] as const).map((orientation) => (
        <ButtonGroup key={orientation} orientation={orientation} aria-label={orientation}>
          {["First", "Second", "Third"].map((name) => (
            <Button key={name} variant="outline" size="icon" aria-label={`${name} ${orientation}`}>
              <XIcon aria-hidden="true" />
            </Button>
          ))}
        </ButtonGroup>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole("button").filter((button) => !button.matches(":disabled"));
    await expectOwnBoxes(buttons);

    // In a group, the focused button is above the others.
    for (const button of buttons) {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await expectOwnBoxes(buttons);
      if (button.closest('[data-slot="button-group"]')) {
        const box = button.getBoundingClientRect();
        await expect(controlAt(box.left + 22, box.top + 42)).toBe(button);
      }
    }

    // The gap remains outside both buttons.
    const edit = canvas.getByLabelText("Edit").getBoundingClientRect();
    await expect(controlAt(edit.left - 2, edit.top + edit.height / 2)).toBeNull();
  },
};

export const InteractionStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Primary action</Button>
      <Button disabled>Disabled action</Button>
      <Button asChild>
        <a href="#example">Link action</a>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const primary = canvas.getByRole("button", { name: "Primary action" });
    const disabled = canvas.getByRole("button", { name: "Disabled action" });
    const link = canvas.getByRole("link", { name: "Link action" });
    await expect(getComputedStyle(primary).cursor).toBe("default");
    await expect(getComputedStyle(link).cursor).toBe("default");
    await expect(getComputedStyle(disabled).cursor).toBe("default");
    await expect(getComputedStyle(disabled).pointerEvents).toBe("none");
    await expect(getComputedStyle(primary).opacity).toBe("1");
  },
};
