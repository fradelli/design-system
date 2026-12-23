import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { skeletonFill } from "../../lib/skeleton.js";

export type SkeletonProps = ComponentProps<"div">;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("rounded-md", skeletonFill, className)}
      {...props}
    />
  );
}

export type TextSkeletonProps = Omit<ComponentProps<"span">, "children"> & {
  /** Number of text lines. Defaults to 1. */
  lines?: number;
};

/**
 * Stands in for text. Each line is as tall as one line of the text style it inherits, or of the
 * `fd-text-*` class it receives. `className` sets the width.
 */
export function TextSkeleton({ className, lines = 1, ...props }: TextSkeletonProps) {
  return (
    <span
      data-slot="text-skeleton"
      className={cn("block max-w-full", lines > 1 ? "w-full" : "w-[12em]", className)}
      {...props}
      aria-hidden="true"
    >
      {Array.from({ length: lines }, (_, index) => (
        <span
          key={index}
          data-slot="text-skeleton-line"
          className="flex h-[1lh] items-center not-first:last:w-2/3"
        >
          <span className={cn("h-[0.75em] w-full rounded-sm", skeletonFill)} />
        </span>
      ))}
    </span>
  );
}
