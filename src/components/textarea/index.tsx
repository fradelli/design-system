import type * as React from "react";

import { cn } from "../../lib/cn.js";

// Official shadcn/ui Mira recipe (preset b1HwjY1BI0, Base UI registry). Colors are mapped to
// the package tokens: `ring` to `focus-ring`, `destructive` to `status-destructive`.

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "fd-focus-managed flex field-sizing-content min-h-16 w-full resize-none rounded-md border border-input bg-input/20 px-2 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-focus-ring focus-visible:ring-2 focus-visible:ring-focus-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-status-destructive aria-invalid:ring-2 aria-invalid:ring-status-destructive/20 md:text-xs/relaxed dark:bg-input/30 dark:aria-invalid:border-status-destructive/50 dark:aria-invalid:ring-status-destructive/40",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };

export type TextareaProps = React.ComponentProps<"textarea">;
