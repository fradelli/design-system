# Base UI catalog inventory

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
| skeleton         | Present                           | Existing implementation, compatibility review pending                                                      |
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

There is no official typography, prose or Markdown recipe in the Base registry; rich-text styling stays in the consumer.

### Color swatch

`@fradelli/ui/color-swatch` is a custom fundamental visual primitive, not an upstream Mira component. It displays a 12 px square with the shared 4 px corner radius and palette tokens. Its first consumer is Kaizen's color menu. `color` accepts neutral, the eight categorical colors, and the five pastel colors. It is decorative beside a text label; standalone samples require `aria-label` or `aria-labelledby`. It is noninteractive and adds no dependencies. Applications own selection, persistence, and the meaning of each color. This additive API is a minor release.

### Context menu

The `@fradelli/ui/context-menu` export follows the official Base Mira registry recipe, using shared surface tokens and Lucide icons. Admitted as a fundamental primitive for pointer and keyboard action menus. Source: https://ui.shadcn.com/r/styles/base-mira/context-menu.json.

### Tooltip and shared menu items

The `@fradelli/ui/tooltip` export follows the official Base Mira Tooltip recipe. Context-menu actions reuse the dropdown item components and shared menu classes so typography, spacing, and highlighted states remain consistent. Source: https://ui.shadcn.com/r/styles/base-mira/tooltip.json.
