import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Avatar, AvatarFallback, AvatarSkeleton } from "../../../components/avatar/index.js";
import { Button, ButtonSkeleton } from "../../../components/button/index.js";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemSkeleton,
  ItemTitle,
} from "../../../components/item/index.js";
import { TextSkeleton } from "../../../components/skeleton/index.js";
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/Item",
  component: ItemSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof ItemSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      {(["default", "outline", "muted"] as const).flatMap((variant) =>
        (["default", "sm", "xs"] as const).map((size) => (
          <Pair
            key={`${variant}-${size}`}
            name={`${variant} / ${size}`}
            sameWidth
            loading={<ItemSkeleton variant={variant} size={size} />}
            loaded={
              <Item variant={variant} size={size}>
                <ItemContent>
                  <ItemTitle>Bench press</ItemTitle>
                  <ItemDescription>4 sets of 8 repetitions</ItemDescription>
                </ItemContent>
              </Item>
            }
          />
        )),
      )}
      <Pair
        name="own content"
        sameWidth
        loading={
          <ItemSkeleton variant="outline">
            <ItemMedia>
              <AvatarSkeleton />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                <TextSkeleton />
              </ItemTitle>
            </ItemContent>
            <ItemActions>
              <ButtonSkeleton size="sm">Open</ButtonSkeleton>
            </ItemActions>
          </ItemSkeleton>
        }
        loaded={
          <Item variant="outline">
            <ItemMedia>
              <Avatar>
                <AvatarFallback>LF</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Bench press</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Button size="sm">Open</Button>
            </ItemActions>
          </Item>
        }
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => {
    await expectSameSize(canvasElement);
    const fill = (variant: string) =>
      getComputedStyle(canvasElement.querySelector(`[data-variant="${variant}"] .animate-pulse`)!)
        .backgroundColor;
    // The muted surface is too close to the default fill, so its skeletons use the border color.
    await expect(fill("outline")).toBe("rgb(36, 36, 40)");
    await expect(fill("muted")).toBe("rgb(43, 43, 48)");
  },
};
