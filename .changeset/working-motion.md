---
"@fradelli/ui": minor
---

`Dialog`, `Select`, `Combobox`, `DropdownMenu`, `ContextMenu`, `Tooltip`, and `Accordion` now move when they open and close, as their recipes describe. Their classes were there, but nothing defined them. On a small screen, `Dialog` is a bottom panel and moves only when it opens. A person who prefers less motion still sees no animation.

These components now stay in the page for about 0.1 s after they close, 0.2 s for `Accordion`. They also start transparent. A test must wait until they appear and until they leave.

The new dependency `tw-animate-css` comes with the package. An application that already imports it can remove its own import.
