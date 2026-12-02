import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { cn } from "../../lib/cn.js";
import { paletteColors } from "../../lib/palette.js";
import { ColorSwatch, type ColorSwatchColor } from "../color-swatch/index.js";

// Custom fundamental primitive: the Mira registry has no recipe for a stacked bar, and its
// `chart` recipe adds `recharts`. Built with package tokens and the ColorSwatch palette as a
// recorded exception. The consumer owns every label, count, color, and the empty text.

type DistributionBarPart = {
  /** Text shown in the legend and in the accessible name of the bar. */
  label: string;
  /** Size of the part. Negative and non-finite counts count as zero. */
  count: number;
  /** Palette color of the segment and of its legend sample. */
  color: ColorSwatchColor;
};

type DistributionBarProps = Omit<ComponentProps<"div">, "children"> & {
  /** Parts in display order. */
  parts: readonly DistributionBarPart[];
  /** Shown instead of the segments and the legend when the total is zero. */
  emptyText: ReactNode;
  /** Shows the label and count of each part as text. Defaults to `true`. */
  legend?: boolean;
  /** Accessible name of the bar. Defaults to each nonzero part as `label: count`. */
  "aria-label"?: string;
};

const toCount = (count: number) => (Number.isFinite(count) && count > 0 ? count : 0);

function DistributionBar({
  parts,
  emptyText,
  legend = true,
  "aria-label": ariaLabel,
  className,
  ...props
}: DistributionBarProps) {
  const counted = parts.map((part) => ({ ...part, count: toCount(part.count) }));
  const total = counted.reduce((sum, part) => sum + part.count, 0);
  const present = counted.filter((part) => part.count > 0);
  const name = ariaLabel ?? present.map((part) => `${part.label}: ${part.count}`).join(", ");

  return (
    <div
      data-slot="distribution-bar"
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    >
      <div
        data-slot="distribution-bar-track"
        role={total > 0 ? "img" : undefined}
        aria-label={total > 0 ? name : undefined}
        aria-hidden={total > 0 ? undefined : true}
        className="flex h-2 w-full overflow-hidden rounded-md bg-surface-interactive"
      >
        {total > 0 &&
          present.map((part, index) => (
            <span
              key={`${index}-${part.label}`}
              data-slot="distribution-bar-segment"
              data-color={part.color}
              className="h-full shrink-0 bg-(--fd-distribution-color)"
              style={
                {
                  width: `${(part.count / total) * 100}%`,
                  "--fd-distribution-color": paletteColors[part.color],
                } as CSSProperties
              }
            />
          ))}
      </div>
      {total === 0 ? (
        <p data-slot="distribution-bar-empty" className="text-xs/relaxed text-muted-foreground">
          {emptyText}
        </p>
      ) : (
        legend && (
          <ul
            data-slot="distribution-bar-legend"
            className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-xs/relaxed"
          >
            {counted.map((part, index) => (
              <li
                key={`${index}-${part.label}`}
                data-slot="distribution-bar-legend-item"
                className="flex min-w-0 items-center gap-1.5"
              >
                <ColorSwatch color={part.color} />
                <span className="min-w-0 [overflow-wrap:anywhere]">{part.label}</span>
                <span className="text-muted-foreground tabular-nums">{part.count}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

export { DistributionBar };

export type { DistributionBarPart, DistributionBarProps };
