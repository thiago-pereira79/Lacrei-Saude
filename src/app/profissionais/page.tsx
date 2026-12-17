import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProfessionalSearch } from "@/features/professionals/ProfessionalSearch";

export const metadata: Metadata = {
  title: "Buscar profissionais | Lacrei Saúde",
  description:
    "Explore perfis fictícios por especialidade, modalidade e localidade. Uma demonstração da experiência de busca da Lacrei Saúde.",
};

export default function ProfessionalsPage() {
  return (
    <>
      <Header currentPage="directory" />
      <ProfessionalSearch />
      <Footer />
    </>
  );
}
