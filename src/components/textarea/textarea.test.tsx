// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";

import { Textarea } from "./index.js";

afterEach(cleanup);

it("keeps the native textarea form contract", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <form>
      <Textarea aria-label="Notes" name="notes" defaultValue="Draft" />
    </form>,
  );
  const textarea = screen.getByRole("textbox", { name: "Notes" });

  await user.type(textarea, " kept");
  expect(new FormData(container.querySelector("form")!).get("notes")).toBe("Draft kept");
});

it("maps the recipe colors to the package tokens", () => {
  render(<Textarea aria-label="Reason" aria-invalid="true" className="min-h-24" />);
  const textarea = screen.getByRole("textbox", { name: "Reason" });

  expect(textarea).toHaveAttribute("data-slot", "textarea");
  expect(textarea).toHaveClass(
    "field-sizing-content",
    "min-h-24",
    "focus-visible:border-focus-ring",
    "aria-invalid:border-status-destructive",
  );
  expect(textarea).not.toHaveClass("min-h-16");
});
