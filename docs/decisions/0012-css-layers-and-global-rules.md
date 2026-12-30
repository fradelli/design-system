# Put component styles below the classes of the application

The package had component styles in three places: `fradelli-ui.*` layers, the Tailwind `components` layer, and no layer. An application imports Tailwind first, so its layers come first, and a rule in `fradelli-ui.*` or in no layer was stronger than a utility. An application then needed `!important` to change a button with a tone, a navigation item, or a dialog on a small screen.

## Layers

| Layer | Holds | Against a utility of the application |
| --- | --- | --- |
| `base.fradelli-ui` | The color, background, and font of `body` | The utility wins |
| `components.fradelli-ui` | Every component style | The utility wins, and so does a rule in the `components` layer of the application |
| `fradelli-ui.base` | The focus outline and reduced motion | The package wins |

- The first two are sublayers of Tailwind layers, so a utility wins over them in any import order. A separate `fradelli-ui.components` layer would need every application to declare the order before it imports Tailwind.
- A new component style goes in `components.fradelli-ui`. Only variables and `color-scheme` on `:root` stay outside a layer: in the published file the `--fd-*` tokens have no layer, so an application changes them with a rule that also has none.
- An application imports Tailwind before the package. In the other order, `outline-none` would hide the focus outline.
- A component does not have a utility for a property that its style in `components.fradelli-ui` sets, because the utility always wins.

## Global rules that stay

- **Body:** the package keeps the dark background, the text color, and the font, so an application has them without its own CSS.
- **Focus outline:** it stays above the utilities. With `outline-none` alone, a control would lose its visible focus. A component that draws its own focus has the class `fd-focus-managed`, and an application can use the same class.
- **Reduced motion:** the package keeps it, so an application does not need a copy.
