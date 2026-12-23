import type * as React from "react";
import { cn } from "../../lib/cn.js";
import { TextSkeleton } from "../skeleton/index.js";

// Official shadcn/ui Mira recipe (preset b1HwjY1BI0, Base UI registry), with `muted`
// mapped to the package surface tokens.

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-xs", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-border bg-surface-interactive/50 font-medium [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors hover:bg-surface-interactive/50 has-aria-expanded:bg-surface-interactive/50 data-[state=selected]:bg-surface-interactive",
        className,
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className)}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

type TableRowSkeletonProps = React.ComponentProps<"tr"> & {
  /** Number of cells with one line of text. Ignored when the row receives `children`. */
  columns?: number;
};

/** A TableRow whose cells are loading. Keep the real TableHeader above it. */
function TableRowSkeleton({ children, columns = 1, ...props }: TableRowSkeletonProps) {
  return (
    <TableRow data-slot="table-row-skeleton" {...props} aria-hidden="true" inert>
      {children ??
        Array.from({ length: columns }, (_, index) => (
          <TableCell key={index}>
            <TextSkeleton className="w-[6em]" />
          </TableCell>
        ))}
    </TableRow>
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableRowSkeleton,
  TableCell,
  TableCaption,
};

export type { TableRowSkeletonProps };
