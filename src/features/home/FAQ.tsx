"use client";

import { useState } from "react";
import styled from "styled-components";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { theme } from "@/styles/theme";

const questions = [
  {
    question: "O que é a Lacrei Saúde?",
    answer:
      "A Lacrei Saúde é apresentada neste projeto como uma plataforma que busca facilitar a conexão entre pessoas e profissionais de saúde, valorizando uma experiência acolhedora, respeitosa e inclusiva.",
  },
  {
    question: "Como posso encontrar um profissional?",
    answer:
      'É simples! Clique em “Encontrar atendimento” para acessar a página de profissionais. Você poderá pesquisar por nome ou especialidade e utilizar os filtros disponíveis para refinar sua busca.',
  },
  {
    question: "Posso pesquisar por especialidade?",
    answer:
      "Sim! A página de profissionais permite pesquisar por nome ou especialidade. Assim, você consegue encontrar opções relacionadas ao tipo de atendimento que está procurando.",
  },
  {
    question: "Como funcionam os filtros de busca?",
    answer:
      "Você pode combinar filtros de especialidade, modalidade de atendimento e localização para refinar os resultados. Também é possível remover os filtros aplicados e iniciar uma nova pesquisa.",
  },
  {
    question: "Existem opções de atendimento online e presencial?",
    answer:
      "Os perfis demonstrativos apresentam diferentes modalidades de atendimento. Essas informações permitem visualizar como a modalidade pode ajudar na escolha de um profissional.",
  },
  {
    question: "Como posso conhecer melhor um profissional?",
    answer:
      'Cada profissional possui uma página de detalhes com informações demonstrativas sobre sua especialidade, modalidade de atendimento e apresentação. Basta selecionar “Ver perfil” no card correspondente.',
  },
  {
    question: "Posso agendar uma consulta diretamente pela plataforma?",
    answer:
      "Não. Este projeto é uma demonstração técnica de interface e navegação. Não realiza agendamentos, confirma consultas ou estabelece contato real com profissionais.",
  },
  {
    question: "Os profissionais apresentados são reais?",
    answer:
      "Não. Os profissionais e seus respectivos perfis são fictícios, criados exclusivamente para demonstrar as funcionalidades e a experiência de navegação deste projeto.",
  },
  {
    question: "As informações apresentadas representam políticas oficiais da Lacrei Saúde?",
    answer:
      "Não. Os conteúdos institucionais e as informações desta demonstração são conceituais e foram elaborados exclusivamente para fins demonstrativos. Não representam políticas, garantias ou serviços oficiais.",
  },
  {
    question: "Ainda tenho dúvidas. Como posso entrar em contato?",
    answer:
      "Esta demonstração não possui um canal real de atendimento ou suporte. Você pode explorar as páginas e funcionalidades disponíveis para conhecer a experiência proposta pelo projeto.",
  },
];

const FaqSection = styled.section`
  padding: 5rem 0;
  background: ${theme.colors.surface};

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 7rem 0;
  }
`;

const FaqLayout = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: minmax(14rem, 0.78fr) minmax(0, 1.22fr);
    align-items: start;
    gap: 4rem;
  }
`;

const Intro = styled.div`
  @media (min-width: ${theme.breakpoints.tablet}) {
    position: sticky;
    top: 7rem;
  }
`;

const QuestionList = styled.div`
  border-top: 1px solid ${theme.colors.border};
`;

const QuestionItem = styled.div`
  border-bottom: 1px solid ${theme.colors.border};
`;

const QuestionButton = styled.button`
  display: flex;
  width: 100%;
  min-height: 4.25rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border: 0;
  border-radius: ${theme.radius.small};
  padding: 1rem 0.4rem;
  color: ${theme.colors.ink};
  background: transparent;
  text-align: left;
  font-size: 1rem;
  font-weight: 620;
  line-height: 1.45;
  cursor: pointer;
  transition: color ${theme.motion.fast};

  &:hover {
    color: ${theme.colors.green};
  }

  &:active {
    color: ${theme.colors.greenHover};
  }

  @media (min-width: ${theme.breakpoints.mobile}) {
    font-size: 1.04rem;
  }
