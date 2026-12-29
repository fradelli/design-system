---
"@fradelli/ui": patch
---

The components look the same when the operating system prefers a light theme. Before, buttons, fields, tabs, switches, and other controls lost part of their dark style there.

The Tailwind variant `dark:` now always applies in an application that imports `@fradelli/ui/styles.css`, also in its own classes. An application that needs another meaning defines its own `@custom-variant dark` after the import.
