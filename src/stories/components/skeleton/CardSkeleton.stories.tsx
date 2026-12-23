import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, ButtonSkeleton } from "../../../components/button/index.js";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardSkeleton,
  CardTitle,
} from "../../../components/card/index.js";
import { TextSkeleton } from "../../../components/skeleton/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Card",
  component: CardSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof CardSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      {(["default", "sm"] as const).flatMap((size) =>
        (["glass", "solid"] as const).map((surface) => (
          <Pair
            key={`${size}-${surface}`}
            name={`${size} / ${surface}`}
            sameWidth
            loading={<CardSkeleton size={size} surface={surface} />}
            loaded={
              <Card size={size} surface={surface}>
                <CardHeader>
                  <CardTitle>Upper body</CardTitle>
                  <CardDescription>6 exercises · 40 min</CardDescription>
                </CardHeader>
              </Card>
            }
          />
        )),
      )}
      <Pair
        name="own content"
        sameWidth
        loading={
          <CardSkeleton>
            <CardTitle>
              <TextSkeleton />
            </CardTitle>
            <CardContent>
              <TextSkeleton lines={2} />
            </CardContent>
            <CardFooter>
              <ButtonSkeleton>Continue</ButtonSkeleton>
            </CardFooter>
          </CardSkeleton>
        }
        loaded={
          <Card>
            <CardTitle>Summary</CardTitle>
            <CardContent>
              First line of the content
              <br />
              Second line of the content
            </CardContent>
            <CardFooter>
              <Button>Continue</Button>
            </CardFooter>
          </Card>
        }
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
