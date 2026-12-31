# Changelog

## 0.15.0

### Minor Changes

- 86499bf: Icon sizes of Button and NavigationItem now reserve at least 44 × 44 px in layouts with a coarse primary pointer. Their visible faces keep their compact sizes. Check dense rows and absolutely positioned controls for space before upgrading.

## 0.14.1

### Patch Changes

- c994b03: A person can drag an item of `DragProvider` with a mouse or a finger when the whole list is inside a `Dialog`, a `Sheet`, or a menu. Before, only the keyboard moved it there. A control inside the item still keeps its own press.

## 0.14.0

### Minor Changes

- a947c3c: A class of the application now replaces the style of a component without `!important`. Before, a `Button` with a `tone`, `NavigationItem`, `Dialog` and `AlertDialog` on a small screen, `ColorSwatch`, and `StatusIndicator` ignored some classes.

  Without such a class, the components look the same, with two exceptions. A `Button` with a `tone` and `aria-invalid` now shows the red border, and on a touch screen the hover color no longer stays after a tap.

  A class that had no effect before can now show, so check the places that pass `className` to these components. In a `Dialog`, a maximum width without a prefix, such as `max-w-none`, now also applies on a large screen. A maximum width such as `sm:max-w-lg` now also applies between 640 and 767 pixels, where the dialog is a panel in the middle of the bottom edge.

  On a small screen, a width such as `w-[calc(100%-2rem)]` now separates the panel from the sides, and `p-*` and `max-h-*` replace the space that the package keeps for the edges of the phone.

  The focus outline stays above the classes of the application. Use `fd-focus-managed` on a control that draws its own focus.

## 0.13.0

### Minor Changes

- 4c42667: `Dialog`, `Select`, `Combobox`, `DropdownMenu`, `ContextMenu`, `Tooltip`, and `Accordion` now move when they open and close, as their recipes describe. Their classes were there, but nothing defined them. On a small screen, `Dialog` is a bottom panel and moves only when it opens. A person who prefers less motion still sees no animation.

  These components now stay in the page for about 0.1 s after they close, 0.2 s for `Accordion`. They also start transparent. A test must wait until they appear and until they leave.

  The new dependency `tw-animate-css` comes with the package. An application that already imports it can remove its own import.

### Patch Changes

- b5df465: The components look the same when the operating system prefers a light theme. Before, buttons, fields, tabs, switches, and other controls lost part of their dark style there.

  The Tailwind variant `dark:` now always applies in an application that imports `@fradelli/ui/styles.css`, also in its own classes. An application that needs another meaning defines its own `@custom-variant dark` after the import.

- c04fa57: `Sheet`, `Dialog`, and `AlertDialog` give the focus back to a link of an SVG drawing that opened them. Before, the focus was lost when they closed.
- 0f51f8e: The motion duration tokens are now written in seconds, for example `0.12s` instead of `120ms`. The durations are the same. Code that reads these variables as text must accept both units.

## 0.12.0

### Minor Changes

- 2ddc3f2: Build `Sheet`, `AlertDialog`, and `Popover` on Base UI. `Select`, `Combobox`, `DropdownMenu`, `Popover`, and `Tooltip` now open over a `Sheet` and an `AlertDialog`; before, they opened behind it and took no clicks. Escape closes only the overlay on top.

  **Breaking:** the names, `asChild`, and the focus callbacks stay. Check these points:

  - The content of a closed `Sheet` or `AlertDialog` is not in the page, so its state starts again when it opens. Keep the state that must stay in the parent.
  - `SheetContent` and `AlertDialogContent` render a `div` in a portal, not a `<dialog>`. `onCancel` is gone; use `onOpenChange` of the root. Replace the `[open]` and `data-state` selectors with `data-open`.
  - A test finds the content in `document.body`, not in the container of the component.
  - `PopoverContent` has `data-open` instead of `data-state`, and it closes when the focus leaves it.

  In a `Dialog`, Escape also closes only the one on top when two modals are not nested, and does nothing after `preventDefault` in a key handler of the content.

  Add `@fradelli/ui/drag-and-drop`: `DragProvider`, `DragCopy`, `DRAG_TRANSITION`, `dragItemClassName`, and `dropTargetClassName`. It needs `@dnd-kit/dom` and `@dnd-kit/react`, which are optional peer dependencies.

## 0.11.0

### Minor Changes

- cb83dd0: Add vivid shades for all 17 categories, Tailwind utilities and supporting color primitives for gradients and illustrations. Existing category colors stay unchanged.

