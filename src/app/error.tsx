"use client";

import styled from "styled-components";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { theme } from "@/styles/theme";

const ErrorPage = styled.main`
  display: grid;
  min-height: 68vh;
  align-items: center;
  padding-block: 4rem;
`;

const ErrorContent = styled.div`
  max-width: 42rem;
  margin-inline: auto;
  text-align: center;

  h1 {
    margin: 0;
    color: ${theme.colors.ink};
    font-family: ${theme.fonts.display};
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 620;
    letter-spacing: -0.035em;
    line-height: 1.12;
  }

  p {
    margin: 1rem 0 1.5rem;
    color: ${theme.colors.muted};
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
`;

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <ErrorPage id="main-content" tabIndex={-1}>
      <Container>
        <ErrorContent role="alert">
          <h1>Algo não saiu como esperado.</h1>
          <p>O conteúdo não pôde ser carregado agora. Você pode tentar novamente ou voltar ao início.</p>
          <Actions>
            <Button onClick={reset}>Tentar novamente</Button>
            <Button href="/" variant="secondary">Voltar ao início</Button>
          </Actions>
        </ErrorContent>
      </Container>
    </ErrorPage>
  );
}
