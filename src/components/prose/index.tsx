import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { Slot } from "../../lib/slot.js";

// Custom typography for document content; the Mira registry has no recipe for it. The styles
// live in `styles.css`, scoped to `fd-prose` and `fd-prose-inline`.

type ProseProps = ComponentProps<"div"> & {
  /** Renders the child element, such as `article`, instead of a `div`. */
  asChild?: boolean;
  /** Styles only the links and the code of a sentence, in a `span`. */
  inline?: boolean;
};

/** Styles the plain HTML elements of a document. It does not parse or sanitize content. */
function Prose({ asChild, className, inline = false, ...props }: ProseProps) {
  const Component = asChild ? Slot : inline ? "span" : "div";
  return (
    <Component
      data-slot="prose"
      className={cn(inline ? "fd-prose-inline" : "fd-prose", className)}
      {...props}
    />
  );
}

export { Prose };

export type { ProseProps };