## 0.10.0

### Minor Changes

- b1b5ed1: Give every category color the same six shades (`100`, `300`, `solid`, `600`, `border`, `subtle`) and add coral, lime, indigo, and magenta. The five pastels gain `--fd-color-category-*` tokens and Tailwind theme names, and `ColorSwatch` and `DistributionBar` accept the four new names. No existing value or token name changes.
- 9afc8ee: Add a loading skeleton to each component that shows loaded content, exported from the same subpath: `ButtonSkeleton`, `BadgeSkeleton`, `AvatarSkeleton`, `CardSkeleton`, `ItemSkeleton`, `InputSkeleton`, and `TableRowSkeleton`. Add `TextSkeleton` to `@fradelli/ui/skeleton`. Each one takes its size from the recipe of its component, so a loading screen needs no typed height. Inside a muted `Item` or an open `Accordion` item, skeletons use the `border` color to stay visible. Existing components keep their API and appearance.
- 3f2054a: Use the light neutral for `primary` and the focus ring instead of yellow. This is a documented breaking change in `0.x`: the value of three public tokens changes, and no name does. Also let a component set its focus ring color through `--fd-ring-color`. The default `Button` and other `primary` fills change from yellow to the light neutral. The Accordion trigger now draws its focus outline inward, so the Accordion no longer clips it.

  - `--fd-color-primary`, `--fd-color-focus-ring`, and `--fd-focus-color` change from `#F2CF63` to `#F4F4F5`.
  - Everything that reads them changes with them: default buttons, links, checked controls, progress, and focus rings.

  Migration: no code change is needed to adopt the neutral. Check each place where the application reads one of these tokens to show a selection or a highlight, and choose a category color there if it needs one. To keep the yellow, set the tokens after importing the package styles:

  ```css
  :root {
    --fd-color-primary: var(--fd-color-category-yellow-solid);
    --fd-color-focus-ring: var(--fd-color-category-yellow-solid);
    --fd-focus-color: var(--fd-color-category-yellow-solid);
  }
  ```

- da7ece1: Add `InfoButton` and `Prose`, a `lilac` variant of `Badge` and tone of `StatusBadge`, and a `surface` option on `TooltipContent`. `surface="glass"` shows the page behind the tooltip and turns solid when the system or `data-fd-transparency="reduce"` asks for less transparency. The default tooltip stays solid.

### Patch Changes

- a49503f: Draw the lines of `Table`, `Accordion`, and `ButtonGroupText` in the `border` color. They used the text color, so they looked almost white. A border color set through `className` still wins.
- 6721aed: Draw the border of a `FieldLabel` that wraps a `Field` in the `border` color instead of the text color. In `Accordion`, give the open item its soft gray background and draw the chevrons at 16px in the muted color, as the recipe asks. The chevrons were 24px, so a closed item is now a few pixels shorter.
- e1bf41b: Draw the invalid state of `Switch` in the `status-destructive` color, as in the other controls. It used the text color, so it looked like keyboard focus.

## 0.9.0

### Minor Changes

- 08c2394: Add `@fradelli/ui/distribution-bar`, a stacked bar that shows how a total is divided between named parts, with a text legend. The consumer passes `parts` (`label`, `count`, and a ColorSwatch palette `color`) and the `emptyText` shown when the total is zero. The bar has an accessible name with every nonzero count, which `aria-label` can replace, and `legend={false}` hides the legend. It is a custom primitive built with package tokens, because the Mira registry has no recipe for it. No dependency is added and existing subpaths do not change.
- 0c0f3a8: Export every icon of the pinned `lucide-react` version from `@fradelli/ui/lucide-icons`. Import icons by name; the `icons` map and namespace lookups stay outside the supported API.
- fc6ead4: Add the Mira form and selection recipes as six new subpaths: `@fradelli/ui/textarea`, `@fradelli/ui/input-group`, `@fradelli/ui/combobox`, `@fradelli/ui/toggle`, `@fradelli/ui/toggle-group`, and `@fradelli/ui/button-group`. They follow the official shadcn/ui Base UI Mira recipes, with the recipe colors mapped to the package tokens. Combobox results come from the consumer: pass the filtered `items` and `filter={null}`. For a ToggleGroup with exactly one selected item, ignore the empty value in `onValueChange`. No dependency is added and existing subpaths do not change.
- 2daa348: Add the Mira navigation and display recipes as six new subpaths: `@fradelli/ui/tabs`, `@fradelli/ui/breadcrumb`, `@fradelli/ui/pagination`, `@fradelli/ui/avatar`, `@fradelli/ui/spinner`, and `@fradelli/ui/empty`. They follow the official shadcn/ui Base UI Mira recipes, with the recipe colors mapped to the package tokens. The consumer writes every label: `Breadcrumb`, `Pagination`, and `Spinner` require `aria-label`; `PaginationPrevious` and `PaginationNext` require `text` and `aria-label`; `BreadcrumbEllipsis` and `PaginationEllipsis` require `label`. No dependency is added and existing subpaths do not change.

