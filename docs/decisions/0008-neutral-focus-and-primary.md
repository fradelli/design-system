# Use neutral focus and primary colors

The maintainer decided on 2026-12-20 that yellow is not the design system's main color. This decision supersedes the "Primary yellow" role in [ADR 0001](0001-shared-design-system-foundation.md).

- `color.primary`, `color.focusRing` and `focus.color` use the light neutral (`neutral.50`).
- A component can give its focus ring its own color by setting `--fd-ring-color`. The `ring-focus-ring` and `border-focus-ring` utilities and the shared focus outline read that variable and fall back to the neutral focus color.
- The destructive button sets `--fd-ring-color` to the destructive color. Toned buttons keep their own focus color. Invalid fields keep the destructive ring.
- The Accordion trigger draws the shared focus outline inward, with a negative offset equal to the focus width, because the Accordion clips overflow and hid the outward outline.
- Yellow remains a categorical color, the warning status color, and the navigation tone fill.
