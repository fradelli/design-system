| empty | Present | Official Base Mira recipe; `muted` mapped to `surface-interactive`; see "Navigation and display recipes". || spinner | Present | Official Base Mira recipe; required `aria-label`; see "Navigation and display recipes". || avatar | Present | Official Base Mira recipe; `muted` mapped to `surface-interactive`; see "Navigation and display recipes". || pagination | Present | Official Base Mira recipe; required labels; admitted without a consumer (maintainer exception); see "Navigation and display recipes". || breadcrumb | Present | Official Base Mira recipe; required labels; see "Navigation and display recipes". || tabs | Present | Official Base Mira recipe; admitted without a consumer (maintainer exception); see "Navigation and display recipes". |# Base UI catalog inventory

Scope: shadcn/ui Base UI, Mira, preset `b1HwjY1BI0`. The [official registry](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/bases/base/ui/_registry.ts) contains 65 named registry:ui entries. The [CLI manifest](https://github.com/shadcn-ui/ui/blob/main/packages/shadcn/package.json) reports version 4.23.0. The CLI was not executed. [Mira style source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/styles/style-mira.css).

The local Select candidate has source, an explicit export, packed modules and a Storybook family for 20 registry names. None of the existing registry-named source directories lacks an export. Browser acceptance is pending. Distribution here refers to the local candidate tarball.

| Registry item    | Source / export / tarball / story | Recipe review                                                                                              |
| ---------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| accordion        | Absent                            | Pending                                                                                                    |
| alert            | Present                           | Existing implementation, compatibility review pending                                                      |
| alert-dialog     | Present                           | Existing implementation, compatibility review pending                                                      |
| aspect-ratio     | Absent                            | Pending                                                                                                    |
| avatar           | Absent                            | Pending                                                                                                    |
| badge            | Present                           | Existing implementation, compatibility review pending                                                      |
| breadcrumb       | Absent                            | Pending                                                                                                    |
| button           | Present                           | Mira implementation, final acceptance pending                                                              |
| button-group | Present | Official Base Mira recipe; `muted` mapped to `surface-interactive`; see "Form and selection recipes". |
| calendar         | Absent                            | Pending                                                                                                    |
| card             | Present                           | Existing implementation, compatibility review pending                                                      |
| carousel         | Absent                            | Pending                                                                                                    |
| chart            | Absent                            | Pending                                                                                                    |
| checkbox         | Present                           | Mira implementation, final acceptance pending                                                              |
| collapsible      | Present                           | Mira implementation, final acceptance pending                                                              |
| combobox | Present | Official Base Mira recipe; `popover` and `accent` mapped; see "Form and selection recipes". |
| command          | Absent                            | Pending                                                                                                    |
| context-menu     | Absent                            | Pending                                                                                                    |
| dialog           | Present                           | Mira implementation, final acceptance pending                                                              |
| drawer           | Absent                            | Pending                                                                                                    |
| dropdown-menu    | Present                           | Mira implementation, final acceptance pending                                                              |
| empty            | Absent                            | Pending                                                                                                    |
| field            | Present                           | Mira implementation, final acceptance pending                                                              |
| form             | No recipe files                   | The official Base registry declares this name and type only.                                               |
| hover-card       | Absent                            | Pending                                                                                                    |
| input            | Present                           | Mira implementation, final acceptance pending                                                              |
| input-group | Present | Official Base Mira recipe; `ring` and `destructive` mapped; see "Form and selection recipes". |
| input-otp        | Absent                            | Pending                                                                                                    |
| item             | Present                           | Official Mira recipe (default, outline and muted variants); artifact and Storybook verified in the persistent-status iteration |
| label            | Present                           | Existing implementation, compatibility review pending                                                      |
| menubar          | Absent                            | Pending                                                                                                    |
| navigation-menu  | Absent                            | Pending                                                                                                    |
| pagination       | Absent                            | Pending                                                                                                    |
| popover          | Present                           | Existing implementation, compatibility review pending                                                      |
| progress         | Present                            | Official Base Mira recipe; `muted` mapped to `surface-interactive`; unit tests and Storybook added.                                                                                                           |
| radio-group      | Present                           | Existing implementation, compatibility review pending                                                      |
| resizable        | Absent                            | Pending                                                                                                    |
| scroll-area      | Absent                            | Pending                                                                                                    |
| select           | Present                           | Mira implementation, final acceptance pending                                                              |
| separator        | Present                           | Existing implementation, compatibility review pending                                                      |
| sheet            | Present                           | Existing implementation, compatibility review pending                                                      |
| sidebar          | Absent                            | Pending                                                                                                    |
| skeleton         | Present                           | Existing implementation; component skeletons added, see "Loading skeletons". |
| slider           | Absent                            | Pending                                                                                                    |
| sonner           | Absent                            | Pending                                                                                                    |
| spinner          | Absent                            | Pending                                                                                                    |
| switch           | Present                           | Existing implementation, compatibility review pending                                                      |
| table            | Present                            | Official Base Mira recipe; `muted` mapped to `surface-interactive`; unit tests and Storybook added.                                                                                                           |
| tabs             | Absent                            | Pending                                                                                                    |
| textarea | Present | Official Base Mira recipe; `ring` and `destructive` mapped; see "Form and selection recipes". |
| toast            | Present                           | Official Base Mira recipe, Lucide icons, localized dismiss label; unit interaction test verified.          |
| toggle | Present | Official Base Mira recipe; `muted`, `ring` and `destructive` mapped; see "Form and selection recipes". |
| toggle-group | Present | Official Base Mira recipe; orientation variants rewritten; see "Form and selection recipes". |
| tooltip          | Absent                            | Pending                                                                                                    |
| kbd              | Absent                            | Pending                                                                                                    |
| native-select    | Present                           | Mira implementation, final acceptance pending                                                              |
| direction        | Absent                            | Pending                                                                                                    |
| attachment       | Absent                            | Pending                                                                                                    |
| bubble           | Absent                            | Pending                                                                                                    |
| message-scroller | Absent                            | Pending                                                                                                    |
| questionnaire    | Absent                            | Pending                                                                                                    |
| marker           | Absent                            | Pending                                                                                                    |
| trace            | Absent                            | Pending                                                                                                    |
| code-block       | Absent                            | Pending                                                                                                    |
| message          | Absent                            | Pending                                                                                                    |

### Table and Progress

`@fradelli/ui/table` and `@fradelli/ui/progress` follow the official Base UI Mira recipes, read from the compiled `base-mira` registry items without running the CLI. The only adaptation maps the upstream `muted` color to the package `surface-interactive` token, as in Item and Kbd. Progress uses `@base-ui/react/progress`, already a dependency. Consumers name it with `ProgressLabel` or `aria-label`. Their first consumer is Kaizen's local roadmap view. Both are fundamental primitives and additive minor releases.

### Loading skeletons

The Mira registry has one generic `skeleton` recipe. The package keeps it and adds `TextSkeleton` and one skeleton for each component that shows loaded content: Button, Badge, Avatar, Card, Item, Input, and Table rows. They are custom, reuse the recipe of their component, and add no dependency. The consumer is Kaizen, for its loading screens.

Components with fixed content and components that open on demand get no skeleton. Other controls, such as Select, Textarea, Checkbox, and Switch, get none until a consumer needs one. Tabs, Breadcrumb, Prose, and Field render for real, with skeletons only in place of the missing content.

One color differs from the recipe: inside `Item` with `variant="muted"` and inside an open Accordion item, skeletons use `border` instead of `surface-interactive`, because the background is the same color at 50% and hid them. Both recipes set it through `--fd-skeleton-fill`.

### Form and selection recipes

`@fradelli/ui/textarea`, `input-group`, `combobox`, `toggle`, `toggle-group`, and `button-group` follow the official Base UI Mira recipes, read from `https://ui.shadcn.com/r/styles/base-mira/<name>.json` without running the CLI. They add no dependency: they use `@base-ui/react`, `class-variance-authority`, and `lucide-react`, which the package already has. Their first consumers are the playbook roadmap viewer (search box and project filter) and a Suna prototype combobox. All six are fundamental primitives and additive minor releases.

Color mapping, done by hand until DS-E03-T02 adds the shadcn token aliases:

| Recipe class | Package token | Components |
| --- | --- | --- |
| `muted` | `surface-interactive` | Toggle, ToggleGroup, ButtonGroupText |
| `accent`, `accent-foreground` | `surface-interactive`, `foreground` | ComboboxItem |
| `popover`, `popover-foreground` | `surface-elevated`, `foreground` | ComboboxContent |
| `ring` | `focus-ring` | Textarea, InputGroup, Toggle, ComboboxChips |
| `destructive` | `status-destructive` | Textarea, InputGroup, Toggle, ComboboxChips |
| `input`, `border`, `muted-foreground`, `foreground` | Same name | All |

Other differences from the recipes:

- Imports use this package: relative `.js` paths, `cn` from `src/lib/cn.ts`, and `@base-ui/react/<part>` subpaths. Combobox imports `@base-ui/react/combobox` instead of the `@base-ui/react` root.
- The icon placeholder uses the Lucide names `ChevronDownIcon`, `XIcon`, and `CheckIcon`, marked `aria-hidden`.
- Controls that draw their own focus ring (Textarea, Toggle) add `fd-focus-managed`, as Input does, so the global outline does not double the ring.
- The package Button is a native button without the Base UI `render` prop. ComboboxInput therefore renders `ComboboxTrigger` with `render={<InputGroupButton />}`, the reverse of the recipe nesting. The DOM, `data-slot="input-group-button"`, and classes match the recipe.
- ButtonGroupSeparator uses the package Separator, which sets `data-orientation` and is decorative by default. The recipe `data-horizontal` and `data-vertical` variants are written as `data-[orientation=…]`. ToggleGroup and ToggleGroupItem do the same for `data-vertical` and `group-data-horizontal/toggle-group`.
- ToggleGroup also passes `orientation` to the Base UI group, so the arrow keys follow a vertical layout. The recipe sets only `data-orientation`.
- Toggle, ToggleGroup, and ToggleGroupItem accept the Base UI function form of `className`; ToggleGroup also accepts the function form of `style`.
- ButtonGroup adds `"use client"` because ButtonGroupText calls the Base UI `useRender` hook.
- Toggle adds `cursor-default`, as Button does.

Behavior to know when composing:

- Combobox keeps filtering in the consumer: pass the filtered `items` and `filter={null}`. Each ComboboxItem takes any children, so a result can show a secondary text.
- With the default `loopFocus`, the arrow keys wrap through the input: one step past either end leaves no result highlighted, and the next step continues at the other end.
- In single mode, Base UI ToggleGroup emits an empty array when the pressed item is pressed again. For a segmented control, ignore that value in `onValueChange` so exactly one item stays selected.

Admission checklist ([component admission](component-admission.md#required-checklist)), the same answers for all six:

1. Visual function names: yes.
2. No app DTO, schema, route, permission, or status in the props: yes.
3. Works without Next.js or a consumer provider: yes.
4. Product differences through composition, slots, tokens, or `className`: yes, no product flag.
5. Real use in both products: not required, fundamental primitives.
6. Keyboard, focus, disabled, and error states are testable: yes, covered by unit and Storybook tests. Loading does not apply.
7. Maintainable under SemVer: yes, the API is the recipe API.
8. No copy, navigation, authorization, or business rule: yes. Labels, empty text, results, and filtering stay in the consumer.

### Navigation and display recipes

`@fradelli/ui/tabs`, `breadcrumb`, `pagination`, `avatar`, `spinner`, and `empty` follow the official Base UI Mira recipes, read from `https://ui.shadcn.com/r/styles/base-mira/<name>.json` on 2026-12-02 without running the CLI. Each component exports every part of its recipe. They add no dependency: they use `@base-ui/react`, `class-variance-authority`, and `lucide-react`, which the package already has. All six are additive minor releases.

Consumers and admission:

- `breadcrumb` replaces the breadcrumbs that the playbook roadmap viewer builds by hand (`crumb` in `viewer/app.js`).
- `avatar` replaces the initials avatar that Suna draws by hand (`optionAvatar` in the app shell context switcher).
- `spinner` and `empty` are parts of what replaces PendingButton and LoadingRegion in DS-E03-T07 and DS-E03-T08. They moved here from DS-E03-T06 by the maintainer's decision of 2026-12-01. PendingButton and LoadingRegion do not change in this release.
- `tabs` and `pagination` have no consumer today. The maintainer admitted them on 2026-12-01 as an exception to the DS-E03 scope, because they are widely used: [Component Gallery](https://component.gallery/components/) lists 80 examples of tabs and 48 of pagination, read on 2026-12-01.

Color mapping, done by hand until DS-E03-T02 adds the shadcn token aliases:

| Recipe class | Package token | Components |
| --- | --- | --- |
| `muted` | `surface-interactive` | TabsList, AvatarFallback, AvatarGroupCount, EmptyMedia |
| `ring` | `focus-ring` | TabsTrigger |
| `background`, `foreground`, `muted-foreground`, `input`, `border`, `primary`, `primary-foreground` | Same name | All |

Other differences from the recipes:

- Imports use this package: relative `.js` paths, `cn` from `src/lib/cn.ts`, and `@base-ui/react/<part>` subpaths.
- The icon placeholder uses the Lucide names `ChevronRightIcon` (BreadcrumbSeparator, PaginationNext), `ChevronLeftIcon` (PaginationPrevious), `MoreHorizontalIcon` (BreadcrumbEllipsis, PaginationEllipsis), and `Loader2Icon` (Spinner). `cn-rtl-flip` is written as `rtl:rotate-180`, because the package has no `cn-rtl-flip` rule.
- The consumer owns every label. The recipe English defaults are removed and these props are required: `aria-label` on Breadcrumb, Pagination, and Spinner (recipe: "breadcrumb", "pagination", "Loading"); `text` and `aria-label` on PaginationPrevious and PaginationNext (recipe: "Previous", "Next", "Go to previous page", "Go to next page"); and `label` on BreadcrumbEllipsis and PaginationEllipsis (recipe: "More", "More pages"). This follows the required close labels of DS-E02-T02.
- BreadcrumbEllipsis and PaginationEllipsis are no longer `aria-hidden`: the recipe hid their screen-reader text along with the icon. The icon alone is hidden, so `label` is read.
- Pagination drops the recipe `role="navigation"`, which repeats the implicit role of `nav`.
- The package Button is a native button with `asChild` instead of the Base UI `render` prop. PaginationLink therefore renders `<Button asChild><a /></Button>`. The DOM, `data-slot="pagination-link"`, `aria-current`, and classes match the recipe.
- Tabs, TabsList, and TabsTrigger write the `data-horizontal`, `data-vertical`, `group-data-horizontal/tabs`, and `group-data-vertical/tabs` variants as `data-[orientation=…]`, the attribute Base UI sets. Tabs also passes `orientation` to the Base UI root, so the arrow keys follow a vertical layout.
- TabsTrigger adds `fd-focus-managed` and `cursor-default`, as Button does, so the global outline does not double its focus ring. TabsContent drops the recipe `outline-none`, so a focused panel keeps the package focus outline.
- Tabs, Avatar, AvatarImage, and AvatarFallback accept the Base UI function form of `className`.
- Breadcrumb adds `"use client"` because BreadcrumbLink calls the Base UI `useRender` hook.
- Spinner adds `motion-reduce:animate-none`, so the rotation stops with reduced motion even where the global reduced-motion rule is not loaded.
- EmptyTitle writes `cn-font-heading` as the package `font-heading` utility, as CardTitle does. EmptyDescription types its props as `div`, the element it renders; the recipe types them as `p`.

Behavior to know when composing:

- The arrow keys move the focus through every tab and wrap at the ends. Base UI keeps a disabled tab focusable, as the ARIA tabs pattern allows, but never activates it; the task text asked for focus between enabled tabs only, and this package keeps the Base UI behavior instead of overriding its keyboard handling. The maintainer accepted this difference on 2026-12-02.
- PaginationPrevious and PaginationNext show `text` from the `sm` breakpoint only; below it the accessible name comes from `aria-label`.
- BreadcrumbPage is a `span` with `role="link"`, `aria-disabled="true"`, and `aria-current="page"`, as in the recipe. Put it in the last BreadcrumbItem.
- AvatarFallback shows while the image is missing, loading, or failed. Pass the initials or an icon as its children.
- Spinner is an `svg` with `role="status"`. Do not put it inside another live region, such as LoadingRegion, or the status is read twice.

Admission checklist ([component admission](component-admission.md#required-checklist)), the same answers for all six:

1. Visual function names: yes.
2. No app DTO, schema, route, permission, or status in the props: yes. Links take `href` or a custom element from the consumer.
3. Works without Next.js or a consumer provider: yes.
4. Product differences through composition, slots, tokens, or `className`: yes, no product flag.
5. Real use in both products: not required for fundamental primitives. Breadcrumb, Avatar, Spinner, and Empty have the consumers above; Tabs and Pagination are the recorded exception.
6. Keyboard, focus, disabled, and loading states are testable: yes, covered by unit and Storybook tests. Error applies only to Avatar, whose failed image shows the fallback.
7. Maintainable under SemVer: yes, the API is the recipe API plus the required labels.
8. No copy, navigation, authorization, or business rule: yes. Labels, page numbers, routes, and empty text stay in the consumer.

There is no official typography, prose or Markdown recipe in the Base registry. [Prose](#prose) is the package's own; Markdown parsing stays in the consumer.

### Color swatch

`@fradelli/ui/color-swatch` is a custom fundamental visual primitive, not an upstream Mira component. It displays a 12 px square with the shared 4 px corner radius and palette tokens. Its first consumer is Kaizen's color menu. `color` accepts neutral and the seventeen category colors of [ADR 0009](../decisions/0009-complete-category-palette.md). It is decorative beside a text label; standalone samples require `aria-label` or `aria-labelledby`. It is noninteractive and adds no dependencies. Applications own selection, persistence, and the meaning of each color. This additive API is a minor release.

### Distribution bar

`@fradelli/ui/distribution-bar` is a custom fundamental visual primitive, not an upstream Mira component. It draws a stacked bar that shows how a total is divided between named parts, with a text legend below it. Its first consumer is the playbook roadmap viewer, whose overview and epic pages draw this bar by hand (`stackedBar` and `statusLegend` in `viewer/app.js`, task PB-E03-T08).

Exception: the Base Mira registry has no recipe for a stacked bar, and its `chart` recipe adds `recharts`. The maintainer decided on 2026-12-01 to build the bar with package tokens instead, as a recorded exception to the Mira recipes, and without any new dependency. A bar of plain elements needs no chart library: it has no axes, tooltips, scales, or animation.

API and behavior:

- `parts` lists `{ label, count, color }` in display order. `color` takes the ColorSwatch palette names (neutral and the seventeen category colors of [ADR 0009](../decisions/0009-complete-category-palette.md)), and both components read the tokens from the same internal map in `src/lib/palette.ts`.
- Each segment is as wide as its share of the total. A part whose count is zero has no segment. Negative and non-finite counts count as zero.
- The legend shows every part, zero included, as a ColorSwatch, the label, and the count in text. `legend={false}` hides it, for example on repeated rows that share one legend.
- The bar has `role="img"` and an accessible name made of each nonzero part as `label: count`, so every count is readable without color even without the legend. `aria-label` replaces that name, for example to change the wording or the language.
- When the total is zero, the bar shows the consumer's `emptyText` instead of the segments and the legend, and computes no width.
- It has no state and no `"use client"`, so it renders on the server.

Admission checklist ([component admission](component-admission.md#required-checklist)):

1. Visual function names: yes. The name describes a distribution, not what is counted.
2. No app DTO, schema, route, permission, or status in the props: yes. Parts are plain label, count, and palette color.
3. Works without Next.js or a consumer provider: yes.
4. Product differences through composition, tokens, or `className`: yes, no product flag.
5. Real use in both products: not required for a fundamental primitive. The first consumer is the roadmap viewer.
6. Keyboard, focus, disabled, loading, error, and reduced-motion states are testable: it is noninteractive and has no motion; the zero total is its only edge state, covered by unit and Storybook tests.
7. Maintainable under SemVer: yes. This additive API is a minor release.
8. No copy, navigation, authorization, or business rule: yes. Labels, counts, colors, their order, and the empty text stay in the consumer.

### Tooltip surface

`TooltipContent` accepts `surface`: `solid` (default, the recipe look) or `glass`. Glass paints the popup and its arrow with the surface color at 50% and blurs the page behind by 4 px, with the glass border and shadow. The values are the `surface.glass.tooltipBackground` and `surface.glass.tooltipBlur` tokens; the Card glass, 80% with 12 px, looks solid over a card of the same color. Glass turns solid without `backdrop-filter` support, with `prefers-reduced-transparency: reduce`, with `:root[data-fd-transparency="reduce"]`, and in forced colors. Use it over the dark surfaces of the package; over light artwork, use `solid`, because the text loses contrast.

### Lilac badge

`Badge` has a `lilac` variant and `StatusBadge` a `lilac` tone, with the structure of the other tones: subtle background, border, and foreground text, from `color.category.lilac`. The name describes the color. The consumer decides what it means, for example a blocked item.

### Info button

`@fradelli/ui/info-button` is a composition of the package Button and Tooltip, not an upstream Mira component. It shows a help text after a title or a label. Its first consumer is the playbook roadmap viewer, which builds it by hand (`InfoTip` in `viewer/src/components/pieces.tsx`).

- `aria-label` is required and names the button. `children` is the help text. `side`, `align`, and `surface` go to the tooltip; the other props go to the Button, which defaults to `variant="ghost"` and `size="icon-xs"`.
- The text is always in the page as a hidden description linked by `aria-describedby`, so a screen reader announces it with the tooltip closed. Do not put an element with an `id` or an interactive element in it: the text renders twice, and a tooltip cannot receive focus.
- The tooltip opens on hover, on keyboard focus, and on press, so the text is reachable by touch. Escape or a press outside closes it.
- The text wraps, up to 20rem or the viewport width.
- The tooltip is `solid` by default, like `TooltipContent`. Pass `surface="glass"` for the look of the roadmap viewer.

### Prose

`@fradelli/ui/prose` styles the plain HTML of a document: headings, paragraphs, lists, links, code, quotes, and rules. The Base Mira registry has no typography recipe. Its first consumer is the playbook roadmap viewer (`.prose-roadmap` in `viewer/src/styles.css`).

- `Prose` renders a `div`, or its child element with `asChild`. `inline` renders a `span` that styles only links and code, for a sentence outside a document.
- The styles are scoped to the component and use package tokens. An element with a `data-slot`, which every package component has, keeps its own style, so Table, Checkbox, or Button fit inside.
- `data-check` on a list item removes its marker, for a checklist item that starts with a Checkbox.
- The consumer renders the elements. The component does not parse Markdown, sanitize HTML, or add a dependency. Give a `pre` that can scroll `tabIndex={0}`, so the keyboard reaches it.
- Behavior that depends on the page stays in the consumer, for example `scroll-margin-top` on headings under a sticky header.
- It has no state and no `"use client"`, so it renders on the server.

### Admission of InfoButton and Prose

The owner approved both on 2026-12-22 (DS-E02-T13) with one consumer; that approval is the recorded justification for item 5 of the [admission checklist](component-admission.md#required-checklist). The answers are the same for both:

1. Visual function names: yes.
2. No app DTO, schema, route, permission, or status in the props: yes.
3. Works without Next.js or a consumer provider: yes. A TooltipProvider is optional.
4. Product differences through composition, tokens, or `className`: yes, no product flag.
5. Real use in both products: no. One consumer, approved by the owner as an exception.
6. States are testable: focus, press, Escape, and reduced transparency for InfoButton, covered by unit and Storybook tests. Prose is noninteractive.
7. Maintainable under SemVer: yes. Both are additive minor releases without a new dependency. To roll back, a consumer returns to the previous exact version.
8. No copy, navigation, authorization, or business rule: yes. The label, the text, and the document stay in the consumer.

### Context menu

The `@fradelli/ui/context-menu` export follows the official Base Mira registry recipe, using shared surface tokens and Lucide icons. Admitted as a fundamental primitive for pointer and keyboard action menus. Source: https://ui.shadcn.com/r/styles/base-mira/context-menu.json.

### Tooltip and shared menu items

The `@fradelli/ui/tooltip` export follows the official Base Mira Tooltip recipe. Context-menu actions reuse the dropdown item components and shared menu classes so typography, spacing, and highlighted states remain consistent. Source: https://ui.shadcn.com/r/styles/base-mira/tooltip.json.
