/** Fill and motion shared by every skeleton. Sizes always come from the component recipe. */
export const skeletonFill =
  // A surface close to the default fill sets `--fd-skeleton-fill` on its own recipe.
  "animate-pulse bg-(--fd-skeleton-fill,var(--fd-color-surface-interactive)) motion-reduce:animate-none";
