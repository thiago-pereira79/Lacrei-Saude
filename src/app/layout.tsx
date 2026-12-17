import type { Metadata } from "next";
import StyledComponentsRegistry from "@/styles/StyledComponentsRegistry";

export const metadata: Metadata = {
  title: "Lacrei Saúde | Cuidado que acolhe",
  description:
    "Encontre profissionais de saúde que respeitam sua história, sua identidade e o jeito como você quer ser cuidado.",
  applicationName: "Lacrei Saúde",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <StyledComponentsRegistry>
          <a className="skip-link" href="#main-content">Pular para o conteúdo principal</a>
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
