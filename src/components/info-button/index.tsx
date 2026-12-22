"use client";

import { InfoIcon } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { Button, type ButtonProps } from "../button/index.js";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type TooltipContentProps,
} from "../tooltip/index.js";

// Custom composition of Button and Tooltip, not a Mira recipe. The consumer owns the
// accessible name and the text.

type InfoButtonProps = Omit<
  ButtonProps,
  "aria-describedby" | "aria-label" | "asChild" | "children"
> &
  Pick<TooltipContentProps, "align" | "side" | "surface"> & {
    /** Accessible name of the button, for example "About this page". */
    "aria-label": string;
    /** Help text shown in the tooltip and announced as the button description. */
    children: ReactNode;
  };

function InfoButton({
  align,
  children,
  onClick,
  side,
  size = "icon-xs",
  surface,
  variant = "ghost",
  ...props
}: InfoButtonProps) {
  const descriptionId = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Tooltip open={open} onOpenChange={setOpen}>
        {/* A tooltip opens on hover and keyboard focus only; the press opens it on touch. */}
        <TooltipTrigger
          closeOnClick={false}
          render={
            <Button
              {...props}
              type="button"
              size={size}
              variant={variant}
              aria-describedby={descriptionId}
              onClick={(event) => {
                onClick?.(event);
                if (!event.defaultPrevented) setOpen(true);
              }}
            />
          }
          data-slot="info-button"
        >
          <InfoIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent
          align={align}
          side={side}
          surface={surface}
          className="max-w-[min(20rem,calc(100vw-1rem))]"
        >
          {/* One inline run, so inline elements stay inside the sentence. */}
          <span className="min-w-0 wrap-anywhere">{children}</span>
        </TooltipContent>
      </Tooltip>
      {/* Always in the page, so the description exists while the tooltip is closed. */}
      <span id={descriptionId} hidden>
        {children}
      </span>
    </>
  );
}

export { InfoButton };

export type { InfoButtonProps };
