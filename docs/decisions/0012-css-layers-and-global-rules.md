# Put component styles below the classes of the application

The package had component styles in three places: `fradelli-ui.*` layers, the Tailwind `components` layer, and no layer. An application imports Tailwind first, so its layers come first, and a rule in `fradelli-ui.*` or in no layer was stronger than a utility. An application then needed `!important` to change a button with a tone, a navigation item, or a dialog on a small screen.

## Layers

| Layer | Holds | Against a utility of the application |
| --- | --- | --- |
| `base.fradelli-ui` | The color, background, and font of `body` | The utility wins |
| `components.fradelli-ui` | Every component style | The utility wins, and so does a rule in the `components` layer of the application |
| `fradelli-ui.tokens` | The `--fd-*` variables on `:root` | Not affected |
| `fradelli-ui.base` | The focus outline and reduced motion | The package wins |

- The first two are sublayers of Tailwind layers, so their place does not depend on the import order of the application. A separate `fradelli-ui.components` layer would need every application to declare the order before it imports Tailwind.
- A new component style goes in `components.fradelli-ui`. No rule stays outside a layer.
- A component does not have a utility for a property that its style in `components.fradelli-ui` sets, because the utility always wins.

## Global rules that stay

- **Body:** the package keeps the dark background, the text color, and the font, so an application has them without its own CSS.
- **Focus outline:** it stays above the utilities. With `outline-none` alone, a control would lose its visible focus. A component that draws its own focus has the class `fd-focus-managed`, and an application can use the same class.
- **Reduced motion:** the package keeps it, so an application does not need a copy.
