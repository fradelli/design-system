---
"@fradelli/ui": minor
---

Add a loading skeleton to each component that shows loaded content, exported from the same subpath: `ButtonSkeleton`, `BadgeSkeleton`, `AvatarSkeleton`, `CardSkeleton`, `ItemSkeleton`, `InputSkeleton`, and `TableRowSkeleton`. Add `TextSkeleton` to `@fradelli/ui/skeleton`. Each one takes its size from the recipe of its component, so a loading screen needs no typed height. Inside a muted `Item` or an open `Accordion` item, skeletons use the `border` color to stay visible. Existing components keep their API and appearance.
