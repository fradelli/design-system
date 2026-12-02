import { Loader2Icon } from "lucide-react";
import type * as React from "react";

import { cn } from "../../lib/cn.js";

// Official shadcn/ui Mira recipe (preset b1HwjY1BI0, Base UI registry). The consumer names
// the status: `aria-label` is required instead of the recipe's English "Loading". The
// rotation stops with reduced motion through `motion-reduce:animate-none`.

type SpinnerProps = React.ComponentProps<"svg"> & {
  "aria-label": string;
};

function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  );
}

export { Spinner };

export type { SpinnerProps };
