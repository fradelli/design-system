/**
 * @vitest-environment jsdom
 */

import "@testing-library/jest-dom/vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "../button/index.js";
import { Dialog, DialogContent, DialogTitle } from "../dialog/index.js";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./index.js";

describe("Sheet", () => {
  it("opens by keyboard, closes with Escape and returns focus", async () => {
    const user = userEvent.setup();
    render(
      <Sheet>
        <SheetTrigger asChild>
          <Button>Open panel</Button>
        </SheetTrigger>
        <SheetContent closeLabel="Close panel">
          <SheetTitle>Preferences</SheetTitle>
          <SheetDescription>Choose shared visual preferences.</SheetDescription>
          <input aria-label="Display name" />
        </SheetContent>
      </Sheet>,
    );

    const trigger = screen.getByRole("button", { name: "Open panel" });
    trigger.focus();
    await user.keyboard("{Enter}");
    const dialog = await screen.findByRole("dialog", { name: "Preferences" });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(screen.getByRole("button", { name: "Close panel" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("stays open when the content prevents Escape, and closes from a link", async () => {
    const user = userEvent.setup();
    let isPrevented = true;
    render(
      <Sheet defaultOpen>
        <SheetContent
          closeLabel="Close panel"
          onKeyDown={(event) => {
            if (isPrevented) event.preventDefault();
          }}
        >
          <SheetTitle>Preferences</SheetTitle>
          <SheetClose asChild>
            <a href="#next">Next</a>
          </SheetClose>
        </SheetContent>
      </Sheet>,
    );

    const dialog = await screen.findByRole("dialog", { name: "Preferences" });
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await user.keyboard("{Escape}");
    expect(dialog).toBeInTheDocument();

    isPrevented = false;
    await user.click(screen.getByRole("link", { name: "Next" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  });

  it("closes from a dialog that is inside it", async () => {
    const user = userEvent.setup();
    render(
      <Sheet defaultOpen>
        <SheetContent closeLabel="Close panel">
          <SheetTitle>Preferences</SheetTitle>
          <Dialog defaultOpen>
            <DialogContent closeLabel="Close question">
              <DialogTitle>Discard?</DialogTitle>
              <SheetClose>Discard and close</SheetClose>
            </DialogContent>
          </Dialog>
        </SheetContent>
      </Sheet>,
    );

    await user.click(await screen.findByRole("button", { name: "Discard and close" }));
    await waitFor(() => expect(screen.queryByText("Preferences")).not.toBeInTheDocument());
  });
});
