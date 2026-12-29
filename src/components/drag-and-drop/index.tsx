"use client";

import { Accessibility, Feedback } from "@dnd-kit/dom";
import { DragDropProvider } from "@dnd-kit/react";
import { useMemo, type ComponentProps } from "react";
import { cn } from "../../lib/cn.js";
import { DRAG_SENSORS, type DragPointerArea } from "./drag-sensors.js";

/** Texts for a screen reader, in the language of the application. */
export type DragMessages = Readonly<{
  /** How to use the keyboard. */
  instructions: string;
  /** Leave the others out when the application announces each place itself. */
  started?: string;
  dropped?: string;
  canceled?: string;
}>;

export type DragProviderProps = Omit<
  ComponentProps<typeof DragDropProvider>,
  "sensors" | "plugins" | "manager"
> & {
  messages: DragMessages;
  pointerArea?: DragPointerArea;
  /** `none` is for an application that moves the item itself while a person uses the keyboard. */
  keyboardFeedback?: "default" | "none";
};

type EndEvent = { canceled: boolean };

/** Gives every drag of the products the same gestures. The application decides what a drop does. */
export function DragProvider({
  messages: { instructions, started, dropped, canceled },
  pointerArea = "handle",
  keyboardFeedback = "default",
  ...props
}: DragProviderProps) {
  // The library registers a plugin again when its descriptor changes.
  const plugins = useMemo(() => {
    const accessibility = Accessibility.configure({
      screenReaderInstructions: { draggable: instructions },
      announcements: {
        dragstart: () => started,
        dragend: (event: EndEvent) => (event.canceled ? canceled : dropped),
      },
    });
    const feedback = Feedback.configure({
      feedback: (_source, manager) =>
        keyboardFeedback === "none" && manager.dragOperation.activatorEvent instanceof KeyboardEvent
          ? "none"
          : "default",
    });
    return [accessibility, feedback];
  }, [instructions, started, dropped, canceled, keyboardFeedback]);

  return (
    <DragDropProvider
      {...props}
      sensors={DRAG_SENSORS[pointerArea]}
      plugins={(defaults) => [
        ...defaults.filter((plugin) => plugin !== Accessibility && plugin !== Feedback),
        ...plugins,
      ]}
    />
  );
}

/** Time and curve of the items that make room. The library skips it for a person who prefers less motion. */
export const DRAG_TRANSITION = { duration: 250, easing: "cubic-bezier(0.25, 1, 0.5, 1)" } as const;

/**
 * Classes of an item that a person can drag. `data-held="pointer"` turns it into an outline of the place, and
 * `data-held="keyboard"` marks it where it is. A child with `visible` stays readable in the outline.
 */
export const dragItemClassName =
  "cursor-grab [-webkit-touch-callout:none] data-[held=keyboard]:ring-2 data-[held=keyboard]:ring-focus-ring data-[held=pointer]:border-dashed data-[held=pointer]:border-primary data-[held=pointer]:*:invisible";

/** Classes of a list with a border that receives items. `data-target="true"` marks it. */
export const dropTargetClassName = "transition-colors data-[target=true]:border-primary";

/** The copy that follows the pointer. A screen reader reads the item, not the copy. */
export function DragCopy({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drag-copy"
      aria-hidden="true"
      className={cn("cursor-grabbing rounded-md bg-surface shadow-lg", className)}
      {...props}
    />
  );
}

export type { DragPointerArea };
