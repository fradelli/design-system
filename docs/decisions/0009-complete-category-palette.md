# Give every category color the same six shades

The maintainer decided on 2026-12-22 that every color has the same shades and that the palette gains four colors. This decision supersedes the "eight pastel colors" part of [ADR 0001](0001-shared-design-system-foundation.md); its rule that color names describe appearance, not domain, still holds.

## Palette

The seventeen category colors are yellow, orange, red, pink, purple, blue, cyan, green, lilac, sage, peach, sky, rose, coral, lime, indigo, and magenta.

| Shade | Use | Recipe for a new color |
| --- | --- | --- |
| `100` | Lightest tint | OKLCH, same hue: lightness +0.12 to +0.14, capped near 0.945; chroma x0.42 to x0.55 |
| `300` | Light tint | OKLCH, same hue: lightness +0.035 to +0.04; chroma x0.8 to x0.85 |
| `solid` | Fill, with the ink foreground | The chosen color |
| `600` | Dark edge on a solid fill | 75% solid over black, in sRGB |
| `border` | Edge of a subtle surface | 60.5% solid over `#0B0B0C`, in sRGB |
| `subtle` | Surface for the regular foreground text | 13% solid over `#141416`, in sRGB |

- `color.category.<name>` holds the six shades and `foreground`, the ink text color for a solid fill. CSS reads `--fd-color-category-<name>-<shade>`; Tailwind CSS reads `category-<name>` for the solid and `category-<name>-<shade>` for the rest.
- Components read the semantic category tokens, not the primitives.
- No published value or name changes. The pastels keep `400`, and `solid` is an alias of it. `gold` keeps its names, and the yellow `100`, `300`, and `600` are aliases of them.
- Ink on `solid`, and foreground text on `subtle`, meet WCAG AA contrast. A unit test checks every color.

## Limits

Coral, lime, indigo, and magenta have no role: no primary, focus, status, or control tone uses them. The maintainer decides each role separately. The package supplies color; each application gives it meaning.
