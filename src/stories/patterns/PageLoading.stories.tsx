import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { expect, within } from "storybook/test";

import { Avatar, AvatarFallback, AvatarSkeleton } from "../../components/avatar/index.js";
import { Button, ButtonSkeleton } from "../../components/button/index.js";
import {
  Card,
  CardContent,
  CardDescription,
  CardSkeleton,
  CardTitle,
} from "../../components/card/index.js";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemSkeleton,
  ItemTitle,
} from "../../components/item/index.js";
import { BadgeSkeleton, Badge } from "../../components/badge/index.js";
import { TextSkeleton } from "../../components/skeleton/index.js";

const meta = {
  title: "Patterns/Page loading",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const workouts = [
  { letter: "A", name: "Push workout", facts: "6 exercises · 40 min" },
  { letter: "B", name: "Pull workout", facts: "5 exercises · 45 min" },
  { letter: "C", name: "Leg workout", facts: "7 exercises · 50 min" },
];
const exercises = [
  { name: "Bench press", facts: "4 sets of 8 repetitions" },
  { name: "Shoulder press", facts: "3 sets of 10 repetitions" },
  { name: "Push-up", facts: "3 sets of 12 repetitions" },
];

// One layout for both states, so only the content differs.
function PageHeader({ title, facts, action }: Record<"title" | "facts" | "action", ReactNode>) {
  return (
    <header className="flex items-center gap-4" data-part="header">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title}
        {facts}
      </div>
      {action}
    </header>
  );
}

function WorkoutRow({ marker, title, facts }: Record<"marker" | "title" | "facts", ReactNode>) {
  return (
    <div className="flex items-center gap-3">
      {marker}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{facts}</CardDescription>
      </div>
    </div>
  );
}

function LoadedPage() {
  return (
    <section aria-label="Loaded page" className="flex min-w-0 flex-col gap-6">
      <PageHeader
        title={<h2 className="fd-text-section">Strength at home</h2>}
        facts={<p className="fd-text-interface text-muted-foreground">3 workouts</p>}
        action={<Button>Change plan</Button>}
      />
      <ul className="flex flex-col gap-2">
        {workouts.map((workout) => (
          <li key={workout.letter} data-part={`workout ${workout.letter}`}>
            <Card surface="solid" size="sm">
              <WorkoutRow
                marker={
                  <Avatar size="lg">
                    <AvatarFallback>{workout.letter}</AvatarFallback>
                  </Avatar>
                }
                title={workout.name}
                facts={workout.facts}
              />
            </Card>
          </li>
        ))}
      </ul>
      <Card surface="solid" size="sm" data-part="exercises">
        <CardTitle>Next workout</CardTitle>
        <CardContent>
          {exercises.map((exercise) => (
            <Item key={exercise.name}>
              <ItemContent>
                <ItemTitle>{exercise.name}</ItemTitle>
                <ItemDescription>{exercise.facts}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="secondary">Planned</Badge>
              </ItemActions>
            </Item>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}

function LoadingPage() {
  return (
    <section
      aria-label="Loading page"
      aria-busy="true"
      className="relative flex min-w-0 flex-col gap-6"
    >
      {/* The region announces the loading once; the skeletons are silent. */}
      <p role="status" className="sr-only">
        Loading the workouts
      </p>
      <PageHeader
        title={<TextSkeleton className="fd-text-section" />}
        facts={<TextSkeleton className="w-[6em] fd-text-interface" />}
        action={<ButtonSkeleton>Change plan</ButtonSkeleton>}
      />
      <div className="flex flex-col gap-2">
        {workouts.map((workout) => (
          <div key={workout.letter} data-part={`workout ${workout.letter}`}>
            <CardSkeleton surface="solid" size="sm">
              <WorkoutRow
                marker={<AvatarSkeleton size="lg" />}
                title={<TextSkeleton />}
                facts={<TextSkeleton />}
              />
            </CardSkeleton>
          </div>
        ))}
      </div>
      <CardSkeleton surface="solid" size="sm" data-part="exercises">
        <CardTitle>
          <TextSkeleton />
        </CardTitle>
        <CardContent>
          {exercises.map((exercise) => (
            <ItemSkeleton key={exercise.name}>
              <ItemContent>
                <ItemTitle>
                  <TextSkeleton />
                </ItemTitle>
                <ItemDescription>
                  <TextSkeleton />
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <BadgeSkeleton>Planned</BadgeSkeleton>
              </ItemActions>
            </ItemSkeleton>
          ))}
        </CardContent>
      </CardSkeleton>
    </section>
  );
}

export const CardsPage: Story = {
  render: () => (
    <div className="grid items-start gap-10 md:grid-cols-2">
      <LoadingPage />
      <LoadedPage />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const loading = canvas.getByRole("region", { name: "Loading page" });
    const loaded = canvas.getByRole("region", { name: "Loaded page" });
    const box = (page: HTMLElement, part: string) => {
      const rect = page.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect();
      return { top: rect.top - page.getBoundingClientRect().top, height: rect.height };
    };
    for (const part of ["header", "workout A", "workout B", "workout C", "exercises"]) {
      const before = box(loading, part);
      const after = box(loaded, part);
      await expect(Math.abs(before.top - after.top), `${part} moves`).toBeLessThan(0.1);
      await expect(Math.abs(before.height - after.height), `${part} resizes`).toBeLessThan(0.1);
    }
    await expect(within(loading).queryAllByRole("button")).toHaveLength(0);
    await expect(within(loading).getByRole("status")).toHaveTextContent("Loading the workouts");
  },
};
