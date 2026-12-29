import {
  createContext,
  useCallback,
  useContext,
  useRef,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { assignRef } from "./slot.js";

export const modalOverlayClassName =
  "fixed inset-0 isolate z-50 bg-black/80 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0";

export type AutoFocusHandler = (event: { preventDefault: () => void }) => void;

/** Returns whether the handler prevented the default focus. */
export function isFocusPrevented(handler: AutoFocusHandler | undefined) {
  let isPrevented = false;
  handler?.({
    preventDefault: () => {
      isPrevented = true;
    },
  });
  return isPrevented;
}

type PressHandler = ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;

/** Props of a part that opens or closes an overlay. `preventDefault` in a click handler keeps the overlay as it is. */
export function getPressProps(asChild: boolean, children: ReactNode, onClick: PressHandler) {
  return {
    ...(asChild ? { render: children as ReactElement } : { children }),
    onClick: (
      event: MouseEvent<HTMLButtonElement> & { preventBaseUIHandler?: (() => void) | undefined },
    ) => {
      onClick?.(event);
      if (event.defaultPrevented) event.preventBaseUIHandler?.();
    },
  };
}

type OpenChangeDetails = { reason: string; cancel: () => void };

export const ModalPopupContext = createContext<RefObject<HTMLElement | null> | null>(null);

/**
 * Base UI closes every open modal on Escape when they are not nested in the React tree. Only the one on top may
 * close; the others are hidden from assistive technology while it is open.
 */
export function useModalRoot(onOpenChange: ((open: boolean) => void) | undefined) {
  const popupRef = useRef<HTMLElement | null>(null);
  const handleOpenChange = (open: boolean, details: OpenChangeDetails) => {
    if (
      !open &&
      details.reason === "escape-key" &&
      popupRef.current?.closest('[aria-hidden="true"]')
    ) {
      details.cancel();
      return;
    }
    onOpenChange?.(open);
  };
  return { popupRef, handleOpenChange };
}

export function useModalPopupRef(ref: Ref<HTMLDivElement> | undefined) {
  const popupRef = useContext(ModalPopupContext);
  return useCallback(
    (node: HTMLDivElement | null) => {
      assignRef(popupRef ?? undefined, node);
      assignRef(ref, node);
    },
    [popupRef, ref],
  );
}
