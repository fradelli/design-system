import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar, AvatarFallback, AvatarSkeleton } from "../../../components/avatar/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Avatar",
  component: AvatarSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof AvatarSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      {(["sm", "default", "lg"] as const).map((size) => (
        <Pair
          key={size}
          name={size}
          sameWidth
          loading={<AvatarSkeleton size={size} />}
          loaded={
            <Avatar size={size}>
              <AvatarFallback>LF</AvatarFallback>
            </Avatar>
          }
        />
      ))}
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
