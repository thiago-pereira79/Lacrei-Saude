"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/styles/theme";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Filters } from "@/features/professionals/Filters";
import { ProfessionalCard } from "@/features/professionals/ProfessionalCard";
import { SearchBar } from "@/features/professionals/SearchBar";
import { getProfessionalFilterOptions, searchProfessionals } from "@/services/professionals";
import type { Professional, ProfessionalFilters } from "@/types/professional";

const Main = styled.main`
  min-height: 55vh;
  padding-bottom: 5rem;
`;

const PageIntro = styled.section`
  position: relative;
  overflow: hidden;
  padding: 3.5rem 0 3.8rem;
  background: linear-gradient(125deg, #EAF5F0 0%, #F4F7F4 56%, #E6F1EC 100%);
  border-radius: 0 0 3rem 3rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 4.4rem 0 4.5rem;
    border-radius: 0 0 4.5rem 4.5rem;
  }
`;

const IntroInner = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  width: min(100% - 2rem, 78rem);
  align-items: center;
  gap: 2.2rem;
  margin-inline: auto;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 78rem);
    grid-template-columns: minmax(0, 1.08fr) minmax(19rem, 0.92fr);
    gap: 3rem;
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
  min-width: 0;
  max-width: 45rem;
`;

const Eyebrow = styled.p`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 0 0 0.8rem;
  color: ${theme.colors.green};
  font-size: 0.78rem;
  font-weight: 760;
  letter-spacing: 0.09em;
  text-transform: uppercase;

  &::before {
    width: 1.8rem;
    height: 2px;
    background: currentColor;
    content: "";
  }
`;

const Title = styled.h1`
  max-width: 13ch;
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.display};
  font-size: clamp(2.55rem, 6vw, 4.55rem);
  font-weight: 650;
  letter-spacing: -0.055em;
  line-height: 1.02;
  text-wrap: balance;

  @media (max-width: 25.5rem) {
    font-size: clamp(2rem, 10vw, 2.55rem);
  }
`;

const Highlight = styled.span`
  color: ${theme.colors.green};
`;

const IntroCopy = styled.p`
  max-width: 39rem;
  margin: 1.15rem 0 1.6rem;
  color: ${theme.colors.muted};
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  line-height: 1.7;
`;

const DemoNote = styled.p`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.82rem;

  svg {
    flex: none;
    color: ${theme.colors.green};
  }
`;

const HeroVisual = styled.div`
  min-width: 0;
`;

const HeroImage = styled(Image)`
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  object-position: center;
`;

const VisualCaption = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  min-height: 2.75rem;
  padding: 0.65rem 1.25rem;
  color: ${theme.colors.muted};
  font-size: 0.78rem;

  strong {
    color: ${theme.colors.ink};
  }
`;

const InclusionNotice = styled.section`
  display: flex;
  align-items: center;
  gap: 2rem;
  width: min(100% - 2rem, 78rem);
  margin: 1.5rem auto 0;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.large};
  padding: 1.25rem 1.5rem;
  background: ${theme.colors.mint};

  h2 {
    flex: 0 0 12rem;
    margin: 0;
    color: ${theme.colors.green};
    font-family: ${theme.fonts.display};
    font-size: 1.15rem;
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.3;
  }

  p {
    flex: 1 1 24rem;
    margin: 0;
    color: ${theme.colors.text};
    font-size: 1rem;
    line-height: 1.55;
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 78rem);
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.35rem;
    padding: 1.1rem 1.25rem;

    h2,
    p {
      flex: none;
    }
  }
`;

const HowSection = styled.section`
  width: min(100% - 2rem, 78rem);
  margin: 0 auto;
  padding: 3.7rem 0 3.3rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 78rem);
    padding: 4.3rem 0 4rem;
  }
`;

