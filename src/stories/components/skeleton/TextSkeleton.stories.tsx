import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextSkeleton } from "../../../components/skeleton/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Text",
  component: TextSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof TextSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

const styles = [
  "fd-text-display",
  "fd-text-section",
  "fd-text-card",
  "fd-text-body",
  "fd-text-interface",
  "fd-text-label",
  "text-xs/relaxed",
] as const;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      {styles.map((style) => (
        <Pair
          key={style}
          name={style}
          loading={<TextSkeleton className={style} />}
          loaded={<p className={style}>Upper body plan</p>}
        />
      ))}
      <Pair
        name="three lines"
        loading={<TextSkeleton lines={3} className="fd-text-body" />}
        loaded={
          <p className="fd-text-body">
            First line of the text
            <br />
            Second line of the text
            <br />
            Third line
          </p>
        }
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
