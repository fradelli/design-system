import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import type * as React from "react";

import { cn } from "../../lib/cn.js";
import { Button } from "../button/index.js";

// Official shadcn/ui Mira recipe (preset b1HwjY1BI0, Base UI registry). The package Button
// has no Base UI `render` prop, so PaginationLink renders it with `asChild` around the
// anchor. The consumer owns every label: Pagination requires `aria-label`,
// PaginationPrevious and PaginationNext require `text` and `aria-label`, and
// PaginationEllipsis requires `label`, replacing the recipe's English defaults.
// `cn-rtl-flip` is written as `rtl:rotate-180`.

type PaginationProps = React.ComponentProps<"nav"> & {
  "aria-label": string;
};

function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">;

function PaginationLink({ className, isActive, size = "icon", ...props }: PaginationLinkProps) {
  return (
    <Button variant={isActive ? "outline" : "ghost"} size={size} className={cn(className)} asChild>
      <a
        aria-current={isActive ? "page" : undefined}
        data-slot="pagination-link"
        data-active={isActive}
        {...props}
      />
    </Button>
  );
}

type PaginationDirectionProps = PaginationLinkProps & {
  /** Visible text, shown from the `sm` breakpoint. */
  text: React.ReactNode;
  /** Accessible name, read at every width. */
  "aria-label": string;
};

function PaginationPrevious({ className, text, ...props }: PaginationDirectionProps) {
  return (
    <PaginationLink size="default" className={cn("pl-2!", className)} {...props}>
      <ChevronLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({ className, text, ...props }: PaginationDirectionProps) {
  return (
    <PaginationLink size="default" className={cn("pr-2!", className)} {...props}>
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" className="rtl:rotate-180" />
    </PaginationLink>
  );
}

type PaginationEllipsisProps = React.ComponentProps<"span"> & {
  /** Text read by assistive technology for the skipped pages. */
  label: string;
};

function PaginationEllipsis({ className, label, ...props }: PaginationEllipsisProps) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-7 items-center justify-center [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};

export type {
  PaginationDirectionProps,
  PaginationEllipsisProps,
  PaginationLinkProps,
  PaginationProps,
};
