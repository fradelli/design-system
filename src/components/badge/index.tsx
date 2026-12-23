import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { skeletonFill } from "../../lib/skeleton.js";
import { Slot } from "../../lib/slot.js";

const badgeVariants = cva(
  "fd-focus-managed inline-flex h-fit max-w-full w-fit self-center items-center justify-center gap-1 rounded-full border px-2 py-0.5 text-xs leading-4 font-medium whitespace-normal break-words transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-border bg-surface-interactive text-foreground",
        success: "border-status-success-border bg-status-success-subtle text-foreground",
        warning: "border-status-warning-border bg-status-warning-subtle text-foreground",
        info: "border-status-info-border bg-status-info-subtle text-foreground",
        destructive:
          "border-status-destructive-border bg-status-destructive-subtle text-foreground",
        lilac: "border-category-lilac-border bg-category-lilac-subtle text-foreground",
        outline: "border-border text-foreground",
        ghost: "border-transparent text-foreground hover:bg-surface-interactive",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean };

export function Badge({ className, variant, asChild, ...props }: BadgeProps) {
  const Component = asChild ? Slot : "span";
  return (
    <Component data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export type BadgeSkeletonProps = ComponentProps<"span">;

/** Stands in for a Badge or StatusBadge. Pass a known label as `children` to match its width. */
export function BadgeSkeleton({ className, children, ...props }: BadgeSkeletonProps) {
  return (
    <span
      data-slot="badge-skeleton"
      className={cn(
        badgeVariants(),
        skeletonFill,
        "text-transparent *:invisible",
        !children && "w-16",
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

export { badgeVariants };