## 0.8.1

### Patch Changes

- e82f761: Show the Fradelli logo in the package README.

## 0.8.0

### Minor Changes

- ca10a01: Require consumer-supplied close labels on Dialog and Toast. This is a documented breaking change in `0.x`: no close control ships English copy anymore.

  - `DialogContent` requires `closeLabel` while it renders its corner close button, which is the default. The label replaces the hardcoded `Close` screen reader text.
  - `DialogFooter` requires `closeLabel` when `showCloseButton` is set. The label replaces the hardcoded visible `Close` text.
  - `Toaster` requires `closeLabel`. The `Close toast` default is removed.
  - `ToastClose` requires `aria-label`. The hardcoded `Close toast` name is removed.
  - The new `DialogContentProps`, `DialogFooterProps`, `ToasterProps`, and `ToastCloseProps` types describe these contracts.

  Migration: pass each label from the application's i18n messages. TypeScript reports every call site that omits one.

  ```tsx
  <DialogContent closeLabel={messages.close}>...</DialogContent>
  <DialogContent showCloseButton={false}>...</DialogContent>
  <DialogFooter showCloseButton closeLabel={messages.close} />
  <Toaster closeLabel={messages.dismissNotification} />
  <ToastClose aria-label={messages.dismissNotification} />
  ```

  To keep the previous English copy, pass `closeLabel="Close"` to Dialog and `closeLabel="Close toast"` to `Toaster`.

- 96d9587: Make `tailwindcss` (`>=4.3.0 <5`) a required peer dependency. The package CSS uses Tailwind theme variables and the components ship Tailwind class names that the consumer build compiles, so the package cannot be styled without Tailwind CSS 4. Package managers now report a missing peer when Tailwind CSS is not installed; consumers that already install `tailwindcss` need no change.

### Patch Changes

- 3620791: Highlight `DropdownMenuShortcut` and `ContextMenuShortcut` in the foreground color when their menu item is focused or highlighted. The shortcuts referenced group names that the menu items never declared, so the highlight never applied.
- 296dc31: License the package under MIT and add public npm distribution for token-free installation of exact versions.

## 0.7.0

### Minor Changes

- 52b4af2: Add the official Base Mira toast recipe with Lucide icons and a configurable dismiss label.
- 52b4af2: Add ColorSwatch, a reusable rounded-square palette sample with decorative and accessible labeled modes, exported from @fradelli/ui/color-swatch.
- 52b4af2: Export the Base Mira context menu with shared surface tokens and Lucide icons.
- 52b4af2: Export the Base Mira Kbd primitive and use shared elevated surfaces for tooltips with legible shortcut keycaps.
- 52b4af2: Add the Base UI Mira accordion primitive and its public subpath.
- 52b4af2: Adopt Mira form and button styles and expose the Base UI dialog and checkbox through dedicated package entries.
  Export semantic button colors and apply Mira sizing to navigation links.
  Apply Mira card typography and support interactive titles through composition.
- 52b4af2: Add the official Mira Item primitive (default, outline, and muted variants) and a
  generic StatusIndicator with opt-in pulse and reduced-motion support. Consumers
  keep persistent placement, navigation, timers, and application state.
  Provide an icon-touch Button size and an explicit Lucide Trash2 export for the
  independent action without importing an icon library directly in the consumer.
