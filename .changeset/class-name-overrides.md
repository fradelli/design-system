---
"@fradelli/ui": minor
---

A class of the application now replaces the style of a component without `!important`. Before, a `Button` with a `tone`, `NavigationItem`, `Dialog` and `AlertDialog` on a small screen, `ColorSwatch`, and `StatusIndicator` ignored some classes.

Without such a class, the components look the same, with two exceptions. A `Button` with a `tone` and `aria-invalid` now shows the red border, and on a touch screen the hover color no longer stays after a tap.

A class that had no effect before can now show, so check the places that pass `className` to these components. In a `Dialog`, a maximum width without a prefix, such as `max-w-none`, now also applies on a large screen. A maximum width such as `sm:max-w-lg` now also applies between 640 and 767 pixels, where the dialog is a panel in the middle of the bottom edge.

On a small screen, a width such as `w-[calc(100%-2rem)]` now separates the panel from the sides, and `p-*` and `max-h-*` replace the space that the package keeps for the edges of the phone.

The focus outline stays above the classes of the application. Use `fd-focus-managed` on a control that draws its own focus.
