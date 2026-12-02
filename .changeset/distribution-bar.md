---
"@fradelli/ui": minor
---

Add `@fradelli/ui/distribution-bar`, a stacked bar that shows how a total is divided between named parts, with a text legend. The consumer passes `parts` (`label`, `count`, and a ColorSwatch palette `color`) and the `emptyText` shown when the total is zero. The bar has an accessible name with every nonzero count, which `aria-label` can replace, and `legend={false}` hides the legend. It is a custom primitive built with package tokens, because the Mira registry has no recipe for it. No dependency is added and existing subpaths do not change.
