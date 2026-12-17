import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "styled-components";
import { Button } from "@/components/ui/Button";
import { theme } from "@/styles/theme";

describe("Button", () => {
  it("runs its action when activated", () => {
    const onClick = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <Button onClick={onClick}>Limpar filtros</Button>
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("resets scroll before opening the professionals route when requested", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <ThemeProvider theme={theme}>
        <Button href="/profissionais" resetScroll onClick={(event) => event.preventDefault()}>
          Encontrar atendimento
        </Button>
      </ThemeProvider>,
    );

    const link = screen.getByRole("link", { name: "Encontrar atendimento" });
    expect(link).toHaveAttribute("href", "/profissionais");
    fireEvent.click(link);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
  });
});
