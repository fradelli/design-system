---
"@fradelli/ui": minor
---

Build `Sheet`, `AlertDialog`, and `Popover` on Base UI. `Select`, `Combobox`, `DropdownMenu`, `Popover`, and `Tooltip` now open over a `Sheet` and an `AlertDialog`; before, they opened behind it and took no clicks. Escape closes only the overlay on top.

**Breaking:** the names, `asChild`, and the focus callbacks stay. Check these points:

- The content of a closed `Sheet` or `AlertDialog` is not in the page, so its state starts again when it opens. Keep the state that must stay in the parent.
- `SheetContent` and `AlertDialogContent` render a `div` in a portal, not a `<dialog>`. `onCancel` is gone; use `onOpenChange` of the root. Replace the `[open]` and `data-state` selectors with `data-open`.
- A test finds the content in `document.body`, not in the container of the component.
- `PopoverContent` has `data-open` instead of `data-state`, and it closes when the focus leaves it.

In a `Dialog`, Escape also closes only the one on top when two modals are not nested, and does nothing after `preventDefault` in a key handler of the content.

Add `@fradelli/ui/drag-and-drop`: `DragProvider`, `DragCopy`, `DRAG_TRANSITION`, `dragItemClassName`, and `dropTargetClassName`. It needs `@dnd-kit/dom` and `@dnd-kit/react`, which are optional peer dependencies.
