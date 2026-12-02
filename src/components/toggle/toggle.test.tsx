// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { Toggle } from "./index.js";

afterEach(cleanup);

it("toggles the pressed state by pointer and keyboard", async () => {
  const user = userEvent.setup();
  const onPressedChange = vi.fn();
  render(<Toggle onPressedChange={onPressedChange}>Bold</Toggle>);
  const toggle = screen.getByRole("button", { name: "Bold" });

  expect(toggle).toHaveAttribute("aria-pressed", "false");
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-pressed", "true");
  await user.keyboard(" ");
  expect(toggle).toHaveAttribute("aria-pressed", "false");
  expect(onPressedChange).toHaveBeenCalledTimes(2);
});

it("maps the recipe colors to the package tokens", () => {
  render(
    <Toggle variant="outline" size="lg" aria-label="Pin">
      P
    </Toggle>,
  );
  const toggle = screen.getByRole("button", { name: "Pin" });

  expect(toggle).toHaveAttribute("data-slot", "toggle");
  expect(toggle).toHaveClass(
    "aria-pressed:bg-surface-interactive",
    "focus-visible:ring-focus-ring/50",
    "border-input",
    "h-8",
  );
});

it("does not toggle when disabled", async () => {
  const user = userEvent.setup();
  render(<Toggle disabled>Italic</Toggle>);
  const toggle = screen.getByRole("button", { name: "Italic" });

  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-pressed", "false");
});
