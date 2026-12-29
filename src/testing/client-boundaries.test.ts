import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const boundaries = new Map([
  ["src/components/label/index.tsx", false],
  ["src/components/separator/index.tsx", false],
  ["src/components/sheet/index.tsx", true],
  ["src/components/alert-dialog/index.tsx", true],
  ["src/components/popover/index.tsx", true],
  ["src/components/radio-group/index.tsx", true],
  ["src/components/alert/index.tsx", false],
  ["src/components/badge/index.tsx", false],
  ["src/components/button/index.tsx", false],
  ["src/components/navigation-item/index.tsx", false],
  ["src/components/card/index.tsx", false],
  ["src/components/field/index.tsx", false],
  ["src/components/input/index.tsx", true],
  ["src/components/item/index.tsx", true],
  ["src/components/status-indicator/index.tsx", false],
  ["src/components/dialog/index.tsx", true],
  ["src/components/select/index.tsx", true],
  ["src/components/dropdown-menu/index.tsx", true],
  ["src/components/drag-and-drop/index.tsx", true],
  ["src/components/checkbox/index.tsx", true],
  ["src/components/native-select/index.tsx", false],
  ["src/components/collapsible/index.tsx", true],
  ["src/components/skeleton/index.tsx", false],
  ["src/components/textarea/index.tsx", false],
  ["src/components/input-group/index.tsx", true],
  ["src/components/combobox/index.tsx", true],
  ["src/components/toggle/index.tsx", true],
  ["src/components/toggle-group/index.tsx", true],
  ["src/components/button-group/index.tsx", true],
  ["src/components/tabs/index.tsx", true],
  ["src/components/breadcrumb/index.tsx", true],
  ["src/components/pagination/index.tsx", false],
  ["src/components/avatar/index.tsx", true],
  ["src/components/spinner/index.tsx", false],
  ["src/components/empty/index.tsx", false],
  ["src/components/distribution-bar/index.tsx", false],
  ["src/components/info-button/index.tsx", true],
  ["src/components/prose/index.tsx", false],
]);

describe("React client boundaries", () => {
  it("keeps use client limited to interactive primitives", () => {
    for (const [file, expected] of boundaries) {
      const source = readFileSync(file, "utf8");
      expect(source.startsWith('"use client";'), file).toBe(expected);
    }
  });
});
