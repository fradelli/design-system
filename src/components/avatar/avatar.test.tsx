// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./index.js";

// Base UI preloads the image with `new window.Image()`. This stand-in fails every source
// that contains "missing" and loads every other one, so the test controls the outcome.
class FakeImage {
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  complete = false;
  naturalWidth = 0;
  crossOrigin: string | null = null;
  set src(value: string) {
    queueMicrotask(() => {
      if (value.includes("missing")) this.onerror?.();
      else this.onload?.();
    });
  }
}

beforeEach(() => {
  vi.stubGlobal("Image", FakeImage);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("shows the fallback when the image has no source", () => {
  render(
    <Avatar>
      <AvatarImage alt="Ana Souza" />
      <AvatarFallback>AS</AvatarFallback>
    </Avatar>,
  );

  expect(screen.getByText("AS")).toHaveAttribute("data-slot", "avatar-fallback");
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

it("shows the fallback when the image fails to load", async () => {
  render(
    <Avatar>
      <AvatarImage src="/missing-avatar.png" alt="Ana Souza" />
      <AvatarFallback>AS</AvatarFallback>
    </Avatar>,
  );
  await act(async () => {
    await Promise.resolve();
  });

  expect(screen.getByText("AS")).toBeInTheDocument();
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

it("shows the image and hides the fallback when the image loads", async () => {
  render(
    <Avatar>
      <AvatarImage src="/avatar.png" alt="Ana Souza" />
      <AvatarFallback>AS</AvatarFallback>
    </Avatar>,
  );
  await act(async () => {
    await Promise.resolve();
  });

  expect(screen.getByRole("img", { name: "Ana Souza" })).toHaveAttribute(
    "data-slot",
    "avatar-image",
  );
  expect(screen.queryByText("AS")).not.toBeInTheDocument();
});

it("applies the size, the mapped surface, the badge, and the group parts", () => {
  render(
    <AvatarGroup data-testid="group">
      <Avatar size="lg" data-testid="avatar">
        <AvatarFallback>AS</AvatarFallback>
        <AvatarBadge data-testid="badge" />
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>,
  );

  expect(screen.getByTestId("avatar")).toHaveAttribute("data-size", "lg");
  expect(screen.getByText("AS")).toHaveClass("bg-surface-interactive");
  expect(screen.getByTestId("badge")).toHaveAttribute("data-slot", "avatar-badge");
  expect(screen.getByText("+3")).toHaveClass("bg-surface-interactive");
  expect(screen.getByTestId("group")).toHaveAttribute("data-slot", "avatar-group");
});
