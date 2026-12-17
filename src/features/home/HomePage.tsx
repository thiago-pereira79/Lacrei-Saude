import { theme } from "@/styles/theme";
import styled from "styled-components";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ } from "@/features/home/FAQ";

const Hero = styled.section`
  padding: 3.6rem 0 4.5rem;
  overflow: hidden;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 5.5rem 0 6rem;
  }
`;

const HeroGrid = styled(Container)`
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 3.25rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1.04fr 0.96fr;
    gap: 4rem;
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
`;

const Kicker = styled.p`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 1rem;
  color: ${theme.colors.green};
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;

  &::before {
    width: 1.45rem;
    height: 2px;
    background: ${theme.colors.green};
    content: "";
  }
`;

const HeroTitle = styled.h1`
  max-width: 47rem;
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.display};
  font-size: clamp(2.65rem, 5.3vw, 4.55rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.06;
  text-wrap: balance;

  span {
    color: ${theme.colors.green};
  }
`;

const HeroDescription = styled.p`
  max-width: 35rem;
  margin: 1.4rem 0 0;
  color: ${theme.colors.muted};
  font-size: clamp(1rem, 1.7vw, 1.17rem);
  line-height: 1.75;
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
`;

const CareNote = styled.p`
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  margin: 1.1rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.87rem;

  svg {
    margin-top: 0.15rem;
    color: ${theme.colors.green};
    flex: none;
  }
`;

const HeroArt = styled.div`
  position: relative;
  display: grid;
  min-height: 23rem;
  place-items: center;
  overflow: hidden;
  border: 1px solid ${theme.colors.mintStrong};
  border-radius: 1rem;
  background: ${theme.gradients.soft};

  &::before {
    position: absolute;
    z-index: 0;
    inset: 0;
    background: url("/images/progress-pride-flag.webp") center / cover no-repeat;
    content: "";
    opacity: 0.15;
    mix-blend-mode: multiply;
    mask-image: radial-gradient(ellipse 88% 82% at center, #000 48%, rgba(0, 0, 0, 0.82) 72%, transparent 100%);
    -webkit-mask-image: radial-gradient(ellipse 88% 82% at center, #000 48%, rgba(0, 0, 0, 0.82) 72%, transparent 100%);
    pointer-events: none;
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    min-height: 31rem;
  }

  @media (max-width: 22.5rem) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding-block: 1rem;
  }
`;

const CareCard = styled.div`
  position: relative;
  z-index: 1;
  width: min(76%, 23rem);
  padding: 1.6rem;
  border: 1px solid rgba(200, 216, 211, 0.8);
  border-radius: ${theme.radius.large};
  background: ${theme.colors.surface};
  box-shadow: ${theme.shadow.card};

  @media (max-width: 18rem) {
    width: 90%;
    padding: 1.1rem;
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 2rem;
  }
`;

const CareCardTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  @media (max-width: 18rem) {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 0.5rem;
  }
`;

const ShieldMark = styled.div`
  display: grid;
  width: 3rem;
  height: 3rem;
  flex: none;
  place-items: center;
  border-radius: 1rem;
  color: ${theme.colors.green};
  background: ${theme.colors.mint};
`;

const SecurePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem 0.5rem;
  border-radius: ${theme.radius.pill};
  color: ${theme.colors.green};
  background: ${theme.colors.successBg};
  font-size: 0.66rem;
  font-weight: 720;
  white-space: nowrap;
`;

const CareCardTitle = styled.h2`
  margin: 1.2rem 0 0;
  color: ${theme.colors.ink};
  font-size: clamp(1.4rem, 2vw, 1.8rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.18;
`;

const CareCardText = styled.p`
  margin: 0.65rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.6;
`;

const ArtFootnote = styled.div`
  position: absolute;
  right: 1.3rem;
  bottom: 1.2rem;
  left: 1.3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: ${theme.colors.muted};
  font-size: 0.8rem;

  strong {
    color: ${theme.colors.ink};
    font-weight: 650;
  }

  @media (max-width: 22.5rem) {
    position: static;
    width: calc(100% - 2.6rem);
    flex-wrap: wrap;
    margin-inline: auto;
  }
`;

const AboutSection = styled.section`
  padding: 5rem 0;
  background: ${theme.colors.surface};

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 7rem 0;
  }
`;

const Benefits = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-top: 3rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
    margin-top: 3.7rem;
  }
`;

const Benefit = styled.article`
  padding-top: 1.4rem;
  border-top: 1px solid ${theme.colors.border};
`;

const BenefitNumber = styled.span`
  color: ${theme.colors.green};
  font-size: 0.78rem;
  font-weight: 750;
  letter-spacing: 0.08em;