const SectionHeading = styled.div`
  margin-bottom: 1.6rem;

  h2 {
    max-width: 33rem;
    margin: 0.35rem 0 0;
    color: ${theme.colors.ink};
    font-family: ${theme.fonts.display};
    font-size: clamp(1.7rem, 3.4vw, 2.45rem);
    font-weight: 650;
    letter-spacing: -0.04em;
    line-height: 1.12;
  }
`;

const Steps = styled.ol`
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
`;

const Step = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: 0.9rem;
  border-radius: ${theme.radius.large};
  padding: 1.1rem;
  background: #F6F8F6;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    padding: 1.35rem;
  }
`;

const StepIcon = styled.span`
  display: grid;
  width: 3rem;
  height: 3rem;
  grid-row: span 2;
  place-items: center;
  border-radius: 50%;
  color: ${theme.colors.green};
  background: ${theme.colors.mint};

  @media (min-width: ${theme.breakpoints.tablet}) {
    margin-bottom: 1rem;
  }
`;

const StepTitle = styled.h3`
  margin: 0;
  color: ${theme.colors.ink};
  font-size: 1.04rem;
  font-weight: 700;
`;

const StepCopy = styled.p`
  margin: 0.2rem 0 0;
  color: ${theme.colors.muted};
  font-size: 0.88rem;
  line-height: 1.55;
`;

const DiscoverySection = styled.section`
  padding: 3.3rem 0 0;
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAF8 100%);
`;

const ContentWidth = styled.div`
  width: min(100% - 2rem, 78rem);
  margin-inline: auto;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 78rem);
  }
`;

const SearchPanel = styled.section`
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.large};
  padding: 1.15rem;
  background: ${theme.colors.surface};
  box-shadow: 0 12px 28px rgba(32, 38, 37, 0.04);

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 1.5rem;
  }
`;

const PanelHeading = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.1rem;

  h2 {
    margin: 0;
    color: ${theme.colors.ink};
    font-size: 1.13rem;
    font-weight: 680;
    letter-spacing: -0.015em;
  }

  p {
    margin: 0;
    color: ${theme.colors.muted};
    font-size: 0.8rem;
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.2rem;
  }
`;

const FiltersAndActions = styled.div`
  display: grid;
  gap: 1rem;
`;

const PanelActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1.05rem;
  padding-top: 1rem;
  border-top: 1px solid ${theme.colors.border};
`;

const SearchTip = styled.p`
  margin: 0;
  color: ${theme.colors.muted};
  font-size: 0.8rem;
`;

const DemoDetails = styled.details`
  margin-top: 0.7rem;
  color: ${theme.colors.muted};
  font-size: 0.82rem;

  summary {
    width: fit-content;
    min-height: 2.75rem;
    padding: 0.6rem 0.25rem;
    cursor: pointer;
    text-underline-offset: 0.2rem;
  }

  summary:hover {
    color: ${theme.colors.green};
    text-decoration: underline;
  }

  button {
    margin-top: 0.6rem;
  }
`;

const ResultSection = styled.section`
  margin: 3rem 0 0;
  scroll-margin-top: 6rem;
`;

const ResultsHeading = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
  margin-bottom: 1rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.2rem;
  }

  h2 {
    margin: 0;
    color: ${theme.colors.ink};
    font-family: ${theme.fonts.display};
    font-size: clamp(1.7rem, 3.5vw, 2.5rem);
    font-weight: 650;
    letter-spacing: -0.04em;
  }

  p {
    margin: 0;
    color: ${theme.colors.muted};
    font-size: 0.88rem;
  }
`;

const ResultGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 42rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem;
  }

  @media (min-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
  }
