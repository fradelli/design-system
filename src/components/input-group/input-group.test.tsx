// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./index.js";

afterEach(cleanup);

it("focuses the input when the addon text is pressed", async () => {
  const user = userEvent.setup();
  render(
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon>
        <InputGroupText>Find</InputGroupText>
      </InputGroupAddon>
    </InputGroup>,
  );

  await user.click(screen.getByText("Find"));
  expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
});

it("runs the addon button without moving the focus to the input", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Clear search" size="icon-xs" onClick={onClick}>
          x
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  );
  const button = screen.getByRole("button", { name: "Clear search" });

  await user.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveAttribute("data-size", "icon-xs");
});

it("marks the controls and maps the recipe colors to the package tokens", () => {
  render(
    <InputGroup>
      <InputGroupTextarea aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>0 / 280</InputGroupText>
      </InputGroupAddon>
    </InputGroup>,
  );
  const textarea = screen.getByRole("textbox", { name: "Message" });

  expect(textarea).toHaveAttribute("data-slot", "input-group-control");
  expect(textarea.closest('[data-slot="input-group"]')).toHaveClass(
    "has-[[data-slot=input-group-control]:focus-visible]:border-focus-ring",
    "has-[[data-slot][aria-invalid=true]]:border-status-destructive",
  );
  expect(screen.getByText("0 / 280").parentElement).toHaveAttribute("data-align", "block-end");
});
