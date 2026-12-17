import professionalsData from "@/data/professionals.json";
import type { Modality, Professional, ProfessionalFilters } from "@/types/professional";

function parseModality(value: string): Modality {
  if (value === "Online" || value === "Presencial" || value === "Online e presencial") {
    return value;
  }

  throw new TypeError(`Modalidade inválida nos dados de demonstração: ${value}`);
}

const professionals: Professional[] = professionalsData.map((professional) => ({
  ...professional,
  modality: parseModality(professional.modality),
}));
const requestDelay = 320;

export function getProfessionalById(id: string): Professional | undefined {
  return professionals.find((professional) => professional.id === id);
}

export function getProfessionalIds(): string[] {
  return professionals.map(({ id }) => id);
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function modalityMatches(professionalModality: string, selected: string) {
  if (!selected) return true;
  const value = normalize(professionalModality);
  const filter = normalize(selected);
  if (filter === "online") return value.includes("online");
  if (filter === "presencial") return value.includes("presencial");
  return value === filter;
}

export async function searchProfessionals(
  filters: ProfessionalFilters,
): Promise<Professional[]> {
  await new Promise((resolve) => setTimeout(resolve, requestDelay));

  if (filters.simulateError) {
    throw new Error("A busca simulada está temporariamente indisponível.");
  }

  const query = normalize(filters.query);
  const specialty = normalize(filters.specialty);
  const location = normalize(filters.location);

  return professionals.filter((professional) => {
    const searchable = normalize(
      `${professional.name} ${professional.specialty} ${professional.description} ${professional.location}`,
    );

    return (
      (!query || searchable.includes(query)) &&
      (!specialty || normalize(professional.specialty) === specialty) &&
      modalityMatches(professional.modality, filters.modality) &&
      (!location || normalize(professional.location) === location)
    );
  });
}

export function getProfessionalFilterOptions() {
  return {
    specialties: [...new Set(professionals.map(({ specialty }) => specialty))].sort((a, b) =>
      a.localeCompare(b, "pt-BR"),
    ),
    locations: [...new Set(professionals.map(({ location }) => location))].sort((a, b) =>
      a.localeCompare(b, "pt-BR"),
    ),
  };
}
