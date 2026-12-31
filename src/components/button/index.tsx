import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { buttonFill } from "../../lib/button-fill.js";
import { cn } from "../../lib/cn.js";
import { skeletonFill } from "../../lib/skeleton.js";
import { Slot } from "../../lib/slot.js";

/**
 * With a finger, an icon button answers in 44 x 44 px (`before`). The visible box of every button is one level
 * above (`after`), so the area of a neighbor never covers it. `:where` lets the position and the level of a `className` win.
 */
const touchArea =
  "pointer-coarse:before:absolute pointer-coarse:before:top-1/2 pointer-coarse:before:left-1/2 pointer-coarse:before:size-11 pointer-coarse:before:-translate-1/2 pointer-coarse:before:content-['']";
const touchBox =
  "pointer-coarse:[:where(&)]:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-px pointer-coarse:after:z-1 pointer-coarse:after:content-['']";
/**
 * `translate` and `opacity` keep `after` inside the button, so a pressed or disabled button goes up as a whole.
 * `translate` also has no transition: a second quick press must find the button at its level.
 */
const touchStates =
  "pointer-coarse:[--fd-button-transition:color,background-color,border-color,box-shadow,opacity] pointer-coarse:[:where(&:active,&:disabled)]:z-1 pointer-coarse:disabled:after:pointer-events-auto";

const buttonVariants = cva(
  [
    "fd-focus-managed group/button cursor-default inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-xs/relaxed font-medium whitespace-nowrap transition-[var(--fd-button-transition,all)] outline-none select-none focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-status-destructive aria-invalid:ring-2 aria-invalid:ring-status-destructive/20 dark:aria-invalid:border-status-destructive/50 dark:aria-invalid:ring-status-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    touchBox,
    touchStates,
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border hover:bg-input/50 hover:text-foreground aria-expanded:bg-surface-interactive aria-expanded:text-foreground dark:bg-input/30",
        secondary:
          "bg-surface-interactive text-foreground hover:bg-[color-mix(in_oklch,var(--fd-color-surface-interactive),var(--fd-color-foreground)_5%)] aria-expanded:bg-surface-interactive aria-expanded:text-foreground",
        ghost:
          "hover:bg-surface-interactive hover:text-foreground aria-expanded:bg-surface-interactive aria-expanded:text-foreground dark:hover:bg-surface-interactive/50",
        destructive:
          "bg-status-destructive/10 text-status-destructive hover:bg-status-destructive/20 [--fd-ring-color:var(--fd-color-status-destructive-solid)] dark:bg-status-destructive/20 dark:hover:bg-status-destructive/30",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-7 gap-1 px-2 text-xs/relaxed has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        xs: "h-5 gap-1 rounded-sm px-2 text-[0.625rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-2.5",
        sm: "h-6 gap-1 px-2 text-xs/relaxed has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        lg: "h-8 gap-1 px-2.5 text-xs/relaxed has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-4",
        icon: ["size-7 [&_svg:not([class*='size-'])]:size-3.5", touchArea],
        "icon-xs": ["size-5 rounded-sm [&_svg:not([class*='size-'])]:size-2.5", touchArea],
        "icon-sm": ["size-6 [&_svg:not([class*='size-'])]:size-3", touchArea],
        "icon-lg": ["size-8 [&_svg:not([class*='size-'])]:size-4", touchArea],
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    tone?: "neutral" | "navigation" | "general" | "start" | "warm" | "cool" | "danger";
    asChild?: boolean;
  };

function getToneClassName(tone: ButtonProps["tone"], variant: ButtonProps["variant"]) {
  if (!tone) return undefined;
  if (variant !== "ghost") {
    return cn(buttonFill, variant === "link" && "underline-offset-4 hover:underline");
  }
  return cn(
    buttonFill,
    "border-transparent bg-transparent text-foreground hover:text-(color:--fd-button-text)",
    tone === "danger" && "text-(color:--fd-button-fill)",
  );
}

export function Button({ className, variant, size, tone, asChild, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      data-slot="button"
      data-fd-tone={tone}
      data-fd-variant={variant}
      className={cn(
        buttonVariants({ variant: tone ? null : variant, size }),
        getToneClassName(tone, variant),
        className,
      )}
      {...props}
    />
  );
}

export type ButtonSkeletonProps = ComponentProps<"span"> &
  Pick<VariantProps<typeof buttonVariants>, "size">;

/** Stands in for a Button. Pass the known label as `children` to match its exact width. */
export function ButtonSkeleton({ className, size, children, ...props }: ButtonSkeletonProps) {
  return (
    <span
      data-slot="button-skeleton"
      className={cn(
        buttonVariants({ size }),
        skeletonFill,
        "text-transparent *:invisible",
        !children && !size?.startsWith("icon") && "w-20",
        className,
      )}
      {...props}
      aria-hidden="true"
      inert
    >
      {children || "\u00a0"}
    </span>
  );
}

export { buttonVariants };
