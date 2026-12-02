// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./index.js";

afterEach(cleanup);

function Trail({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Breadcrumb aria-label="Trilha">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#roadmap" onClick={onNavigate}>
            Roadmap
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis label="Mais níveis" />
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>DS-E02-T10</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

it("names the landmark and marks the last item as the current page", () => {
  render(<Trail />);

  const nav = screen.getByRole("navigation", { name: "Trilha" });
  const items = within(nav).getAllByRole("listitem");
  const last = items[items.length - 1];

  expect(last).toHaveTextContent("DS-E02-T10");
  expect(within(last!).getByText("DS-E02-T10")).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Roadmap" })).not.toHaveAttribute("aria-current");
});

it("hides the separators from assistive technology", () => {
  const { container } = render(<Trail />);

  const separators = container.querySelectorAll('[data-slot="breadcrumb-separator"]');
  expect(separators).toHaveLength(2);
  for (const separator of separators) {
    expect(separator).toHaveAttribute("aria-hidden", "true");
    expect(separator).toHaveAttribute("role", "presentation");
  }
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});

it("reads the consumer's label for the collapsed items", () => {
  render(<Trail />);

  expect(screen.getByText("Mais níveis")).toHaveClass("sr-only");
  expect(screen.queryByText("More")).not.toBeInTheDocument();
});

it("follows a link by keyboard and pointer, and renders a custom link element", async () => {
  const user = userEvent.setup();
  const onNavigate = vi.fn();
  render(<Trail onNavigate={onNavigate} />);

  await user.tab();
  expect(screen.getByRole("link", { name: "Roadmap" })).toHaveFocus();
  await user.keyboard("{Enter}");
  await user.click(screen.getByRole("link", { name: "Roadmap" }));
  expect(onNavigate).toHaveBeenCalledTimes(2);

  cleanup();
  render(
    <Breadcrumb aria-label="Trail">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#home" data-router="true" />}>Home</BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("data-router", "true");
});
