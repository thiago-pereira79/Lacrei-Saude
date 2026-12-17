import { theme } from "@/styles/theme";
import styled from "styled-components";

export const Container = styled.div`
  width: min(100% - 2.5rem, 76rem);
  margin-inline: auto;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 76rem);
  }
`;
