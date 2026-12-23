"use client";
import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "../../lib/cn.js";
import { TextSkeleton } from "../skeleton/index.js";

// Shared by Input and InputSkeleton.
const inputStyles =
  "fd-focus-managed h-7 w-full min-w-0 rounded-md border border-input bg-input/20 px-2 py-0.5 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs/relaxed file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-status-destructive aria-invalid:ring-2 aria-invalid:ring-status-destructive/20 md:text-xs/relaxed dark:bg-input/30 dark:aria-invalid:border-status-destructive/50 dark:aria-invalid:ring-status-destructive/40";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputStyles, className)}
      {...props}
    />
  );
}

type InputSkeletonProps = Omit<React.ComponentProps<"span">, "children">;

/** An Input whose value is loading: real surface and border, with a skeleton as the value. */
function InputSkeleton({ className, ...props }: InputSkeletonProps) {
  return (
    <span
      data-slot="input-skeleton"
      className={cn(inputStyles, "flex items-center", className)}
      {...props}
      aria-hidden="true"
    >
      <TextSkeleton />
    </span>
  );
}

export { Input, InputSkeleton };

export type { InputSkeletonProps };

export type InputProps = React.ComponentProps<"input">;
