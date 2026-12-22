import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import { StatusBadge } from "./index.js";

it("paints the lilac tone with the category tokens, in the structure of the other tones", () => {
  const html = renderToStaticMarkup(<StatusBadge tone="lilac" label="Blocked" />);
  expect(html).toContain('data-tone="lilac"');
  for (const name of [
    "border-category-lilac-border",
    "bg-category-lilac-subtle",
    "text-foreground",
  ]) {
    expect(html).toContain(name);
  }
});
