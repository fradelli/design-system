/**
 * @vitest-environment jsdom
 */
import "@testing-library/jest-dom/vitest";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AvatarSkeleton } from "../avatar/index.js";
import { BadgeSkeleton } from "../badge/index.js";
import { ButtonSkeleton } from "../button/index.js";
import { CardSkeleton } from "../card/index.js";
import { InputSkeleton } from "../input/index.js";
import { ItemSkeleton } from "../item/index.js";
import { Table, TableBody, TableCell, TableRowSkeleton } from "../table/index.js";
import { Skeleton, TextSkeleton } from "./index.js";

afterEach(cleanup);

const skeletons = {
  Skeleton: <Skeleton />,
  TextSkeleton: <TextSkeleton lines={2} />,
  ButtonSkeleton: <ButtonSkeleton />,
  BadgeSkeleton: <BadgeSkeleton />,
  AvatarSkeleton: <AvatarSkeleton />,
  CardSkeleton: <CardSkeleton />,
  ItemSkeleton: <ItemSkeleton />,
  InputSkeleton: <InputSkeleton />,
};

describe("component skeletons", () => {
  it.each(Object.entries(skeletons))("%s is silent and respects reduced motion", (_, skeleton) => {
    const { container } = render(skeleton);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    const pulsing = container.querySelectorAll(".animate-pulse");
    expect(pulsing.length).toBeGreaterThan(0);
    for (const element of pulsing) expect(element).toHaveClass("motion-reduce:animate-none");
  });

  it.each([
    ["ButtonSkeleton", <ButtonSkeleton key="button" children={<a href="#x">Open</a>} />],
    ["BadgeSkeleton", <BadgeSkeleton key="badge" children={<a href="#x">Open</a>} />],
    ["CardSkeleton", <CardSkeleton key="card" children={<a href="#x">Open</a>} />],
    ["ItemSkeleton", <ItemSkeleton key="item" children={<a href="#x">Open</a>} />],
  ])("%s keeps its children out of the focus order", (_, skeleton) => {
    const { container } = render(skeleton);
    expect(container.firstElementChild).toHaveAttribute("inert");
  });

  it("passes the size and layout props to the component recipe", () => {
    const { container } = render(
      <>
        <ButtonSkeleton size="lg" />
        <CardSkeleton size="sm" surface="solid" />
        <ItemSkeleton size="xs" variant="outline" />
        <AvatarSkeleton size="lg" />
      </>,
    );
    const [button, card, item, avatar] = Array.from(container.children);
    expect(button).toHaveClass("h-8", "text-transparent");
    expect(button).not.toHaveClass("bg-primary");
    expect(card).toHaveClass("fd-card-compact", "bg-surface", "border-border");
    expect(item).toHaveClass("border-border", "py-2");
    expect(avatar).toHaveAttribute("data-size", "lg");
  });

  it("keeps the header readable and silences the loading rows of a table", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRowSkeleton>
            <TableCell>
              <TextSkeleton />
            </TableCell>
          </TableRowSkeleton>
        </TableBody>
      </Table>,
    );
    const row = container.querySelector("tr");
    expect(row).toHaveAttribute("aria-hidden", "true");
    expect(row).toHaveAttribute("inert");
    expect(row?.querySelectorAll("td")).toHaveLength(1);
  });

  it.each(["", false, null])("keeps the default size for the empty label %j", (label) => {
    const { container } = render(
      <>
        <ButtonSkeleton>{label}</ButtonSkeleton>
        <BadgeSkeleton>{label}</BadgeSkeleton>
      </>,
    );
    const [button, badge] = Array.from(container.children);
    expect(button).toHaveClass("w-20");
    expect(badge).toHaveClass("w-16");
    expect(button?.textContent).toBe("\u00a0");
    expect(badge?.textContent).toBe("\u00a0");
  });

  it("draws one line per text line", () => {
    const { container } = render(<TextSkeleton lines={3} />);
    expect(container.querySelectorAll('[data-slot="text-skeleton-line"]')).toHaveLength(3);
  });
});
