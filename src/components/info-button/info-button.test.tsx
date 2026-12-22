// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { TooltipProvider } from "../tooltip/index.js";
import { InfoButton, type InfoButtonProps } from "./index.js";

afterEach(cleanup);

const popup = () => document.querySelector('[data-slot="tooltip-content"]');

function renderInfo(props: Partial<InfoButtonProps> = {}) {
  render(
    <TooltipProvider>
      <InfoButton aria-label="About this page" {...props}>
        Every task, <strong>grouped</strong> by status.
      </InfoButton>
    </TooltipProvider>,
  );
  return screen.getByRole("button", { name: "About this page" });
}

it("names the button and describes it while the tooltip is closed", () => {
  const button = renderInfo();
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveAccessibleDescription("Every task, grouped by status.");
  expect(popup()).toBeNull();
});

it("shows the text on keyboard focus and hides it on Escape", async () => {
  const button = renderInfo();
  act(() => button.focus());
  await waitFor(() => expect(popup()).toHaveTextContent("Every task, grouped by status."));
  fireEvent.keyDown(button, { key: "Escape" });
  await waitFor(() => expect(popup()).toBeNull());
  expect(button).toHaveFocus();
});

it("opens on press, so the text is reachable by touch", async () => {
  const onClick = vi.fn();
  fireEvent.click(renderInfo({ onClick }));
  await waitFor(() => expect(popup()).toBeInTheDocument());
  expect(onClick).toHaveBeenCalledOnce();
});

it("passes the surface to the tooltip", async () => {
  const button = renderInfo({ surface: "glass" });
  act(() => button.focus());
  await waitFor(() => expect(popup()).toHaveAttribute("data-surface", "glass"));
});