`;

const QuestionNumber = styled.span`
  flex: none;
  color: ${theme.colors.green};
  font-variant-numeric: tabular-nums;
  font-size: 0.76rem;
  font-weight: 740;
  letter-spacing: 0.04em;
`;

const QuestionLabel = styled.span`
  flex: 1;
`;

const ToggleIcon = styled.span<{ $expanded: boolean }>`
  display: grid;
  width: 1.65rem;
  height: 1.65rem;
  flex: none;
  place-items: center;
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: 50%;
  color: ${theme.colors.green};
  font-size: 1.15rem;
  font-weight: 450;
  line-height: 1;
  transform: rotate(${({ $expanded }) => ($expanded ? "180deg" : "0deg")});
  transition: transform ${theme.motion.standard}, background ${theme.motion.fast};

  ${QuestionButton}:hover & {
    background: ${theme.colors.mint};
  }
`;

const AnswerPanel = styled.div<{ $expanded: boolean }>`
  display: grid;
  grid-template-rows: ${({ $expanded }) => ($expanded ? "1fr" : "0fr")};
  transition: grid-template-rows ${theme.motion.standard};
`;

const AnswerInner = styled.div`
  min-height: 0;
  overflow: hidden;
`;

const AnswerText = styled.p`
  margin: 0;
  padding: 0.1rem 2.8rem 1.35rem 2.85rem;
  color: ${theme.colors.muted};
  font-size: 0.96rem;
  line-height: 1.75;

  @media (max-width: ${theme.breakpoints.mobile}) {
    padding-right: 1.75rem;
    padding-left: 2.4rem;
    font-size: 0.93rem;
  }
`;

const FaqCta = styled.div`
  display: grid;
  gap: 0.9rem;
  margin-top: 2rem;
  padding-top: 1.6rem;
  border-top: 1px solid ${theme.colors.border};

  h3 {
    margin: 0;
    color: ${theme.colors.ink};
    font-size: 1.13rem;
    font-weight: 640;
    letter-spacing: -0.015em;
    line-height: 1.4;
  }

  p {
    margin: 0;
    color: ${theme.colors.muted};
    font-size: 0.93rem;
    line-height: 1.65;
  }

  a {
    justify-self: start;
  }
`;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <FaqSection id="faq" aria-labelledby="faq-title">
      <FaqLayout>
        <Intro>
          <SectionHeading
            eyebrow="Apoio e informação"
            title="Perguntas frequentes"
            titleId="faq-title"
            description="Tem alguma dúvida? Reunimos algumas respostas para ajudar você a conhecer melhor a experiência e entender como encontrar profissionais."
          />
        </Intro>

        <div>
          <QuestionList>
            {questions.map(({ question, answer }, index) => {
              const itemNumber = String(index + 1).padStart(2, "0");
              const questionId = `faq-question-${itemNumber}`;
              const answerId = `faq-answer-${itemNumber}`;
              const expanded = openIndex === index;

              return (
                <QuestionItem key={question}>
                  <QuestionButton
                    id={questionId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(expanded ? null : index)}
                  >
                    <QuestionNumber aria-hidden="true">{itemNumber}</QuestionNumber>
                    <QuestionLabel>{question}</QuestionLabel>
                    <ToggleIcon $expanded={expanded} aria-hidden="true">
                      {expanded ? "−" : "+"}
                    </ToggleIcon>
                  </QuestionButton>
                  <AnswerPanel
                    id={answerId}
                    $expanded={expanded}
                    aria-hidden={!expanded}
                    aria-labelledby={questionId}
                    role={expanded ? "region" : undefined}
                  >
                    <AnswerInner>
                      <AnswerText>{answer}</AnswerText>
                    </AnswerInner>
                  </AnswerPanel>
                </QuestionItem>
              );
            })}
          </QuestionList>

          <FaqCta>
            <h3>Pronto para encontrar um profissional?</h3>
            <p>Explore os perfis disponíveis e utilize os filtros para encontrar opções relacionadas ao que você procura.</p>
            <Button href="/profissionais" variant="secondary" size="medium">
              Encontrar atendimento
            </Button>
          </FaqCta>
        </div>
      </FaqLayout>
    </FaqSection>
  );
}
