import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field, FieldLabel } from "../../../components/field/index.js";
import { Input, InputSkeleton } from "../../../components/input/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Input",
  component: InputSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof InputSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      <Pair
        name="input"
        sameWidth
        loading={<InputSkeleton />}
        loaded={<Input aria-label="Plan name" defaultValue="Strength at home" />}
      />
      <Pair
        name="in a field"
        sameWidth
        loading={
          <Field>
            <FieldLabel>Loading plan name</FieldLabel>
            <InputSkeleton />
          </Field>
        }
        loaded={
          <Field>
            <FieldLabel htmlFor="plan-name">Plan name</FieldLabel>
            <Input id="plan-name" defaultValue="Strength at home" />
          </Field>
        }
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
