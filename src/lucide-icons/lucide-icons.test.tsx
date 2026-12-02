// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Trash2,
  X,
} from "./index.js";

afterEach(cleanup);

const icons = { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, ExternalLink, Trash2, X };

it.each(Object.entries(icons))("renders %s as an svg", (_name, Icon) => {
  const { container } = render(<Icon aria-hidden="true" />);
  const svg = container.querySelector("svg");
  expect(svg).toBeInTheDocument();
  expect(svg).toHaveAttribute("aria-hidden", "true");
});