`;

const StatePanel = styled.div<{ $error?: boolean }>`
  display: grid;
  justify-items: center;
  gap: 0.55rem;
  padding: 3rem 1.25rem;
  border: 1px solid ${({ $error }) => ($error ? "#E4B8C1" : theme.colors.border)};
  border-radius: ${theme.radius.large};
  color: ${({ $error }) => ($error ? theme.colors.error : theme.colors.muted)};
  background: ${({ $error }) => ($error ? theme.colors.errorBg : theme.colors.surface)};
  text-align: center;

  h3 {
    margin: 0.4rem 0 0;
    color: ${({ $error }) => ($error ? theme.colors.error : theme.colors.ink)};
    font-size: 1.2rem;
  }

  p {
    max-width: 31rem;
    margin: 0;
    font-size: 0.93rem;
    line-height: 1.6;
  }
`;

const LoadingDot = styled.span`
  width: 2rem;
  height: 2rem;
  border: 3px solid ${theme.colors.mintStrong};
  border-top-color: ${theme.colors.green};
  border-radius: 50%;
  animation: spin 0.75s linear infinite;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

type SearchState =
  | { status: "loading" }
  | { status: "success"; professionals: Professional[] }
  | { status: "error" };

const { specialties, locations } = getProfessionalFilterOptions();

