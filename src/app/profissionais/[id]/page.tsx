import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styled from "styled-components";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Icon } from "@/components/ui/Icon";
import { ProfessionalPortrait } from "@/features/professionals/ProfessionalPortrait";
import { getProfessionalById, getProfessionalIds } from "@/services/professionals";
import { theme } from "@/styles/theme";

type PageProps = { params: Promise<{ id: string }> };

const Main = styled.main`
  min-height: 70vh;
  padding: 3rem 0 5rem;
  background: linear-gradient(180deg, #EAF5F0 0, #F8FAF8 24rem, ${theme.colors.cream} 24rem);

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding-top: 4rem;
  }
`;

const Content = styled.div`
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 72rem);
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.4rem;
  color: ${theme.colors.green};
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
`;

const ProfilePanel = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  border: 1px solid ${theme.colors.border};
  border-radius: 1.25rem;
  padding: 1rem;
  background: ${theme.colors.surface};
  box-shadow: 0 20px 55px rgba(32, 38, 37, 0.07);

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: minmax(18rem, 0.8fr) minmax(0, 1.2fr);
    align-items: stretch;
    gap: 2.5rem;
    padding: 1.5rem;
  }
`;

const ProfileInfo = styled.div`
  min-width: 0;
  padding: 0.4rem 0.25rem 0.8rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 1.2rem 1.2rem 1.2rem 0;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 0.55rem;
  color: ${theme.colors.green};
  font-size: 0.78rem;
  font-weight: 760;
  letter-spacing: 0.09em;
  text-transform: uppercase;
`;

const Name = styled.h1`
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.display};
  font-size: clamp(2.1rem, 5vw, 3.5rem);
  font-weight: 650;
  letter-spacing: -0.05em;
  line-height: 1.05;
`;

const Pronouns = styled.p`
  margin: 0.5rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.9rem;
`;

const Specialty = styled.span`
  display: inline-flex;
  margin-top: 1.15rem;
  border-radius: ${theme.radius.pill};
  padding: 0.45rem 0.85rem;
  color: ${theme.colors.green};
  background: ${theme.colors.mint};
  font-size: 0.84rem;
  font-weight: 720;
`;

const Description = styled.p`
  margin: 1.2rem 0 0;
  color: ${theme.colors.text};
  font-size: 1rem;
  line-height: 1.7;
`;

const Facts = styled.dl`
  display: grid;
  gap: 0.7rem;
  margin: 1.3rem 0 0;
  padding: 1.1rem 0;
  border-top: 1px solid ${theme.colors.border};
  border-bottom: 1px solid ${theme.colors.border};

  div {
    display: grid;
    grid-template-columns: 1.4rem 7rem 1fr;
    align-items: center;
    gap: 0.5rem;
    color: ${theme.colors.muted};
    font-size: 0.88rem;
  }

  svg {
    color: ${theme.colors.green};
  }

  dt {
    font-weight: 650;
  }

  dd {
    margin: 0;
    color: ${theme.colors.text};
  }

  @media (max-width: 18rem) {
    div {
      grid-template-columns: 1.4rem minmax(0, 1fr);
      align-items: start;
      row-gap: 0.1rem;
    }

    svg {
      grid-row: span 2;
      align-self: start;
      margin-top: 0.1rem;
    }

    dt,
    dd {
      grid-column: 2;
    }
  }
`;

const Approach = styled.section`
  margin-top: 1.3rem;

  h2 {
    margin: 0;
    color: ${theme.colors.ink};
    font-size: 1.15rem;
  }

  p {
    margin: 0.5rem 0 0;
    color: ${theme.colors.muted};
    font-size: 0.92rem;
    line-height: 1.68;
  }
`;

const CareTags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 1.15rem 0 0;
  padding: 0;
  list-style: none;

  li {
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.pill};
    padding: 0.35rem 0.7rem;
    color: ${theme.colors.text};
    font-size: 0.76rem;
  }
`;

const DemoNote = styled.p`
  margin: 1.3rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.82rem;
  line-height: 1.55;
`;

export function generateStaticParams() {
  return getProfessionalIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const professional = getProfessionalById(id);

  if (!professional) return { title: "Perfil não encontrado | Lacrei Saúde" };

  return {
    title: `${professional.name} | Profissionais | Lacrei Saúde`,
    description: professional.description,
  };
}

export default async function ProfessionalDetailPage({ params }: PageProps) {
  const { id } = await params;
  const professional = getProfessionalById(id);

  if (!professional) notFound();

  return (
    <>
      <Header currentPage="directory" />
      <Main id="main-content" tabIndex={-1}>
        <Content>
          <BackLink href="/profissionais"><Icon name="arrow" size={17} /> Voltar para a busca</BackLink>
          <ProfilePanel>
            <ProfessionalPortrait professional={professional} variant="detail" />
            <ProfileInfo>
              <Eyebrow>Perfil demonstrativo</Eyebrow>
              <Name>{professional.name}</Name>
              <Pronouns>Pronomes: {professional.pronouns}</Pronouns>
              <Specialty>{professional.specialty}</Specialty>
              <Description>{professional.description}</Description>
              <Facts>
                <div><Icon name="video" size={18} /><dt>Modalidade</dt><dd>{professional.modality}</dd></div>
                <div><Icon name="pin" size={18} /><dt>Localidade</dt><dd>{professional.location}</dd></div>
              </Facts>
              <Approach aria-labelledby="approach-title">
                <h2 id="approach-title">Sobre a abordagem</h2>
                <p>{professional.approach}</p>
              </Approach>
              <CareTags aria-label="Informações demonstrativas de acolhimento">
                {professional.inclusiveCare.map((item) => <li key={item}>{item}</li>)}
              </CareTags>
              <DemoNote>Este perfil e os dados apresentados são fictícios e foram criados apenas para demonstrar a navegação do projeto.</DemoNote>
            </ProfileInfo>
          </ProfilePanel>
        </Content>
      </Main>
      <Footer />
    </>
  );
}
