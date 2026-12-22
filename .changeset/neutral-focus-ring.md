---
"@fradelli/ui": minor
---

Use the light neutral for `primary` and the focus ring instead of yellow. This is a documented breaking change in `0.x`: the value of three public tokens changes, and no name does. Also let a component set its focus ring color through `--fd-ring-color`. The default `Button` and other `primary` fills change from yellow to the light neutral. The Accordion trigger now draws its focus outline inward, so the Accordion no longer clips it.

- `--fd-color-primary`, `--fd-color-focus-ring`, and `--fd-focus-color` change from `#F2CF63` to `#F4F4F5`.
- Everything that reads them changes with them: default buttons, links, checked controls, progress, and focus rings.

Migration: no code change is needed to adopt the neutral. Check each place where the application reads one of these tokens to show a selection or a highlight, and choose a category color there if it needs one. To keep the yellow, set the tokens after importing the package styles:

```css
:root {
  --fd-color-primary: var(--fd-color-category-yellow-solid);
  --fd-color-focus-ring: var(--fd-color-category-yellow-solid);
  --fd-focus-color: var(--fd-color-category-yellow-solid);
}
```
