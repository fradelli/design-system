---
"@fradelli/ui": patch
---

Draw the lines of `Table`, `Accordion`, and `ButtonGroupText` in the `border` color. They used the text color, so they looked almost white. A border color set through `className` still wins.
