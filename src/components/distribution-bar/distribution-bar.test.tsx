// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { DistributionBar, type DistributionBarPart } from "./index.js";

afterEach(cleanup);

const parts: DistributionBarPart[] = [
  { label: "Apples", count: 3, color: "green" },
  { label: "Pears", count: 1, color: "yellow" },
  { label: "Plums", count: 0, color: "purple" },
];

const segments = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-slot="distribution-bar-segment"]'));

describe("DistributionBar", () => {
  it("sizes each segment by its share of the total and skips zero parts", () => {
    const { container } = render(<DistributionBar parts={parts} emptyText="Nothing yet" />);

    const [first, second, ...rest] = segments(container);
    expect(rest).toHaveLength(0);
    expect(first?.style.width).toBe("75%");
    expect(second?.style.width).toBe("25%");
  });

  it("uses the palette color that the consumer supplies", () => {
    const { container } = render(<DistributionBar parts={parts} emptyText="Nothing yet" />);

    const [first, second] = segments(container);
    expect(first).toHaveAttribute("data-color", "green");
    expect(first?.style.getPropertyValue("--fd-distribution-color")).toBe(
      "var(--fd-color-category-green-solid)",
    );
    expect(second).toHaveAttribute("data-color", "yellow");
    expect(second?.style.getPropertyValue("--fd-distribution-color")).toBe(
      "var(--fd-color-category-yellow-solid)",
    );
    const swatches = container.querySelectorAll('[data-slot="color-swatch"]');
    expect(Array.from(swatches, (swatch) => swatch.getAttribute("data-color"))).toEqual([
      "green",
      "yellow",
      "purple",
    ]);
  });

  it("shows the label and count of every part as text in the legend", () => {
    render(<DistributionBar parts={parts} emptyText="Nothing yet" />);

    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual(["Apples3", "Pears1", "Plums0"]);
  });

  it("names the bar with each nonzero count so it is readable without color", () => {
    render(<DistributionBar parts={parts} emptyText="Nothing yet" legend={false} />);

    expect(screen.getByRole("img", { name: "Apples: 3, Pears: 1" })).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("accepts the consumer's accessible name", () => {
    render(<DistributionBar parts={parts} emptyText="Nothing yet" aria-label="3 of 4 picked" />);

    expect(screen.getByRole("img", { name: "3 of 4 picked" })).toBeInTheDocument();
  });

  it.each([
    ["all parts are zero", parts.map((part) => ({ ...part, count: 0 }))],
    ["there are no parts", []],
    [
      "counts are negative or not finite",
      [
        { label: "Apples", count: -2, color: "green" },
        { label: "Pears", count: Number.NaN, color: "yellow" },
        { label: "Plums", count: Number.POSITIVE_INFINITY, color: "purple" },
      ] satisfies DistributionBarPart[],
    ],
  ])("shows the consumer's empty text when %s", (_case, emptyParts) => {
    const { container } = render(<DistributionBar parts={emptyParts} emptyText="Nothing yet" />);

    expect(screen.getByText("Nothing yet")).toHaveAttribute("data-slot", "distribution-bar-empty");
    expect(segments(container)).toHaveLength(0);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/u);
  });

  it("treats negative and non-finite counts as zero beside valid ones", () => {
    const { container } = render(
      <DistributionBar
        parts={[
          { label: "Apples", count: 2, color: "green" },
          { label: "Pears", count: -1, color: "yellow" },
          { label: "Plums", count: Number.NaN, color: "purple" },
        ]}
        emptyText="Nothing yet"
      />,
    );

    expect(segments(container).map((segment) => segment.style.width)).toEqual(["100%"]);
    expect(screen.getByRole("img", { name: "Apples: 2" })).toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/u);
  });
});
