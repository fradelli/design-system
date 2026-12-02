---
"@fradelli/ui": minor
---

Add the Mira navigation and display recipes as six new subpaths: `@fradelli/ui/tabs`, `@fradelli/ui/breadcrumb`, `@fradelli/ui/pagination`, `@fradelli/ui/avatar`, `@fradelli/ui/spinner`, and `@fradelli/ui/empty`. They follow the official shadcn/ui Base UI Mira recipes, with the recipe colors mapped to the package tokens. The consumer writes every label: `Breadcrumb`, `Pagination`, and `Spinner` require `aria-label`; `PaginationPrevious` and `PaginationNext` require `text` and `aria-label`; `BreadcrumbEllipsis` and `PaginationEllipsis` require `label`. No dependency is added and existing subpaths do not change.
