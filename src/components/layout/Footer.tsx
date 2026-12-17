import { theme } from "@/styles/theme";
import Link from "next/link";
import styled from "styled-components";
import { Brand } from "@/components/layout/Brand";
import { Container } from "@/components/ui/Container";

const FooterShell = styled.footer`
  padding: 3.25rem 0 1.5rem;
  border-top: 1px solid ${theme.colors.border};
  background: ${theme.colors.cream};
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-bottom: 2.5rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1.6fr 1fr;
    gap: 4rem;
  }
`;

const FooterCopy = styled.p`
  max-width: 29rem;
  margin: 1rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.94rem;
`;

const FooterNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem 1rem;
  align-content: start;

  a {
    display: inline-flex;
    width: fit-content;
    min-height: 2.75rem;
    align-items: center;
    color: ${theme.colors.text};
    font-size: 0.92rem;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.22rem;
  }

  a:hover {
    color: ${theme.colors.green};
  }
`;

const FooterBottom = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-top: 1.2rem;
  border-top: 1px solid ${theme.colors.border};
  color: ${theme.colors.muted};
  font-size: 0.82rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export function Footer() {
  return (
    <FooterShell>
      <Container>
        <FooterTop>
          <div>
            <Brand />
            <FooterCopy>
              Cuidado em saúde com espaço para quem você é. Uma experiência pensada para acolher, orientar e aproximar.
            </FooterCopy>
          </div>
          <FooterNav aria-label="Navegação complementar">
            <Link href="/#main-content">Início</Link>
            <Link href="/#sobre">Nossa missão</Link>
            <Link href="/#como-funciona">Como funciona</Link>
            <Link href="/#faq">FAQ</Link>
          </FooterNav>
        </FooterTop>
        <FooterBottom id="acessibilidade">
          <span>Perfis fictícios para demonstração acadêmica.</span>
          <span>Acessibilidade: navegação por teclado, foco visível e movimento reduzido.</span>
        </FooterBottom>
      </Container>
    </FooterShell>
  );
}
