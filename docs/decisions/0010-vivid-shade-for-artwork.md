# Reserve the vivid shade for decoration

The maintainer decided on 2026-12-26 that every category color has a seventh shade, `vivid`, and that it is only decorative. This decision supersedes the "same six shades" rule in [ADR 0009](0009-complete-category-palette.md). The other six shades keep their values and uses.

- `color.category.<name>.vivid` holds the shade. CSS reads `--fd-color-category-<name>-vivid`; Tailwind CSS reads `category-<name>-vivid`.
- Use `vivid` for gradients and illustrations.
- Do not use `vivid` for text, controls, status, or any component state, such as hover, focus, selected, or invalid. Use the semantic tokens there.
- A new category color includes `vivid` with the other six shades.

## Reason

- Ink (`#151515`) on `vivid` misses the WCAG AA text contrast of 4.5:1 for indigo (3.43), purple (3.90), and blue (4.37).
- Status and control tokens already give a color its meaning. A second, stronger red or green would compete with them.
