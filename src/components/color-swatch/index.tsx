import type { ComponentProps, CSSProperties } from "react";

import { cn } from "../../lib/cn.js";
import { paletteColors, type PaletteColor } from "../../lib/palette.js";

export type ColorSwatchColor = PaletteColor;
export type ColorSwatchProps = Omit<ComponentProps<"span">, "children" | "color"> & {
  color?: ColorSwatchColor;
};

/** A color sample; decorative beside text, or labeled when used on its own. */
export function ColorSwatch({ color = "neutral", className, style, ...props }: ColorSwatchProps) {
  const labeled = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return (
    <span
      data-slot="color-swatch"
      data-color={color}
      role={labeled ? "img" : undefined}
      aria-hidden={labeled ? undefined : true}
      className={cn("fd-color-swatch", className)}
      style={{ "--fd-swatch-color": paletteColors[color], ...style } as CSSProperties}
      {...props}
    />
  );
}
