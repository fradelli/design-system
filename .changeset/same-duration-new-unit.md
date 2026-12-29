---
"@fradelli/ui": patch
---

The motion duration tokens are now written in seconds, for example `0.12s` instead of `120ms`. The durations are the same. Code that reads these variables as text must accept both units.
