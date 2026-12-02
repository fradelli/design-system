// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { Button } from "../button/index.js";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./index.js";

afterEach(cleanup);

it("renders the consumer's text and action in the recipe parts", async () => {
  const user = userEvent.setup();
  const onCreate = vi.fn();
  const { container } = render(
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <svg data-testid="icon" />
        </EmptyMedia>
        <EmptyTitle>Nenhuma tarefa</EmptyTitle>
        <EmptyDescription>Crie a primeira tarefa do projeto.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreate}>Criar tarefa</Button>
      </EmptyContent>
    </Empty>,
  );

  expect(container.firstElementChild).toHaveAttribute("data-slot", "empty");
  expect(screen.getByText("Nenhuma tarefa")).toHaveClass("font-heading");
  expect(screen.getByTestId("icon").parentElement).toHaveAttribute("data-variant", "icon");
  expect(screen.getByTestId("icon").parentElement).toHaveClass("bg-surface-interactive");
  expect(screen.getByText("Crie a primeira tarefa do projeto.")).toHaveAttribute(
    "data-slot",
    "empty-description",
  );

  await user.tab();
  await user.keyboard("{Enter}");
  await user.click(screen.getByRole("button", { name: "Criar tarefa" }));
  expect(onCreate).toHaveBeenCalledTimes(2);
});
