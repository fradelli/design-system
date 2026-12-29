"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import {
  createContext,
  useContext,
  useId,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.js";
import { assignRef } from "../../lib/slot.js";
import {
  getTriggerProps,
  isEscapePrevented,
  isFocusPrevented,
  type AutoFocusHandler,
} from "../../lib/overlay.js";

const PopoverTriggerIdContext = createContext<string | undefined>(undefined);

export type PopoverRootProps = Readonly<{
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}>;
function Root({ children, onOpenChange, ...props }: PopoverRootProps) {
  return (
    <PopoverTriggerIdContext.Provider value={useId()}>
      <PopoverPrimitive.Root
        {...props}
        onOpenChange={(open, details) => {
          if (!open && isEscapePrevented(details)) details.cancel();
          else onOpenChange?.(open);
        }}
      >
        {children}
      </PopoverPrimitive.Root>
    </PopoverTriggerIdContext.Provider>
  );
}

function Trigger({
  asChild = false,
  children,
  onClick,
  ...props
}: ComponentProps<"button"> & { asChild?: boolean }) {
  return (
    <PopoverPrimitive.Trigger
      id={useContext(PopoverTriggerIdContext)}
      {...props}
      {...getTriggerProps(asChild, children, onClick)}
    />
  );
}

export type PopoverContentProps = Omit<ComponentProps<"div">, "role"> & {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  collisionPadding?: number;
  onOpenAutoFocus?: AutoFocusHandler;
  onCloseAutoFocus?: AutoFocusHandler;
};

function Content({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  collisionPadding = 8,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ref,
  ...props
}: PopoverContentProps) {
  const triggerId = useContext(PopoverTriggerIdContext);
  const popupRef = useRef<HTMLDivElement | null>(null);
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          ref={(node) => {
            popupRef.current = node;
            assignRef(ref, node);
          }}
          data-slot="popover-content"
          aria-labelledby={triggerId}
          initialFocus={() => !isFocusPrevented(onOpenAutoFocus)}
          // React runs the effects twice in development, so this also runs while the popover opens.
          finalFocus={() =>
            popupRef.current?.hasAttribute("data-open") || !isFocusPrevented(onCloseAutoFocus)
          }
          className={cn(
            "max-h-(--available-height) max-w-(--available-width) min-w-0 overflow-y-auto break-words rounded-xl border border-border bg-surface p-4 text-sm leading-5 text-foreground shadow-md outline-none",
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function Portal({ children }: { children: ReactNode }) {
  return children;
}

export const Popover = { Root, Trigger, Content, Portal };
export {
  Root as PopoverRoot,
  Trigger as PopoverTrigger,
  Content as PopoverContent,
  Portal as PopoverPortal,
};
