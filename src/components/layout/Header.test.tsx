import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "styled-components";
import { Header } from "@/components/layout/Header";
import { theme } from "@/styles/theme";

describe("Header", () => {
  it("renders page navigation and exposes an accessible mobile menu toggle", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <Header currentPage="home" />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: "Lacrei Saúde — página inicial" })).toHaveAttribute("href", "/");
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Nossa missão" })).toHaveAttribute("href", "/#sobre");
    expect(screen.getByRole("link", { name: "Como funciona" })).toHaveAttribute("href", "/#como-funciona");
    expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute("href", "/#faq");
    expect(screen.queryByRole("link", { name: "Buscar profissionais" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  });

  it("scrolls to the absolute top when Início is activated on the Home page", async () => {
    const user = userEvent.setup();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <ThemeProvider theme={theme}>
        <Header currentPage="home" />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.click(screen.getByRole("link", { name: "Início" }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the opened menu in keyboard order and returns focus when Escape closes it", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <Header currentPage="home" />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.tab();
    expect(screen.getByRole("link", { name: "Início" })).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
