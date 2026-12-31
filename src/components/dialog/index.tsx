"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "../../lib/cn.js";
import { ModalContext, SvgOpenerFocus, useModalPopupRef, useModalRoot } from "../../lib/overlay.js";

import { Button } from "../button/index.js";
import { XIcon } from "lucide-react";

function Dialog({ onOpenChange, ...props }: DialogPrimitive.Root.Props) {
  const { modal, handleOpenChange } = useModalRoot(onOpenChange);
  return (
    <ModalContext.Provider value={modal}>
      <DialogPrimitive.Root data-slot="dialog" {...props} onOpenChange={handleOpenChange} />
    </ModalContext.Provider>
  );
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={(state) =>
        cn(
          "fixed inset-0 isolate z-50 bg-black/80 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type DialogContentProps = DialogPrimitive.Popup.Props &
  (
    | {
        /** Renders the corner close button. Defaults to `true`. */
        showCloseButton?: true;
        /** Accessible name of the close button, supplied in the application's language. */
        closeLabel: string;
      }
    | { showCloseButton: false; closeLabel?: string }
  );

function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel,
  ref,
  ...props
}: DialogContentProps) {
  const popupRef = useModalPopupRef(ref);
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        ref={popupRef}
        data-slot="dialog-content"
        className={(state) =>
          cn(
            "fd-dialog fixed z-50 grid gap-4 bg-surface-elevated text-xs/relaxed text-foreground ring-1 ring-foreground/10 duration-100 outline-none data-open:fade-in-0 data-open:zoom-in-95 data-closed:fade-out-0 data-closed:zoom-out-95 min-[48rem]:data-open:animate-in min-[48rem]:data-closed:animate-out",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        <SvgOpenerFocus />
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            // The touch area moves 2 px inwards. Past the edge, the dialog would clip it and scroll sideways.
            render={
              <Button
                variant="ghost"
                className="absolute top-2 right-2 pointer-coarse:before:top-[calc(50%+2px)] pointer-coarse:before:left-[calc(50%-2px)]"
                size="icon-sm"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1", className)} {...props} />
  );
}

type DialogFooterProps = React.ComponentProps<"div"> &
  (
    | {
        /** Renders a visible close button after the footer actions. */
        showCloseButton: true;
        /** Visible text of the close button, supplied in the application's language. */
        closeLabel: string;
      }
    | { showCloseButton?: false; closeLabel?: string }
  );

function DialogFooter({
  className,
  showCloseButton = false,
  closeLabel,
  children,
  ...props
}: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          {closeLabel}
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={(state) =>
        cn(
          "font-heading text-sm font-medium",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={(state) =>
        cn(
          "text-xs/relaxed text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
export type { DialogContentProps, DialogFooterProps };
