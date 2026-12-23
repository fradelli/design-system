import type { Meta, StoryObj } from "@storybook/react-vite";

import { XIcon } from "@phosphor-icons/react/X";

import { Button, ButtonSkeleton } from "../../../components/button/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Button",
  component: ButtonSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ButtonSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Pair
          key={size}
          name={size}
          sameWidth
          loading={<ButtonSkeleton size={size}>Change plan</ButtonSkeleton>}
          loaded={<Button size={size}>Change plan</Button>}
        />
      ))}
      <Pair
        name="unknown label"
        loading={<ButtonSkeleton />}
        loaded={<Button variant="outline">Change plan</Button>}
      />
      {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
        <Pair
          key={size}
          name={size}
          sameWidth
          loading={<ButtonSkeleton size={size} />}
          loaded={
            <Button size={size} aria-label={`Close (${size})`}>
              <XIcon aria-hidden="true" />
            </Button>
          }
        />
      ))}
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
