import type { ReactNode } from "react";
import { expect } from "storybook/test";

/** Shows a skeleton beside its loaded component, in columns of the same width. */
export function Comparison({ children }: { children: ReactNode }) {
  return (
    <div className="grid max-w-3xl gap-6">
      <div className="grid grid-cols-2 gap-6 fd-text-label text-muted-foreground">
        <span>Loading</span>
        <span>Loaded</span>
      </div>
      {children}
    </div>
  );
}

type PairProps = {
  name: string;
  loading: ReactNode;
  loaded: ReactNode;
  /** Set when both sides have the same known width, not only the same height. */
  sameWidth?: boolean;
};

export function Pair({ name, loading, loaded, sameWidth = false }: PairProps) {
  return (
    <div className="grid gap-2" data-pair={name} data-same-width={sameWidth}>
      <span className="text-xs text-muted-foreground">{name}</span>
      <div className="grid grid-cols-2 items-start gap-6">
        <div className="min-w-0">{loading}</div>
        <div className="min-w-0">{loaded}</div>
      </div>
    </div>
  );
}

/** Measures every pair on the page. */
export async function expectSameSize(canvasElement: HTMLElement) {
  await document.fonts.ready;
  const pairs = Array.from(canvasElement.querySelectorAll<HTMLElement>("[data-pair]"));
  await expect(pairs.length).toBeGreaterThan(0);
  for (const pair of pairs) {
    const [loading, loaded] = Array.from(pair.lastElementChild!.children).map((side) =>
      side.firstElementChild!.getBoundingClientRect(),
    );
    const name = pair.dataset.pair;
    await expect(loaded!.height, `${name} is empty`).toBeGreaterThan(0);
    await expect(
      Math.abs(loading!.height - loaded!.height),
      `${name}: loading ${loading!.height}px, loaded ${loaded!.height}px high`,
    ).toBeLessThan(0.1);
    if (pair.dataset.sameWidth === "true") {
      await expect(
        Math.abs(loading!.width - loaded!.width),
        `${name}: loading ${loading!.width}px, loaded ${loaded!.width}px wide`,
      ).toBeLessThan(0.1);
    }
  }
}