`;

const BenefitIcon = styled.div`
  display: grid;
  width: 3.1rem;
  height: 3.1rem;
  place-items: center;
  margin-top: 1.2rem;
  border-radius: 1rem;
  color: ${theme.colors.green};
  background: ${theme.colors.mint};
`;

const BenefitTitle = styled.h3`
  margin: 1.1rem 0 0;
  color: ${theme.colors.ink};
  font-size: 1.2rem;
  font-weight: 620;
  letter-spacing: -0.015em;
`;

const BenefitText = styled.p`
  max-width: 22rem;
  margin: 0.55rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.96rem;
  line-height: 1.7;
`;

const HowSection = styled.section`
  padding: 5rem 0;
  background: ${theme.colors.mint};

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 7rem 0;
  }
`;

const Steps = styled.ol`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 3rem 0 0;
  padding: 0;
  list-style: none;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.4rem;
    margin-top: 3.8rem;
  }
`;

const Step = styled.li`
  min-height: 14rem;
  padding: 1.5rem;
  border: 1px solid ${theme.colors.mintStrong};
  border-radius: ${theme.radius.large};
  background: ${theme.colors.surface};

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 1.8rem;
  }
`;

const StepNumber = styled.span`
  display: grid;
  width: 2.6rem;
  height: 2.6rem;
  place-items: center;
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: 50%;
  color: ${theme.colors.green};
  font-size: 0.85rem;
  font-weight: 740;
`;

const StepTitle = styled.h3`
  margin: 1.35rem 0 0;
  color: ${theme.colors.ink};
  font-size: 1.22rem;
  font-weight: 620;
  letter-spacing: -0.015em;
`;

const StepText = styled.p`
  margin: 0.55rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.94rem;
  line-height: 1.65;
`;

const TrustSection = styled.section`
  padding: 5rem 0;
  color: ${theme.colors.surface};
  background: #174c48;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 7rem 0;
  }
`;

const TrustGrid = styled(Container)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.2rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
    gap: 5rem;
  }
`;

const TrustEyebrow = styled.p`
  margin: 0 0 0.75rem;
  color: #bce6d9;
  font-size: 0.78rem;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
`;

const TrustTitle = styled.h2`
  max-width: 35rem;
  margin: 0;
  color: ${theme.colors.surface};
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.12;
  text-wrap: balance;
`;

const TrustCopy = styled.div`
  p {
    margin: 0;
    color: #e1efea;
    font-size: 1.08rem;
    line-height: 1.8;
  }

  p + p {
    margin-top: 1rem;
  }
`;

const TrustQuote = styled.p`
  margin: 1.5rem 0 0 !important;
  padding-left: 1rem;
  border-left: 2px solid #8acdb7;
  color: ${theme.colors.surface} !important;
  font-size: 1rem !important;
  font-weight: 650;
`;

const FinalSection = styled.section`
  padding: 4rem 0;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 5.5rem 0;
  }
`;

const FinalBanner = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  overflow: hidden;
  border-radius: 1rem;
  padding: 2rem;
  color: ${theme.colors.surface};
  background: ${theme.gradients.marsha};

  > a {
    max-width: 100%;
    min-width: 0;
    flex-wrap: wrap;
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 3rem 3.25rem;
  }
