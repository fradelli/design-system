"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useContext, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import {
  getPressProps,
  isFocusPrevented,
  modalOverlayClassName,
  ModalPopupContext,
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
  const { popupRef, handleOpenChange } = useModalRoot(onOpenChange);
  return (
    <ModalPopupContext.Provider value={popupRef}>
      <AlertDialogPrimitive.Root {...props} onOpenChange={handleOpenChange}>
        {children}
      </AlertDialogPrimitive.Root>
    </ModalPopupContext.Provider>
  );
}

export function AlertDialogTrigger({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return <AlertDialogPrimitive.Trigger {...props} {...getPressProps(asChild, children, onClick)} />;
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
  onCloseAutoFocus,
  onOpenAutoFocus,
  ref,
  ...props
}: AlertDialogContentProps) {
  const popup = useContext(ModalPopupContext);
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop
        data-slot="alert-dialog-backdrop"
        className={modalOverlayClassName}
      />
      <AlertDialogPrimitive.Popup
        ref={useModalPopupRef(ref)}
        data-slot="alert-dialog-content"
        // The safe action gets the focus first.
        initialFocus={() =>
          !isFocusPrevented(onOpenAutoFocus) &&
          (popup?.current?.querySelector<HTMLElement>("[data-alert-dialog-cancel]") ?? true)
        }
        finalFocus={() => !isFocusPrevented(onCloseAutoFocus)}
        className={cn(
          "fixed inset-0 z-50 m-auto grid h-fit gap-4 max-h-[calc(100dvh-2rem)] overflow-y-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-border bg-surface p-6 text-foreground shadow-lg outline-none",
          className,
        )}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
}

export function AlertDialogAction({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return (
    <AlertDialogPrimitive.Close
      data-alert-dialog-action="true"
      {...props}
      {...getPressProps(asChild, children, onClick)}
    />
  );
}
export function AlertDialogCancel({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return (
    <AlertDialogPrimitive.Close
      data-alert-dialog-cancel="true"
      {...props}
      {...getPressProps(asChild, children, onClick)}
    />
  );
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
