import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "styled-components";
import { FAQ } from "@/features/home/FAQ";
import { theme } from "@/styles/theme";

function renderFAQ() {
  return render(
    <ThemeProvider theme={theme}>
      <FAQ />
    </ThemeProvider>,
  );
}

describe("FAQ", () => {
  it("starts closed, opens by keyboard, and can be closed again", async () => {
    const user = userEvent.setup();
    renderFAQ();

    const question = screen.getByRole("button", { name: /o que é a lacrei saúde/i });
    expect(question).toHaveAttribute("aria-expanded", "false");

    question.focus();
    await user.keyboard("{Enter}");
    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: /o que é a lacrei saúde/i })).toHaveTextContent(
      "plataforma que busca facilitar a conexão",
    );

    await user.click(question);
    expect(question).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region", { name: /o que é a lacrei saúde/i })).not.toBeInTheDocument();
  });

  it("keeps only one answer open and links its secondary CTA to the directory", async () => {
    const user = userEvent.setup();
    renderFAQ();

    const firstQuestion = screen.getByRole("button", { name: /o que é a lacrei saúde/i });
    const secondQuestion = screen.getByRole("button", { name: /como posso encontrar um profissional/i });

    await user.click(firstQuestion);
    await user.click(secondQuestion);

    expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
    expect(secondQuestion).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: /como posso encontrar um profissional/i })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: /o que é a lacrei saúde/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Encontrar atendimento" })).toHaveAttribute("href", "/profissionais");
  });
});
