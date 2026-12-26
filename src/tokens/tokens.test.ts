import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { paletteColors } from "../lib/palette.js";
import { readTokenDocument, resolveToken, walkTokens } from "./token-test-utils.js";

const primitives = readTokenDocument("tokens/primitives.json");
const semantic = readTokenDocument("tokens/semantic.dark.json");
const documents = [primitives, semantic];

const shades = ["100", "300", "solid", "600", "border", "subtle"];
const pastels = ["lilac", "sage", "peach", "sky", "rose"];
/** Values published before ADR 0009; completing the scales must not change them. */
const publishedValues: Record<string, Record<string, string>> = {
  yellow: { border: "#968140", solid: "#F2CF63", subtle: "#312C20" },
  orange: { border: "#946942", solid: "#F0A866", subtle: "#312720" },
  red: { border: "#944C4D", solid: "#F07878", subtle: "#312123" },
  pink: { border: "#8E5773", solid: "#E58AB7", subtle: "#2F232B" },
  purple: { border: "#726196", solid: "#B79AF2", subtle: "#292533" },
  blue: { border: "#4F6996", solid: "#7DA7F2", subtle: "#222733" },
  cyan: { border: "#417C82", solid: "#65C8D0", subtle: "#1F2B2E" },
  green: { border: "#4E7C67", solid: "#7BC8A4", subtle: "#212B28" },
  lilac: { 100: "#E6DAFF", 300: "#C8B7ED", 400: "#BCA7E8", 600: "#8D7DAE" },
  sage: { 100: "#DCF4E5", 300: "#B6DDC6", 400: "#A8D5BA", 600: "#7EA08C" },
  peach: { 100: "#FBE3D2", 300: "#EAC6AD", 400: "#E5BA9C", 600: "#AC8C75" },
  sky: { 100: "#DEEBFF", 300: "#B8CFED", 400: "#A9C5E8", 600: "#7F94AE" },
  rose: { 100: "#FFDBDE", 300: "#EDB1B6", 400: "#E8A0A6", 600: "#AE787D" },
  gold: { 100: "#FBE9A9", 300: "#F5D97F", 600: "#B59949" },
};
/** Values approved for the colors added by ADR 0009, in the order of `shades`. */
const addedValues: Record<string, string[]> = {
  coral: ["#F2C6B6", "#F1A084", "#F08D6A", "#B46A50", "#965A45", "#312421"],
  lime: ["#E5F2C9", "#C5DC8F", "#B6D16E", "#899D53", "#728347", "#292D21"],
  indigo: ["#B5BBE1", "#959EE5", "#868FE7", "#656BAD", "#555B90", "#232431"],
  magenta: ["#E5C5E6", "#DB9FDE", "#D58CDA", "#A069A3", "#855989", "#2D242F"],
};
const categories = Object.keys((semantic.color as Record<string, unknown>).category as object);

describe("design tokens", () => {
  it.each([
    ["green", "#10D986"],
    ["yellow", "#FFD21A"],
    ["orange", "#FF7915"],
    ["purple", "#9147FA"],
  ])("exposes vivid %s for artwork", (name, value) => {
    expect(resolveToken(documents, `primitive.color.vivid.${name}`)).toBe(value);
  });

  it("keeps semantic values as resolvable aliases", () => {
    walkTokens(semantic, (path, value) => {
      expect(value, path).toMatch(/^\{.+\}$/u);
      expect(() => resolveToken(documents, path)).not.toThrow();
    });
  });

  it("defines seventeen categories with the same shades", () => {
    expect(categories).toHaveLength(17);
    for (const category of categories) {
      expect(resolveToken(documents, `color.category.${category}.vivid`)).toBe(
        resolveToken(documents, `primitive.color.vivid.${category}`),
      );
      for (const shade of shades) {
        const value = resolveToken(documents, `color.category.${category}.${shade}`);
        expect(value, `${category}.${shade}`).toMatch(/^#[\dA-F]{6}$/u);
        expect(value).toBe(resolveToken(documents, `primitive.color.${category}.${shade}`));
      }
      expect(resolveToken(documents, `color.category.${category}.foreground`)).toBe("#151515");
    }
  });

  it("keeps the published color values", () => {
    for (const [name, values] of Object.entries(publishedValues)) {
      for (const [shade, value] of Object.entries(values)) {
        const path = `primitive.color.${name}.${shade}`;
        expect(resolveToken(documents, path), path).toBe(value);
      }
    }
  });

  it("uses the approved values for the added colors", () => {
    for (const [name, values] of Object.entries(addedValues)) {
      expect(
        shades.map((shade) => resolveToken(documents, `primitive.color.${name}.${shade}`)),
      ).toEqual(values);
    }
  });

  it("aliases the older scale names", () => {
    for (const name of pastels) {
      expect(resolveToken(documents, `primitive.color.${name}.solid`)).toBe(
        resolveToken(documents, `primitive.color.${name}.400`),
      );
    }
    for (const shade of ["100", "300", "600"]) {
      expect(resolveToken(documents, `primitive.color.yellow.${shade}`)).toBe(
        resolveToken(documents, `primitive.color.gold.${shade}`),
      );
    }
  });

  it("exposes every category to Tailwind CSS and to the palette", () => {
    const css = readFileSync("src/styles/styles.css", "utf8");
    for (const category of categories) {
      const token = `--fd-color-category-${category}`;
      expect(css).toContain(`--color-category-${category}: var(${token}-solid);`);
      for (const role of ["100", "300", "600", "vivid", "subtle", "foreground", "border"]) {
        expect(css).toContain(`--color-category-${category}-${role}: var(${token}-${role});`);
      }
    }
    const { neutral, ...palette } = paletteColors;
    expect(neutral).toBe("var(--fd-color-muted-foreground)");
    expect(palette).toEqual(
      Object.fromEntries(
        categories.map((name) => [name, `var(--fd-color-category-${name}-solid)`]),
      ),
    );
  });

  it("keeps brand and destructive independent", () => {
    expect(resolveToken(documents, "color.brand")).not.toBe(
      resolveToken(documents, "color.status.destructive.solid"),
    );
  });

  it("uses the light neutral for primary and focus, not yellow", () => {
    const neutral = resolveToken(documents, "primitive.color.neutral.50");
    const yellow = resolveToken(documents, "primitive.color.yellow.solid");
    for (const path of ["color.primary", "color.focusRing", "focus.color"]) {
      expect(resolveToken(documents, path), path).toBe(neutral);
      expect(resolveToken(documents, path), path).not.toBe(yellow);
    }
  });

  it("lets a component set its focus ring color with a neutral fallback", () => {
    const css = readFileSync("src/styles/styles.css", "utf8");
    expect(css).toContain("--color-focus-ring: var(--fd-ring-color, var(--fd-color-focus-ring));");
    expect(css).toContain("solid var(--fd-ring-color, var(--fd-focus-color));");
  });

  it("keeps generated CSS synchronized", () => {
    const css = readFileSync("src/styles/tokens.generated.css", "utf8");
    expect(css).toContain("--fd-color-background");
    expect(css).not.toContain("[object Object]");
  });
});
