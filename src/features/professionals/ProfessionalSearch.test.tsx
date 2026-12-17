import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "styled-components";
import { ProfessionalSearch } from "@/features/professionals/ProfessionalSearch";
import { theme } from "@/styles/theme";

const expandedProfiles = [
  { name: "Lucas Almeida", specialty: "Obstetrícia", modality: "Online e presencial", location: "São Paulo, SP", slug: "lucas-almeida" },
  { name: "Marcelo Ribeiro", specialty: "Coloproctologia", modality: "Online e presencial", location: "Rio de Janeiro, RJ", slug: "marcelo-ribeiro" },
  { name: "Isabela Martins", specialty: "Mastologia", modality: "Presencial", location: "Belo Horizonte, MG", slug: "isabela-martins" },
  { name: "Renata Carvalho", specialty: "Reprodução Humana", modality: "Online e presencial", location: "Curitiba, PR", slug: "renata-carvalho" },
  { name: "Daniel Costa", specialty: "Fisioterapia Pélvica", modality: "Online e presencial", location: "Porto Alegre, RS", slug: "daniel-costa" },
  { name: "Patrícia Oliveira", specialty: "Medicina de Família e Comunidade", modality: "Online e presencial", location: "Recife, PE", slug: "patricia-oliveira" },
] as const;

describe("ProfessionalSearch", () => {
  it("lists all eighteen fictional profiles and exposes specialty and location options", async () => {
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    expect(await screen.findByText("18 perfis fictícios encontrados", {}, { timeout: 3000 })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Ginecologia" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Urologia" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Infectologia" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Dermatologia" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Fonoaudiologia" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Odontologia" })).toBeInTheDocument();
    for (const { specialty } of expandedProfiles) {
      expect(screen.getByRole("option", { name: specialty })).toBeInTheDocument();
    }
    expect(screen.getByRole("option", { name: "Rio de Janeiro, RJ" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Brasília, DF" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Porto Alegre, RS" })).toBeInTheDocument();
  });

  it("updates the example professionals when a specialty is searched", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.type(screen.getByRole("searchbox", { name: "Nome ou especialidade" }), "nutrição");

    expect(await screen.findByRole("heading", { name: "Rafael Nunes" }, { timeout: 3000 })).toBeInTheDocument();
    const resultCount = await screen.findByText("1 perfil fictício encontrado");
    expect(resultCount).toHaveAttribute("role", "status");
    expect(screen.queryByRole("heading", { name: "Camila Rocha" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Conhecer perfil" })[0]).toHaveAttribute(
      "href",
      "/profissionais/rafael-nunes",
    );
  });

  it.each(expandedProfiles)("finds $name by name and combined filters", async ({ name, specialty, modality, location, slug }) => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.type(screen.getByRole("searchbox", { name: "Nome ou especialidade" }), name);
    await user.selectOptions(screen.getByLabelText("Especialidade"), specialty);
    await user.selectOptions(screen.getByLabelText("Modalidade"), modality);
    await user.selectOptions(screen.getByLabelText("Localidade"), location);

    expect(await screen.findByRole("heading", { name }, { timeout: 3000 })).toBeInTheDocument();
    expect(await screen.findByText("1 perfil fictício encontrado")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Conhecer perfil" })).toHaveAttribute(
      "href",
      `/profissionais/${slug}`,
    );
  });

  it.each(expandedProfiles)("finds $name by specialty text", async ({ name, specialty, slug }) => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.type(screen.getByRole("searchbox", { name: "Nome ou especialidade" }), specialty);

    expect(await screen.findByRole("heading", { name }, { timeout: 3000 })).toBeInTheDocument();
    expect(await screen.findByText("1 perfil fictício encontrado")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Conhecer perfil" })).toHaveAttribute(
      "href",
      `/profissionais/${slug}`,
    );
  });

  it("combines specialty, modality, and location filters", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.selectOptions(screen.getByLabelText("Especialidade"), "Nutrição");
    await user.selectOptions(screen.getByLabelText("Modalidade"), "Online");
    await user.selectOptions(screen.getByLabelText("Localidade"), "Recife, PE");

    expect(await screen.findByRole("heading", { name: "Rafael Nunes" }, { timeout: 3000 })).toBeInTheDocument();
    expect(await screen.findByText("1 perfil fictício encontrado")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Ana Luiza Campos" })).not.toBeInTheDocument();
  });

  it("clears filters and restores all eighteen profiles", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.selectOptions(screen.getByLabelText("Especialidade"), "Coloproctologia");
    await user.selectOptions(screen.getByLabelText("Localidade"), "Rio de Janeiro, RJ");
    expect(await screen.findByText("1 perfil fictício encontrado")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(await screen.findByText("18 perfis fictícios encontrados")).toBeInTheDocument();
  });

  it("shows a recoverable error state and restores results on retry", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider theme={theme}>
        <ProfessionalSearch />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Simular indisponibilidade" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    const resultCount = await screen.findByText("18 perfis fictícios encontrados");
    expect(resultCount).toHaveAttribute("role", "status");
  });
});
