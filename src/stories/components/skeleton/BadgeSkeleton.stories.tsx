import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge, BadgeSkeleton } from "../../../components/badge/index.js";
import { StatusBadge } from "../../../components/status-badge/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Badge",
  component: BadgeSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof BadgeSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      <Pair
        name="known label"
        sameWidth
        loading={<BadgeSkeleton>Active</BadgeSkeleton>}
        loaded={<Badge>Active</Badge>}
      />
      <Pair
        name="unknown label"
        loading={<BadgeSkeleton />}
        loaded={<Badge variant="outline">Completed</Badge>}
      />
      <Pair
        name="status badge"
        loading={<BadgeSkeleton />}
        loaded={<StatusBadge label="Completed" tone="success" />}
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