export function ProfessionalSearch() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [modality, setModality] = useState("");
  const [location, setLocation] = useState("");
  const [simulateError, setSimulateError] = useState(false);
  const [state, setState] = useState<SearchState>({ status: "loading" });
  const resultsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let current = true;
    setState({ status: "loading" });
    const filters: ProfessionalFilters = { query, specialty, modality, location, simulateError };
    const timer = window.setTimeout(() => {
      searchProfessionals(filters)
        .then((professionals) => {
          if (current) setState({ status: "success", professionals });
        })
        .catch(() => {
          if (current) setState({ status: "error" });
        });
    }, 100);

    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [query, specialty, modality, location, simulateError]);

  const filtersAreEmpty = !query && !specialty && !modality && !location;
  const count = state.status === "success" ? state.professionals.length : 0;

  function clearFilters() {
    setQuery("");
    setSpecialty("");
    setModality("");
    setLocation("");
    setSimulateError(false);
  }

  function changeFilter(key: "specialty" | "modality" | "location", value: string) {
    if (key === "specialty") setSpecialty(value);
    if (key === "modality") setModality(value);
    if (key === "location") setLocation(value);
  }

  function submitSearch() {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    resultsRef.current?.scrollIntoView({ behavior, block: "start" });
  }

  return (
    <Main id="main-content" tabIndex={-1}>
      <PageIntro>
        <IntroInner>
          <HeroCopy>
            <Eyebrow>Encontre cuidado para você</Eyebrow>
            <Title>Encontre o atendimento ideal <Highlight>para você.</Highlight></Title>
            <IntroCopy>Conheça profissionais de saúde e explore opções de atendimento de acordo com o que faz sentido para você.</IntroCopy>
            <SearchBar value={query} onChange={setQuery} onSearch={submitSearch} />
            <DemoNote><Icon name="shield" size={17} /> Perfis fictícios criados para demonstrar a busca.</DemoNote>
          </HeroCopy>
          <HeroVisual>
            <HeroImage
              src="/images/diverse-community.png"
              alt="Ilustração de pessoas diversas reunidas, incluindo uma pessoa grávida, sobre fundo azul."
              width={1000}
              height={750}
              sizes="(max-width: 48rem) 100vw, (max-width: 75rem) 45vw, 38rem"
              preload
            />
            <VisualCaption><span>Um espaço para explorar</span><strong>Lacrei Saúde</strong></VisualCaption>
          </HeroVisual>
        </IntroInner>
      </PageIntro>

      <InclusionNotice aria-labelledby="inclusive-care-title">
        <h2 id="inclusive-care-title">Cuidado inclusivo</h2>
        <p>Sua identidade também faz parte do cuidado.</p>
      </InclusionNotice>

      <HowSection aria-labelledby="how-it-works-title">
        <SectionHeading>
          <Eyebrow>Como funciona</Eyebrow>
          <h2 id="how-it-works-title">Conheça as opções no seu tempo.</h2>
        </SectionHeading>
        <Steps>
          <Step>
            <StepIcon><Icon name="search" size={25} /></StepIcon>
            <StepTitle>Busque pelo que precisa</StepTitle>
            <StepCopy>Use nome, especialidade ou filtros para encontrar opções demonstrativas.</StepCopy>
          </Step>
          <Step>
            <StepIcon><Icon name="conversation" size={25} /></StepIcon>
            <StepTitle>Conheça cada abordagem</StepTitle>
            <StepCopy>Leia as informações de cada perfil e veja se a proposta faz sentido para você.</StepCopy>
          </Step>
          <Step>
            <StepIcon><Icon name="heart" size={25} /></StepIcon>
            <StepTitle>Escolha com autonomia</StepTitle>
            <StepCopy>Explore os detalhes e decida qual pode ser o seu próximo passo.</StepCopy>
          </Step>
        </Steps>
      </HowSection>

      <DiscoverySection>
        <ContentWidth>
          <SearchPanel aria-labelledby="search-panel-title">
            <PanelHeading>
              <h2 id="search-panel-title">Refine sua busca</h2>
              <p>Combine especialidade, modalidade e localidade.</p>
            </PanelHeading>
            <FiltersAndActions>
              <Filters
                specialty={specialty}
                modality={modality}
                location={location}
                specialties={specialties}
                locations={locations}
                onChange={changeFilter}
              />
            </FiltersAndActions>
            <PanelActions>
              <SearchTip>Os resultados são atualizados conforme você digita ou altera os filtros.</SearchTip>
              <Button variant="secondary" onClick={clearFilters} disabled={filtersAreEmpty && !simulateError}>
                Limpar filtros
              </Button>
            </PanelActions>
            <DemoDetails>
              <summary>Demonstração de estados da busca</summary>
              <Button variant="text" size="medium" onClick={() => setSimulateError(true)} disabled={simulateError}>
                Simular indisponibilidade
              </Button>
            </DemoDetails>
          </SearchPanel>

          <ResultSection ref={resultsRef} aria-labelledby="results-title" tabIndex={-1}>
            <ResultsHeading>
              <h2 id="results-title">Especialistas em diversas áreas</h2>
              {state.status === "success" && (
                <p role="status">
                  {count} {count === 1 ? "perfil fictício encontrado" : "perfis fictícios encontrados"}
                </p>
              )}
            </ResultsHeading>
            {state.status === "loading" && (
              <StatePanel role="status">
                <LoadingDot aria-hidden="true" />
                <h3>Buscando perfis fictícios</h3>
                <p>Estamos atualizando as opções conforme os critérios selecionados.</p>
              </StatePanel>
            )}
            <div aria-busy={state.status === "loading" ? true : undefined}>
              {state.status === "error" && (
                <StatePanel role="alert" $error>
                  <Icon name="search" size={26} />
                  <h3>Não foi possível atualizar a busca</h3>
                  <p>Esta falha faz parte da demonstração. Tente novamente para restaurar os resultados de exemplo.</p>
                  <Button onClick={() => setSimulateError(false)}>Tentar novamente</Button>
                </StatePanel>
              )}
              {state.status === "success" && state.professionals.length === 0 && (
                <StatePanel>
                  <Icon name="search" size={26} />
                  <h3>Nenhuma opção encontrada por aqui</h3>
                  <p>Tente outro termo ou remova algum filtro para ampliar sua busca.</p>
                  <Button variant="secondary" onClick={clearFilters}>Limpar filtros</Button>
                </StatePanel>
              )}
              {state.status === "success" && state.professionals.length > 0 && (
                <ResultGrid>
                  {state.professionals.map((professional) => (
                    <ProfessionalCard key={professional.id} professional={professional} />
                  ))}
                </ResultGrid>
              )}
            </div>
          </ResultSection>
        </ContentWidth>
      </DiscoverySection>
    </Main>
  );
}
