// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { Spinner } from "./index.js";

afterEach(cleanup);

it("exposes a status named by the consumer", () => {
  render(<Spinner aria-label="Carregando tarefas" />);

  const status = screen.getByRole("status", { name: "Carregando tarefas" });
  expect(status).toHaveAttribute("data-slot", "spinner");
  expect(status).not.toHaveAttribute("aria-hidden");
  expect(screen.queryByRole("status", { name: "Loading" })).not.toBeInTheDocument();
});

it("stops the rotation with reduced motion and accepts a size", () => {
  render(<Spinner aria-label="Carregando" className="size-6" />);

  const status = screen.getByRole("status", { name: "Carregando" });
  expect(status).toHaveClass("animate-spin", "motion-reduce:animate-none", "size-6");
  expect(status).not.toHaveClass("size-4");
});
