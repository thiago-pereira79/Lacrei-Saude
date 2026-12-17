import Link from "next/link";
import { theme } from "@/styles/theme";
import styled from "styled-components";
import type { Professional } from "@/types/professional";
import { Icon } from "@/components/ui/Icon";
import { ProfessionalPortrait } from "@/features/professionals/ProfessionalPortrait";

const Card = styled.article`
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.large};
  background: ${theme.colors.surface};
  transition: border-color ${theme.motion.standard}, box-shadow ${theme.motion.standard}, transform ${theme.motion.standard};

  &:hover {
    border-color: ${theme.colors.borderStrong};
    box-shadow: ${theme.shadow.card};
    transform: translateY(-2px);
  }
`;

const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.2rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 1.35rem;
  }
`;

const Identity = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
`;

const Name = styled.h3`
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.display};
  font-size: 1.2rem;
  font-weight: 680;
  letter-spacing: -0.02em;
  line-height: 1.25;
`;

const Credentials = styled.p`
  margin: 0.25rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.84rem;
`;

const Specialty = styled.span`
  border-radius: ${theme.radius.pill};
  padding: 0.38rem 0.75rem;
  color: ${theme.colors.green};
  background: ${theme.colors.mint};
  font-size: 0.78rem;
  font-weight: 720;
`;

const Description = styled.p`
  margin: 1rem 0 0;
  color: ${theme.colors.text};
  font-size: 0.91rem;
  line-height: 1.62;
`;

const Facts = styled.div`
  display: grid;
  gap: 0.45rem;
  margin-top: 1rem;
  color: ${theme.colors.muted};
  font-size: 0.82rem;
`;

const Fact = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  svg {
    flex: none;
    color: ${theme.colors.green};
  }
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;

  li {
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.pill};
    padding: 0.28rem 0.6rem;
    color: ${theme.colors.text};
    font-size: 0.73rem;
    line-height: 1.4;
  }
`;

const Details = styled.details`
  margin-top: auto;
  padding-top: 1rem;

  summary {
    width: fit-content;
    min-height: 2.75rem;
    padding: 0.6rem 0.1rem;
    color: ${theme.colors.green};
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    text-underline-offset: 0.2rem;
  }

  summary:hover {
    text-decoration: underline;
  }

  p {
    margin: 0.35rem 0 0;
    color: ${theme.colors.muted};
    font-size: 0.88rem;
    line-height: 1.62;
  }
`;

const ProfileLink = styled(Link)`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.35rem;
  border-top: 1px solid ${theme.colors.border};
  padding-top: 0.75rem;
  color: ${theme.colors.green};
  font-size: 0.9rem;
  font-weight: 720;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
`;

export function ProfessionalCard({ professional }: { professional: Professional }) {
  return (
    <Card>
      <ProfessionalPortrait professional={professional} />
      <Content>
        <Identity>
          <div>
            <Name>{professional.name}</Name>
            <Credentials>Pronomes: {professional.pronouns}</Credentials>
          </div>
          <Specialty>{professional.specialty}</Specialty>
        </Identity>
        <Description>{professional.description}</Description>
        <Facts>
          <Fact><Icon name="video" size={16} /> {professional.modality}</Fact>
          <Fact><Icon name="pin" size={16} /> {professional.location}</Fact>
        </Facts>
        <Tags aria-label="Informações de acolhimento">
          {professional.inclusiveCare.map((item) => <li key={item}>{item}</li>)}
        </Tags>
        <Details>
          <summary>Conheça a abordagem</summary>
          <p>{professional.approach}</p>
        </Details>
        <ProfileLink href={`/profissionais/${professional.id}`}>
          Conhecer perfil <Icon name="arrow" size={17} />
        </ProfileLink>
      </Content>
    </Card>
  );
}
