// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type * as React from "react";
import { afterEach, expect, it, vi } from "vitest";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./index.js";

afterEach(cleanup);

function Pages({ onPage }: { onPage?: (event: React.MouseEvent) => void }) {
  return (
    <Pagination aria-label="Paginação">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#1" text="Anterior" aria-label="Ir para a página anterior" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#1" onClick={onPage}>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis label="Mais páginas" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#3" text="Próxima" aria-label="Ir para a próxima página" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

it("marks only the current page with aria-current", () => {
  render(<Pages />);

  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("data-fd-variant", "outline");
  expect(screen.getByRole("link", { name: "1" })).not.toHaveAttribute("aria-current");
  expect(screen.getByRole("link", { name: "1" })).toHaveAttribute("data-fd-variant", "ghost");
});

it("uses the consumer's labels and accessible names, with no English copy", () => {
  const { container } = render(<Pages />);

  expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ir para a página anterior" })).toHaveTextContent(
    "Anterior",
  );
  expect(screen.getByRole("link", { name: "Ir para a próxima página" })).toHaveTextContent(
    "Próxima",
  );
  expect(screen.getByText("Mais páginas")).toHaveClass("sr-only");
  expect(container.textContent).not.toMatch(/Previous|Next|More pages|pagination/i);
  expect(container.innerHTML).not.toMatch(/Go to|aria-label="pagination"/i);
});

it("renders anchors with the package Button classes and follows them by keyboard and pointer", async () => {
  const user = userEvent.setup();
  const onPage = vi.fn((event: React.MouseEvent) => event.preventDefault());
  render(<Pages onPage={onPage} />);

  const first = screen.getByRole("link", { name: "1" });
  expect(first.tagName).toBe("A");
  expect(first).toHaveAttribute("data-slot", "pagination-link");
  expect(first).toHaveClass("size-7");

  await user.tab();
  await user.tab();
  expect(first).toHaveFocus();
  await user.keyboard("{Enter}");
  await user.click(first);
  expect(onPage).toHaveBeenCalledTimes(2);
});