`;

const FinalCopy = styled.div`
  position: relative;
  z-index: 1;

  h2 {
    max-width: 38rem;
    margin: 0;
    font-size: clamp(1.8rem, 3.5vw, 2.65rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.12;
    text-wrap: balance;
  }

  p {
    max-width: 38rem;
    margin: 0.75rem 0 0;
    color: rgba(255, 255, 255, 0.88);
  }
`;

const FinalGlow = styled.div`
  position: absolute;
  top: -8rem;
  right: 10%;
  width: 18rem;
  height: 18rem;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 50%;
  pointer-events: none;

  &::after {
    position: absolute;
    inset: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 50%;
    content: "";
  }
`;

export function HomePage() {
  return (
    <>
      <Header currentPage="home" />
      <main id="main-content" tabIndex={-1}>
        <Hero id="inicio">
          <HeroGrid>
            <HeroCopy>
              <Kicker>Saúde com acolhimento</Kicker>
              <HeroTitle>Você merece ser cuidado <span>por inteiro.</span></HeroTitle>
              <HeroDescription>
                Encontre profissionais de saúde que respeitam sua história, sua identidade e o jeito como você quer ser cuidado.
              </HeroDescription>
              <HeroActions>
                <Button href="/profissionais" size="large" resetScroll>
                  Encontrar atendimento <Icon name="arrow" size={19} />
                </Button>
                <Button href="#sobre" variant="secondary" size="large">Conheça a plataforma</Button>
              </HeroActions>
              <CareNote><Icon name="shield" size={17} /> Um espaço pensado para acolher pessoas LGBTQIAPN+ com respeito e segurança.</CareNote>
            </HeroCopy>
            <HeroArt>
              <CareCard>
                <CareCardTop>
                  <ShieldMark><Icon name="heart" size={25} /></ShieldMark>
                  <SecurePill><Icon name="check" size={14} /> Cuidado inclusivo</SecurePill>
                </CareCardTop>
                <CareCardTitle>Sua identidade faz parte do cuidado.</CareCardTitle>
                <CareCardText>Escuta respeitosa, sem julgamentos e com você no centro das decisões.</CareCardText>
              </CareCard>
              <ArtFootnote><span>Um lugar para cuidar de si</span><strong>Lacrei Saúde</strong></ArtFootnote>
            </HeroArt>
          </HeroGrid>
        </Hero>

        <AboutSection id="missao">
          <Container id="sobre">
            <SectionHeading
              eyebrow="Nossa missão"
              title="Cuidado de saúde também é sentir que você pertence."
              description="A Lacrei aproxima pessoas LGBTQIAPN+ de profissionais comprometidos com uma escuta atenta e um atendimento respeitoso."
            />
            <Benefits>
              <Benefit>
                <BenefitNumber>01 / RESPEITO</BenefitNumber>
                <BenefitIcon><Icon name="heart" size={24} /></BenefitIcon>
                <BenefitTitle>Você no centro</BenefitTitle>
                <BenefitText>Um atendimento que considera sua identidade e acolhe sua trajetória com dignidade.</BenefitText>
              </Benefit>
              <Benefit>
                <BenefitNumber>02 / CLAREZA</BenefitNumber>
                <BenefitIcon><Icon name="search" size={24} /></BenefitIcon>
                <BenefitTitle>Escolhas com autonomia</BenefitTitle>
                <BenefitText>Informações objetivas ajudam você a encontrar a modalidade e a especialidade que procura.</BenefitText>
              </Benefit>
              <Benefit>
                <BenefitNumber>03 / ACOLHIMENTO</BenefitNumber>
                <BenefitIcon><Icon name="conversation" size={24} /></BenefitIcon>
                <BenefitTitle>Escuta sem julgamentos</BenefitTitle>
                <BenefitText>Uma relação de cuidado começa com abertura para ouvir e respeito às suas necessidades.</BenefitText>
              </Benefit>
            </Benefits>
          </Container>
        </AboutSection>

        <HowSection id="como-funciona">
          <Container>
            <SectionHeading
              eyebrow="Como funciona"
              title="No seu tempo, do seu jeito."
              description="Um caminho simples para explorar possibilidades e chegar a um cuidado mais alinhado com você."
            />
            <Steps>
              <Step>
                <StepNumber>1</StepNumber>
                <StepTitle>Conte o que procura</StepTitle>
                <StepText>Busque por especialidade, modalidade de atendimento ou localidade.</StepText>
              </Step>
              <Step>
                <StepNumber>2</StepNumber>
                <StepTitle>Conheça as opções</StepTitle>
                <StepText>Leia sobre a abordagem de cada profissional e os aspectos de inclusão informados.</StepText>
              </Step>
              <Step>
                <StepNumber>3</StepNumber>
                <StepTitle>Escolha com tranquilidade</StepTitle>
                <StepText>Use as informações para decidir qual próximo passo faz sentido para você.</StepText>
              </Step>
            </Steps>
          </Container>
        </HowSection>

        <TrustSection>
          <TrustGrid>
            <div>
              <TrustEyebrow>Confiança se constrói no encontro</TrustEyebrow>
              <TrustTitle>Ser bem cuidado começa por ser respeitado.</TrustTitle>
            </div>
            <TrustCopy>
              <p>Buscar atendimento pode trazer dúvidas. Por isso, acreditamos que cada pessoa merece ser recebida com dignidade, ter sua forma de existir reconhecida e participar das decisões sobre a própria saúde.</p>
              <p>Inclusão não é um detalhe: ela transforma a experiência de cuidado e ajuda a criar relações mais seguras e humanas.</p>
              <TrustQuote>Você não precisa deixar quem é do lado de fora para cuidar da sua saúde.</TrustQuote>
            </TrustCopy>
          </TrustGrid>
        </TrustSection>

        <FAQ />

        <FinalSection>
          <Container>
            <FinalBanner>
              <FinalGlow aria-hidden="true" />
              <FinalCopy>
                <h2>Seu próximo passo pode começar com uma busca.</h2>
                <p>Explore profissionais e encontre informações para seguir com mais confiança.</p>
              </FinalCopy>
              <Button href="/profissionais" variant="light" size="large" resetScroll>Explorar profissionais <Icon name="arrow" size={19} /></Button>
            </FinalBanner>
          </Container>
        </FinalSection>
      </main>
      <Footer />
    </>
  );
}
