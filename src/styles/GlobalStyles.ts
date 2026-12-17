import { createGlobalStyle } from "styled-components";
import { theme } from "@/styles/theme";

export const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 6rem;
    background: ${theme.colors.cream};
  }

  body {
    margin: 0;
    color: ${theme.colors.text};
    background: ${theme.colors.cream};
    font-family: ${theme.fonts.body};
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  button,
  input,
  select {
    font: inherit;
  }

  button,
  a,
  select {
    -webkit-tap-highlight-color: transparent;
  }

  a {
    color: inherit;
  }

  .skip-link {
    position: fixed;
    z-index: 50;
    top: 0.75rem;
    left: 0.75rem;
    transform: translateY(-160%);
    border-radius: ${theme.radius.small};
    padding: 0.7rem 1rem;
    color: #fff;
    background: ${theme.colors.ink};
    font-weight: 650;
    text-decoration: none;
  }

  .skip-link:focus {
    transform: translateY(0);
  }

  :focus-visible {
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 3px;
    box-shadow: ${theme.shadow.focus};
  }

  ::selection {
    color: #fff;
    background: ${theme.colors.green};
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
