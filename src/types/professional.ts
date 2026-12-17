export type Modality = "Online" | "Presencial" | "Online e presencial";

export interface Professional {
  id: string;
  name: string;
  pronouns: string;
  image?: string;
  specialty: string;
  description: string;
  modality: Modality;
  location: string;
  inclusiveCare: string[];
  approach: string;
}

export interface ProfessionalFilters {
  query: string;
  specialty: string;
  modality: string;
  location: string;
  simulateError?: boolean;
}
