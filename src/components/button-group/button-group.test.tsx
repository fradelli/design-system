// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";

import { Button } from "../button/index.js";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./index.js";

afterEach(cleanup);

it("groups the buttons under an accessible name", () => {
  render(
    <ButtonGroup aria-label="Pages">
      <Button variant="outline">Previous</Button>
      <ButtonGroupSeparator />
      <Button variant="outline">Next</Button>
    </ButtonGroup>,
  );
  const group = screen.getByRole("group", { name: "Pages" });

  expect(group).toHaveAttribute("data-slot", "button-group");
  expect(group).toHaveClass("[&>[data-slot]~[data-slot]]:border-l-0");
  expect(group.querySelector('[data-slot="button-group-separator"]')).toHaveAttribute(
    "data-orientation",
    "vertical",
  );
});

it("stacks the buttons in the vertical orientation", () => {
  render(
    <ButtonGroup aria-label="Zoom" orientation="vertical">
      <Button variant="outline">In</Button>
      <Button variant="outline">Out</Button>
    </ButtonGroup>,
  );

  expect(screen.getByRole("group", { name: "Zoom" })).toHaveClass(
    "flex-col",
    "[&>[data-slot]~[data-slot]]:border-t-0",
  );
});

it("renders the text part with the mapped muted surface and a custom element", () => {
  render(
    <ButtonGroup aria-label="Address">
      <ButtonGroupText render={<label htmlFor="url" />}>https://</ButtonGroupText>
      <input id="url" />
    </ButtonGroup>,
  );
  const text = screen.getByText("https://");

  expect(text.tagName).toBe("LABEL");
  expect(text).toHaveClass("bg-surface-interactive", "border");
  expect(screen.getByLabelText("https://")).toHaveAttribute("id", "url");
});
