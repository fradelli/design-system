import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Prose } from "./index.js";

describe("Prose", () => {
  it("renders a div, and a span when inline", () => {
    expect(renderToStaticMarkup(<Prose className="extra">Text</Prose>)).toBe(
      '<div data-slot="prose" class="fd-prose extra">Text</div>',
    );
    expect(renderToStaticMarkup(<Prose inline>Text</Prose>)).toBe(
      '<span data-slot="prose" class="fd-prose-inline">Text</span>',
    );
  });

  it("styles its child element with asChild", () => {
    const html = renderToStaticMarkup(
      <Prose asChild>
        <article>Text</article>
      </Prose>,
    );
    expect(html).toMatch(/^<article [^>]*class="fd-prose"[^>]*>Text<\/article>$/u);
  });

  it("keeps every rule scoped and every color a semantic token", () => {
    const css = readFileSync("src/styles/styles.css", "utf8");
    const start = css.indexOf("/* Document typography.");
    const block = css.slice(start, css.indexOf("\n}\n", start));
    const selectors = [...block.matchAll(/^ {2}([^\s/}@][^{]*)\{/gmu)].map((match) => match[1]!);
    expect(selectors.length).toBeGreaterThan(15);
    for (const selector of selectors) expect(selector).toMatch(/^(?:\.fd-prose|:is\(\.fd-prose)/u);
    expect(block).not.toMatch(/#[\da-f]{3,8}\b|rgb|primitive/iu);
  });
});
