---
"@fradelli/ui": minor
---

With a finger, the sizes `icon`, `icon-xs`, `icon-sm`, and `icon-lg` of `Button` answer in an area of 44 × 44 px. The visible size and the layout stay the same. The area never covers the visible box of a neighbor `Button`, also in a `ButtonGroup`. A `NavigationItem` with an icon size gets the same area.

On a touch screen, every `Button` is now `position: relative` when its `className` sets no position, and uses `::before` and `::after`. Remove `before:` and `after:` classes from the `className` of a `Button`.
