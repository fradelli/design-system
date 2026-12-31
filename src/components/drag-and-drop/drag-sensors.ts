import {
  KeyboardSensor,
  PointerActivationConstraints,
  PointerSensor,
  type Sensors,
} from "@dnd-kit/dom";

const IGNORED_TARGETS =
  '[data-no-drag],input,select,textarea,[role="checkbox"],[role="dialog"],[role="menu"]';

type DragSource = { element?: Element | undefined };

/**
 * Whether a press on this element must keep its own action instead of starting a drag. Only a control inside the item
 * counts, because the whole list can be inside a dialog.
 */
function keepsOwnPress(target: EventTarget | null, { element }: DragSource) {
  const control = target instanceof Element ? target.closest(IGNORED_TARGETS) : null;
  return control !== null && element?.contains(control) === true;
}

/** A swipe on a touch screen must scroll, so a finger waits before it holds the item. */
function getActivationConstraints(pointerType: string) {
  return pointerType === "touch"
    ? [new PointerActivationConstraints.Delay({ value: 250, tolerance: 5 })]
    : [new PointerActivationConstraints.Distance({ value: 6 })];
}

/** `item` lets a pointer hold the item anywhere, also when it has a handle for the keyboard. */
export type DragPointerArea = "handle" | "item";

function createSensors(pointerArea: DragPointerArea): Sensors {
  return [
    PointerSensor.configure({
      ...(pointerArea === "item"
        ? { activatorElements: (source: DragSource) => [source.element] }
        : {}),
      activationConstraints: (event: PointerEvent) => getActivationConstraints(event.pointerType),
      preventActivation: (event: PointerEvent, source: DragSource) =>
        keepsOwnPress(event.target, source),
    }),
    // Enter keeps the action of the item, such as opening it.
    KeyboardSensor.configure({
      keyboardCodes: {
        start: ["Space"],
        cancel: ["Escape"],
        end: ["Space", "Enter", "Tab"],
        up: ["ArrowUp"],
        down: ["ArrowDown"],
        left: ["ArrowLeft"],
        right: ["ArrowRight"],
      },
    }),
  ];
}

/** One list for each area: the library registers its sensors again when the list changes. */
export const DRAG_SENSORS: Record<DragPointerArea, Sensors> = {
  handle: createSensors("handle"),
  item: createSensors("item"),
};