- 52b4af2: Export Mira native select, dropdown menu and collapsible components for shared forms and disclosures.
- 52b4af2: Add the Base UI Mira Select primitive at `@fradelli/ui/select`, with Lucide icons, shared tokens, native form serialization, and keyboard interaction. Existing NativeSelect and Phosphor entry points remain compatible.
- 52b4af2: Adopt the official Base Mira Switch recipe and bottom-anchored mobile modal presentation. Preserve status indicator halo space.

  **Breaking in 0.x — Switch.** `Switch` now renders the Base UI switch (`<span role="switch">` with a hidden input) instead of a native `<button>`, and its props are `Switch.Root.Props` from `@base-ui/react/switch` plus `size` (`"sm" | "default"`).

  - `checked` is no longer required. Pass `checked` with `onCheckedChange(checked)` for a controlled switch, or `defaultChecked` for an uncontrolled one. Replace `onClick` toggling with `onCheckedChange`.
  - `type` is no longer accepted. The switch never submits a form; use `name` and `value` when the state must be posted with a form.
  - `aria-label` is no longer required by the type. Keep an accessible name through `aria-label`, `aria-labelledby` or an associated label.
  - Disabled state is exposed as `aria-disabled="true"` and `data-disabled`, not the native `disabled` attribute. Style with `data-disabled` and assert with `aria-disabled` in tests.
  - Checked state is exposed as `data-checked` / `data-unchecked` instead of `data-state="checked" | "unchecked"`.

- 52b4af2: Add Table and Progress from the official shadcn/ui Mira recipes (Base UI registry), exported from @fradelli/ui/table and @fradelli/ui/progress.
- 52b4af2: Export the Base Mira tooltip and share item typography and interaction states across dropdown and context menus.

## 0.6.0

### Minor Changes

- 2fdf58f: Expose every canonical icon from the pinned Phosphor 2.1.10 SSR catalog through individual public entry points such as `@fradelli/ui/icons/Trash`. Keep the aggregate icon entry point, `IconProps`, `BarbellIcon`, and `ForkKnifeIcon` compatible. Add a deterministic catalog generator, closed artifact validation, representative Storybook examples, and consumer fixtures. Applications should prefer individual imports to keep development module graphs small; no dynamic icon registry or React Context is shipped.

### Patch Changes

- 2fdf58f: Show a pointer cursor for enabled Button variants and composed links, retaining the disabled cursor and interaction guards. Make the primary hover background subtly translucent at 98% instead of darkening the entire control with a brightness filter. Text, icon, focus, and size/variant composition remain intact. Validate the actual cursor and background alpha in Storybook.

## 0.5.1

### Patch Changes

- c67509d: Translate package metadata and repository documentation into English, and standardize future project content in English.

## 0.5.0

### Minor Changes

- 5478cfa: Adopt the portfolio's approved glass visual language as the shared foundation. Card uses glass by default, with `surface="solid"` as an opaque option; CardTitle and SheetTitle adopt the title hierarchy, and Input receives a 60% elevated background.

  Breaking visual change in 0.x: review contrast, composition, and spacing before upgrading. Includes public surface and typography tokens and classes, an opaque fallback, and reduced-transparency support. See `docs/governance/glass-migration.md`. The staged release was approved with the portfolio as the validated consumer; the other applications require their own validation before upgrading. See ADR 0005.

  Standardize composition across surfaces: Card now owns root padding (24px/default, 16px/sm), with no horizontal padding on slots; section and body roles use 24/32 and 16/24. Adds display/interface/label roles, Sheet, Alert, PendingButton, Switch, RadioGroup, and Popover fixes, plus family-based stories. Text Buttons use a minimum height and allow wrapping; AlertAction occupies a reserved row. These visual changes require reviewing consumer overrides.

  Also fixes native validity for a required RadioGroup with no selection: internal inputs no longer use readOnly, preserve FormData, and direct invalid focus to a visible item. Localized messages remain the consumer's responsibility.

## 0.4.0

### Minor Changes

- ae46423: Replace Radix-backed primitives with accessible native implementations and add generic Popover and RadioGroup components.
- 2dd2eaf: Add generic accessible AlertDialog, LoadingRegion, PendingButton, and StatusBadge primitives.

## 0.3.0

### Minor Changes

- 2f43398: Add NavigationItem as a navigation-link primitive with an active state, visible focus, and a minimum touch target. Export BarbellIcon and ForkKnifeIcon through an explicit subpath, reusing Phosphor without new dependencies.

## 0.2.0

### Minor Changes

- 09488a8: Add the accessible `Switch` primitive with controlled, disabled, and visible-focus states.

## 0.1.0

### Minor Changes

- 1d695cb: Add the `cn` helper and the first shared primitives with explicit subpaths, accessibility tests, and validation with npm and pnpm consumers.
- 858657f: Add the dark-first visual foundation with DTCG tokens, Inter through a consumer variable, and CSS compatible with Tailwind 4.

All relevant `@fradelli/ui` changes are recorded in this file by Changesets automation.
