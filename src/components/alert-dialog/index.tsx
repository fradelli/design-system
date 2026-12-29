"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useContext, useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import {
  getTriggerProps,
  isFocusPrevented,
  modalBackdropClassName,
  ModalActionsContext,
  ModalClose,
  ModalContext,
  SvgOpenerFocus,
  useModalPopupRef,
  useModalRoot,
  type AutoFocusHandler,
} from "../../lib/overlay.js";

export type AlertDialogProps = Readonly<{
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}>;

export function AlertDialog({ children, onOpenChange, ...props }: AlertDialogProps) {
  const { modal, handleOpenChange } = useModalRoot(onOpenChange && ((open) => onOpenChange(open)));
  return (
    <ModalContext.Provider value={modal}>
      <ModalActionsContext.Provider value={modal.actionsRef}>
        <AlertDialogPrimitive.Root
          {...props}
          actionsRef={modal.actionsRef}
          onOpenChange={handleOpenChange}
        >
          {children}
        </AlertDialogPrimitive.Root>
      </ModalActionsContext.Provider>
    </ModalContext.Provider>
  );
}

export function AlertDialogTrigger({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return (
    <AlertDialogPrimitive.Trigger {...props} {...getTriggerProps(asChild, children, onClick)} />
  );
}

/** Keeps the composition of consumers. `AlertDialogContent` has its own portal. */
export function AlertDialogPortal({ children }: { children: ReactNode }) {
  return children;
}

/** Keeps the composition of consumers. `AlertDialogContent` has its own overlay. */
export function AlertDialogOverlay({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-overlay"
      aria-hidden="true"
      className={cn("sr-only", className)}
      {...props}
    />
  );
}

export type AlertDialogContentProps = ComponentProps<"div"> & {
  onCloseAutoFocus?: AutoFocusHandler;
  onOpenAutoFocus?: AutoFocusHandler;
};

export function AlertDialogContent({
  className,
  children,
  onCloseAutoFocus,
  onOpenAutoFocus,
  ref,
  ...props
}: AlertDialogContentProps) {
  const popupRef = useContext(ModalContext)?.popupRef;
  const openerRef = useRef<Element | null>(null);
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop
        data-slot="alert-dialog-backdrop"
        className={modalBackdropClassName}
      />
      <AlertDialogPrimitive.Popup
        ref={useModalPopupRef(ref)}
        data-slot="alert-dialog-content"
        initialFocus={() => {
          const opener = document.activeElement;
          // A child with `autoFocus` already has the focus.
          openerRef.current = popupRef?.current?.contains(opener) ? null : opener;
          if (isFocusPrevented(onOpenAutoFocus)) return false;
          // The safe action gets the focus first.
          return (
            popupRef?.current?.querySelector<HTMLElement>("[data-alert-dialog-cancel]") ?? true
          );
        }}
        finalFocus={() => {
          // React runs the effects twice in development, so this also runs while the dialog opens.
          if (popupRef?.current?.hasAttribute("data-open")) return true;
          // The handler starts with the focus on the opener, so preventing the default keeps it there.
          const opener = openerRef.current;
          if (onCloseAutoFocus && (opener instanceof HTMLElement || opener instanceof SVGElement))
            opener.focus();
          return !isFocusPrevented(onCloseAutoFocus);
        }}
        className={cn(
          "fixed inset-0 z-50 m-auto grid h-fit gap-4 max-h-[calc(100dvh-2rem)] overflow-y-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-border bg-surface p-6 text-foreground shadow-lg outline-none",
          className,
        )}
        {...props}
      >
        <SvgOpenerFocus />
        {children}
      </AlertDialogPrimitive.Popup>
    </AlertDialogPrimitive.Portal>
  );
}

type AlertDialogCloseProps = ComponentProps<"button"> & { asChild?: boolean };

export function AlertDialogAction(props: AlertDialogCloseProps) {
  return <ModalClose data-alert-dialog-action="true" {...props} />;
}
export function AlertDialogCancel(props: AlertDialogCloseProps) {
  return <ModalClose data-alert-dialog-cancel="true" {...props} />;
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("grid gap-2", className)} {...props} />;
}
export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}
export function AlertDialogTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("fd-text-card", className)}
      {...props}
    />
  );
}
export function AlertDialogDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
