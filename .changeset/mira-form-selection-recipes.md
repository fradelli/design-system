---
"@fradelli/ui": minor
---

Add the Mira form and selection recipes as six new subpaths: `@fradelli/ui/textarea`, `@fradelli/ui/input-group`, `@fradelli/ui/combobox`, `@fradelli/ui/toggle`, `@fradelli/ui/toggle-group`, and `@fradelli/ui/button-group`. They follow the official shadcn/ui Base UI Mira recipes, with the recipe colors mapped to the package tokens. Combobox results come from the consumer: pass the filtered `items` and `filter={null}`. For a ToggleGroup with exactly one selected item, ignore the empty value in `onValueChange`. No dependency is added and existing subpaths do not change.
