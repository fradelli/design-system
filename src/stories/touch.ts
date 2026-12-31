import { expect } from "storybook/test";

/** Applies the rules for a coarse pointer, also on a computer with a mouse. */
export function emulateCoarsePointer() {
  const changed: CSSMediaRule[] = [];
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule && rule.media.mediaText === "(pointer: coarse)") {
        rule.media.mediaText = "all";
        changed.push(rule);
      }
      if ("cssRules" in rule) visit(rule.cssRules as CSSRuleList);
    }
  };
  for (const sheet of document.styleSheets) visit(sheet.cssRules);
  return () => changed.forEach((rule) => (rule.media.mediaText = "(pointer: coarse)"));
}

export const controlAt = (x: number, y: number) =>
  document.elementFromPoint(x, y)?.closest<HTMLElement>("button, input");

/** Every point of the visible box of each control belongs to that control. */
export async function expectOwnBoxes(controls: HTMLElement[]) {
  for (const control of controls) {
    const { left, top, width, height } = control.getBoundingClientRect();
    for (const x of [3, width / 2, width - 3]) {
      for (const y of [3, height / 2, height - 3]) {
        await expect(controlAt(left + x, top + y)).toBe(control);
      }
    }
  }
}
