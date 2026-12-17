import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "styled-components";
import { HomePage } from "@/features/home/HomePage";
import { theme } from "@/styles/theme";

describe("HomePage accessibility", () => {
  it("exposes care information to assistive technology and provides a focusable main target", () => {
    render(
      <ThemeProvider theme={theme}>
        <HomePage />
      </ThemeProvider>,
    );

    expect(screen.getByRole("heading", { name: "Sua identidade faz parte do cuidado." })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
    expect(document.getElementById("inicio")).toBeInTheDocument();
    expect(document.getElementById("missao")).toHaveTextContent("Nossa missão");
    expect(document.getElementById("sobre")).toHaveTextContent("Cuidado de saúde também é sentir que você pertence.");
    expect(document.getElementById("como-funciona")).toHaveTextContent("Como funciona");
    expect(document.getElementById("faq")).toHaveAttribute("aria-labelledby", "faq-title");
    expect(screen.getByRole("heading", { name: "Perguntas frequentes" })).toBeInTheDocument();
  });
});
