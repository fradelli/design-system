import { readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import * as publicApi from "@fradelli/ui";
import { Alert, AlertTitle } from "@fradelli/ui/alert";
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Card, CardContent } from "@fradelli/ui/card";
import { cn } from "@fradelli/ui/cn";
import { Field, FieldLabel } from "@fradelli/ui/field";
import { Input } from "@fradelli/ui/input";
import { Label } from "@fradelli/ui/label";
import { NavigationItem } from "@fradelli/ui/navigation-item";
import { Popover } from "@fradelli/ui/popover";
import { RadioGroup } from "@fradelli/ui/radio-group";
import { BarbellIcon, ForkKnifeIcon } from "@fradelli/ui/icons";
import { Separator } from "@fradelli/ui/separator";
import * as sheetApi from "@fradelli/ui/sheet";
import { Skeleton } from "@fradelli/ui/skeleton";
import { Select, SelectTrigger, SelectValue } from "@fradelli/ui/select";

const selectMarkup = renderToStaticMarkup(
  createElement(
    Select,
    { name: "choice", defaultValue: "first", items: { first: "First" } },
    createElement(SelectTrigger, { "aria-label": "Choice" }, createElement(SelectValue)),
  ),
);
if (!selectMarkup.includes('name="choice"') || !selectMarkup.includes('value="first"')) {
  throw new Error("Select lost its initial form value in the distributed artifact.");
}

if (Object.keys(publicApi).length !== 0) throw new Error("A API raiz deve permanecer vazia.");
if (Object.keys(sheetApi).length !== 10) throw new Error("Entrypoint Sheet incompleto.");
const markup = renderToStaticMarkup(
  createElement(
    Card,
    null,
    createElement(
      CardContent,
      null,
      createElement(Alert, null, createElement(AlertTitle, null, "Portable")),
      createElement(Badge, null, "Ready"),
      createElement(Button, null, "Continue"),
      createElement(
        NavigationItem,
        { href: "#first", "aria-label": "First", "aria-current": "page" },
        createElement(BarbellIcon, { "aria-hidden": true }),
      ),
      createElement(
        NavigationItem,
        { href: "#second", "aria-label": "Second" },
        createElement(ForkKnifeIcon, { "aria-hidden": true }),
      ),
      createElement(
        Field,
        null,
        createElement(FieldLabel, { htmlFor: "value" }, "Value"),
        createElement(Input, { id: "value" }),
      ),
      createElement(Label, { htmlFor: "other" }, "Other"),
      createElement(Separator),
      createElement(
        RadioGroup.Root,
        { defaultValue: "north", "aria-label": "Court" },
        createElement(RadioGroup.Item, { value: "north" }, "North"),
      ),
      createElement(Popover.Root, null, createElement(Popover.Trigger, null, "More")),
      createElement(Skeleton),
    ),
  ),
);
if (!markup.includes("Portable")) throw new Error("Static primitives did not render.");
if (cn("px-2", "px-4") !== "px-4") throw new Error("The cn helper returned an invalid result.");
const stylesheet = import.meta.resolve("@fradelli/ui/styles.css");
const css = await readFile(new URL(stylesheet), "utf8");
if (!css.includes("--fd-color-background")) throw new Error("The CSS entry point is invalid.");
const compiled = await readFile("output.css", "utf8");
// The recipes use motion classes that Tailwind does not have, so the package must bring them.
if (!/@keyframes enter\b/.test(compiled) || !/@keyframes exit\b/.test(compiled)) {
  throw new Error("The motion classes of the components have no style in the consumer CSS.");
}
for (const expected of [".bg-primary", ".motion-reduce\\:animate-none", "prefers-reduced-motion"]) {
  if (!compiled.includes(expected)) throw new Error(`Shared class is missing: ${expected}`);
}

const { TrashIcon } = await import("@fradelli/ui/icons/Trash");
const { PlusIcon } = await import("@fradelli/ui/icons/Plus");
const iconMarkup = renderToStaticMarkup(
  createElement(
    "div",
    null,
    createElement(TrashIcon, { size: 20, weight: "regular", "aria-hidden": true }),
    createElement(PlusIcon, { size: 24, mirrored: true, alt: "Add item" }),
  ),
);
if ((iconMarkup.match(/<svg/g) ?? []).length !== 2 || !iconMarkup.includes("Add item")) {
  throw new Error("Individual icon subpaths did not render with their public props.");
}
try {
  await import("@fradelli/ui/icons/NotAnAdmittedIcon");
  throw new Error("An unreviewed icon subpath unexpectedly resolved.");
} catch (error) {
  if (error.code !== "ERR_MODULE_NOT_FOUND") throw error;
}

import { Item, ItemContent, ItemTitle } from "@fradelli/ui/item";
import { StatusIndicator } from "@fradelli/ui/status-indicator";
const activityMarkup = renderToStaticMarkup(
  createElement(
    Item,
    { variant: "outline" },
    createElement(
      ItemContent,
      null,
      createElement(
        ItemTitle,
        null,
        createElement(StatusIndicator, { tone: "success", pulse: true, "aria-label": "Active" }),
        "Activity",
      ),
    ),
  ),
);
if (!activityMarkup.includes('data-slot="item"') || !activityMarkup.includes('data-pulse="true"'))
  throw new Error("Persistent status primitives are missing from the artifact.");

import { Trash2 } from "@fradelli/ui/lucide-icons";
if (!renderToStaticMarkup(createElement(Trash2, { "aria-hidden": true })).includes("<svg"))
  throw new Error("Lucide export is missing.");
