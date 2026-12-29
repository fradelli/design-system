import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { assignRef, Slot } from "./slot.js";

export const modalBackdropClassName = "fixed inset-0 isolate z-50 bg-black/70";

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

/** Props of a part that opens an overlay. `preventDefault` in a click handler keeps the overlay as it is. */
export function getTriggerProps(asChild: boolean, children: ReactNode, onClick: PressHandler) {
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

type OpenChangeDetails = { reason: string; event: Event; cancel: () => void };

/** Escape does nothing after `preventDefault` in a key handler of the content. */
export function isEscapePrevented({ reason, event }: OpenChangeDetails) {
  return reason === "escape-key" && event.defaultPrevented;
}

type ModalActions = { close: () => void; unmount: () => void };
type Modal = {
  popupRef: RefObject<HTMLElement | null>;
  actionsRef: RefObject<ModalActions | null>;
};

export const ModalContext = createContext<Modal | null>(null);
/** Only for a modal whose close part is `ModalClose`, so a `Dialog` inside a `Sheet` does not take its place. */
export const ModalActionsContext = createContext<Modal["actionsRef"] | null>(null);

/**
 * Base UI closes every open modal on Escape when they are not nested in the React tree. Only the one on top may
 * close; the others are hidden from assistive technology while it is open.
 */
export function useModalRoot<Details extends OpenChangeDetails>(
  onOpenChange: ((open: boolean, details: Details) => void) | undefined,
) {
  const popupRef = useRef<HTMLElement | null>(null);
  const actionsRef = useRef<ModalActions | null>(null);
  const modal = useMemo(() => ({ popupRef, actionsRef }), []);
  const handleOpenChange = (open: boolean, details: Details) => {
    const isCovered =
      details.reason === "escape-key" && Boolean(popupRef.current?.closest('[aria-hidden="true"]'));
    if (!open && (isCovered || isEscapePrevented(details))) details.cancel();
    else onOpenChange?.(open, details);
  };
  return { modal, handleOpenChange };
}

export function useModalPopupRef(ref: Ref<HTMLDivElement> | undefined) {
  const popupRef = useContext(ModalContext)?.popupRef;
  return useCallback(
    (node: HTMLDivElement | null) => {
      assignRef(popupRef, node);
      assignRef(ref, node);
    },
    [popupRef, ref],
  );
}

/**
 * Base UI gives the focus back only to an HTML element. This also gives it back to a link or another part of a drawing
 * that opened the modal, unless the application moved the focus to another place.
 */
export function SvgOpenerFocus() {
  const openerRef = useRef<Element | null>(null);
  // Before Base UI moves the focus into the modal.
  useLayoutEffect(() => {
    openerRef.current = document.activeElement;
  }, []);
  // After React removes the modal, which leaves the focus on the body.
  useEffect(
    () => () => {
      const opener = openerRef.current;
      if (opener instanceof SVGElement && document.activeElement === document.body) {
        opener.focus({ preventScroll: true });
      }
    },
    [],
  );
  return null;
}

/** Closes the modal around it. With `asChild` it can be a link, which keeps its role. */
export function ModalClose({
  asChild = false,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  const actionsRef = useContext(ModalActionsContext);
  const Component = asChild ? Slot : "button";
  return (
    <Component
      type="button"
      {...props}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) actionsRef?.current?.close();
      }}
    />
  );
}
