import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "styled-components";
import ErrorPage from "@/app/error";
import { theme } from "@/styles/theme";

describe("App Router error fallback", () => {
  it("offers a retry action without exposing internal error details", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();

    render(
      <ThemeProvider theme={theme}>
        <ErrorPage error={new Error("internal detail")} reset={reset} />
      </ThemeProvider>,
    );

    expect(screen.getByRole("heading", { name: "Algo não saiu como esperado." })).toBeInTheDocument();
    expect(screen.queryByText("internal detail")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(reset).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
  });
});
