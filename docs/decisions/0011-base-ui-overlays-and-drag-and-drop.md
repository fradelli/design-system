# Build every overlay on Base UI, and share the drag gestures

The maintainer decided on 2026-12-29 that `Sheet`, `AlertDialog`, and `Popover` use Base UI, and that the package has the common part of drag and drop. This decision supersedes the dialog and popover rules of [ADR 0002](0002-native-accessible-primitives.md).

## Overlays

- `Sheet` and `AlertDialog` opened a native `<dialog>` with `showModal()`. The browser puts it above the whole page, so the list of `Select`, which goes to the `body`, stayed behind it and took no clicks.
- Every overlay is now a Base UI portal, so one can open over another.
- Escape closes only the overlay on top, also when two modals are not nested in the React tree.
- A press outside a `Sheet` does not close it, as before, so a form in it is not lost.

## Drag and drop

- `@fradelli/ui/drag-and-drop` has what the Kaizen schedule and the Playbook board had in common: the gestures, the texts for a screen reader, and the look of a held item, its copy, and its target.
- `@dnd-kit/dom` and `@dnd-kit/react` are optional peer dependencies, and the main entry does not export this subpath. A product that drags nothing does not install them.
- The rules of a place stay in the product. Kaizen drops on a time and the board drops in a list, so a shared one would need an exception for each. A sortable list enters the package when a second product needs one.
