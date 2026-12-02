"use client";
import { useState } from "react";
import { TrashIcon } from "@fradelli/ui/icons/Trash";
import { PlusIcon } from "@fradelli/ui/icons/Plus";
import { ArrowLeft, ChevronDown, ExternalLink } from "@fradelli/ui/lucide-icons";

export function ClientIcons() {
  const [count, setCount] = useState(0);
  return (
    <section>
      <h2>Client icon fixture</h2>
      <TrashIcon data-drawing="Trash" aria-hidden="true" />
      <PlusIcon data-drawing="Plus" aria-hidden="true" />
      <ArrowLeft data-lucide="ArrowLeft" aria-hidden="true" />
      <ChevronDown data-lucide="ChevronDown" aria-hidden="true" />
      <ExternalLink data-lucide="ExternalLink" aria-hidden="true" />
      <button type="button" onClick={() => setCount(count + 1)}>
        Count {count}
      </button>
    </section>
  );
}
