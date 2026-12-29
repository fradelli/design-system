"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react/X";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import {
  getPressProps,
  modalOverlayClassName,
  ModalPopupContext,
  useModalPopupRef,
  useModalRoot,
} from "../../lib/overlay.js";

export type SheetProps = Readonly<{
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}>;

/** A modal panel at an edge of the screen. A press outside does not close it, so a form in it is not lost. */
export function Sheet({ children, onOpenChange, ...props }: SheetProps) {
  const { popupRef, handleOpenChange } = useModalRoot(onOpenChange);
  return (
    <ModalPopupContext.Provider value={popupRef}>
      <DialogPrimitive.Root {...props} disablePointerDismissal onOpenChange={handleOpenChange}>
        {children}
      </DialogPrimitive.Root>
    </ModalPopupContext.Provider>
  );
}

export function SheetTrigger({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return <DialogPrimitive.Trigger {...props} {...getPressProps(asChild, children, onClick)} />;
}

export function SheetClose({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return <DialogPrimitive.Close {...props} {...getPressProps(asChild, children, onClick)} />;
}

/** Keeps the composition of consumers. `SheetContent` has its own portal. */
export function SheetPortal({ children }: { children: ReactNode }) {
  return children;
}
/** Keeps the composition of consumers. `SheetContent` has its own overlay. */
export function SheetOverlay(_props: ComponentProps<"div">) {
  void _props;
  return null;
}

const sideClasses = {
  top: "inset-x-0 top-0 bottom-auto max-h-[85dvh] w-full max-w-none border-b",
  right: "inset-y-0 right-0 left-auto h-dvh w-3/4 max-w-sm border-l",
  bottom: "inset-x-0 bottom-0 top-auto max-h-[85dvh] w-full max-w-none border-t",
  left: "inset-y-0 left-0 right-auto h-dvh w-3/4 max-w-sm border-r",
} as const;

export type SheetContentProps = ComponentProps<"div"> & {
  side?: keyof typeof sideClasses;
  closeLabel: string;
  showCloseButton?: boolean;
};

export function SheetContent({
  className,
  children,
  side = "right",
  closeLabel,
  showCloseButton = true,
  ref,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="sheet-overlay" className={modalOverlayClassName} />
      <DialogPrimitive.Popup
        ref={useModalPopupRef(ref)}
        data-slot="sheet-content"
        data-side={side}
        data-close-button={showCloseButton || undefined}
        className={cn(
          "fixed z-50 flex max-h-dvh overflow-y-auto flex-col gap-4 border-border bg-surface p-6 text-foreground shadow-lg outline-none",
          sideClasses[side],
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <SheetClose
            aria-label={closeLabel}
            className="fd-focus-managed absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:pointer-events-none"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </SheetClose>
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5", className)} {...props} />
  );
}
export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2", className)}
      {...props}
    />
  );
}
export function SheetTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn("fd-text-card", className)}
      {...props}
    />
  );
}
export function SheetDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
