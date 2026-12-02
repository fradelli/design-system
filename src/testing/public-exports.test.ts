import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const expected = [
  ".",
  "./accordion",
  "./alert",
  "./alert-dialog",
  "./badge",
  "./button",
  "./button-group",
  "./card",
  "./checkbox",
  "./cn",
  "./collapsible",
  "./color-swatch",
  "./combobox",
  "./context-menu",
  "./dialog",
  "./dropdown-menu",
  "./field",
  "./icons",
  "./icons/*",
  "./input",
  "./input-group",
  "./item",
  "./kbd",
  "./label",
  "./loading-region",
  "./lucide-icons",
  "./native-select",
  "./navigation-item",
  "./package.json",
  "./pending-button",
  "./popover",
  "./progress",
  "./radio-group",
  "./select",
  "./separator",
  "./sheet",
  "./skeleton",
  "./status-badge",
  "./status-indicator",
  "./styles.css",
  "./switch",
  "./table",
  "./textarea",
  "./toast",
  "./toggle",
  "./toggle-group",
  "./tooltip",
];

describe("package exports", () => {
  it("publishes only the reviewed explicit subpaths", () => {
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as { exports: object };
    expect(Object.keys(manifest.exports).sort()).toEqual(expected);
  });
});
