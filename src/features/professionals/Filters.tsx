import { theme } from "@/styles/theme";
import styled from "styled-components";

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const FilterField = styled.div`
  display: grid;
  gap: 0.45rem;
`;

const Label = styled.label`
  color: ${theme.colors.ink};
  font-size: 0.86rem;
  font-weight: 680;
`;

const Select = styled.select`
  width: 100%;
  min-height: 3.45rem;
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: ${theme.radius.medium};
  padding: 0.65rem 2.5rem 0.65rem 0.9rem;
  color: ${theme.colors.ink};
  background-color: ${theme.colors.surface};
  cursor: pointer;

  &:focus-visible {
    border-color: ${theme.colors.green};
  }
`;

interface FilterProps {
  specialty: string;
  modality: string;
  location: string;
  specialties: string[];
  locations: string[];
  onChange: (key: "specialty" | "modality" | "location", value: string) => void;
}

export function Filters({
  specialty,
  modality,
  location,
  specialties,
  locations,
  onChange,
}: FilterProps) {
  return (
    <FiltersGrid>
      <FilterField>
        <Label htmlFor="specialty-filter">Especialidade</Label>
        <Select id="specialty-filter" value={specialty} onChange={(event) => onChange("specialty", event.target.value)}>
          <option value="">Todas as especialidades</option>
          {specialties.map((value) => <option key={value} value={value}>{value}</option>)}
        </Select>
      </FilterField>
      <FilterField>
        <Label htmlFor="modality-filter">Modalidade</Label>
        <Select id="modality-filter" value={modality} onChange={(event) => onChange("modality", event.target.value)}>
          <option value="">Todas as modalidades</option>
          <option value="Online">Online</option>
          <option value="Presencial">Presencial</option>
          <option value="Online e presencial">Online e presencial</option>
        </Select>
      </FilterField>
      <FilterField>
        <Label htmlFor="location-filter">Localidade</Label>
        <Select id="location-filter" value={location} onChange={(event) => onChange("location", event.target.value)}>
          <option value="">Todas as localidades</option>
          {locations.map((value) => <option key={value} value={value}>{value}</option>)}
        </Select>
      </FilterField>
    </FiltersGrid>
  );
}
