"use client";

import { theme } from "@/styles/theme";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import styled from "styled-components";
import { Brand } from "@/components/layout/Brand";
import { Button } from "@/components/ui/Button";

const HeaderShell = styled.header`
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid rgba(200, 216, 211, 0.7);
  background: rgba(244, 244, 242, 0.94);
  backdrop-filter: blur(14px);
`;

const HeaderInner = styled.div`
  display: flex;
  width: min(100% - 2rem, 76rem);
  min-height: 4.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-inline: auto;

  @media (min-width: ${theme.breakpoints.tablet}) {
    width: min(100% - 4rem, 76rem);
    min-height: 5rem;
  }
`;

const Nav = styled.nav<{ $open: boolean }>`
  position: absolute;
  top: calc(100% + 1px);
  right: 0;
  left: 0;
  display: ${({ $open }) => ($open ? "grid" : "none")};
  gap: 0.25rem;
  padding: 0.85rem 1rem 1.25rem;
  border-bottom: 1px solid ${theme.colors.border};
  background: ${theme.colors.cream};

  @media (min-width: ${theme.breakpoints.navigation}) {
    position: static;
    display: flex;
    align-items: center;
    gap: 1.8rem;
    padding: 0;
    border: 0;
    background: transparent;
  }
`;

const NavLink = styled(Link)`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  border-radius: ${theme.radius.pill};
  padding: 0.55rem 0.75rem;
  color: ${theme.colors.text};
  font-size: 0.92rem;
  font-weight: 570;
  text-decoration: none;
  transition: color ${theme.motion.fast}, background ${theme.motion.fast};

  &:hover {
    color: ${theme.colors.green};
    background: ${theme.colors.mint};
  }

  &[aria-current="page"] {
    color: ${theme.colors.green};
    font-weight: 720;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;

  > a {
    display: none;
  }

  @media (min-width: ${theme.breakpoints.navigation}) {
    > a {
      display: inline-flex;
    }
  }
`;

const MenuToggle = styled.button`
  display: inline-grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: 50%;
  color: ${theme.colors.ink};
  background: ${theme.colors.surface};
  cursor: pointer;

  @media (min-width: ${theme.breakpoints.navigation}) {
    display: none;
  }
`;

export function Header({ currentPage }: { currentPage: "home" | "directory" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();

    const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (modifiedClick) return;

    window.scrollTo({ top: 0, behavior: "instant" });

    if (currentPage === "home") {
      event.preventDefault();
    }
  };
  const handleNavigationKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <HeaderShell>
      <HeaderInner>
        <Brand />
        <MenuToggle
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          ) : (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          )}
        </MenuToggle>
        <Nav
          id="primary-navigation"
          aria-label="Navegação principal"
          $open={menuOpen}
          onKeyDown={handleNavigationKeyDown}
        >
          <NavLink href="/" scroll={false} aria-current={currentPage === "home" ? "page" : undefined} onClick={handleHomeClick}>
            Início
          </NavLink>
          <NavLink href="/#sobre" onClick={closeMenu}>Nossa missão</NavLink>
          <NavLink href="/#como-funciona" onClick={closeMenu}>Como funciona</NavLink>
          <NavLink href="/#faq" onClick={closeMenu}>FAQ</NavLink>
        </Nav>
        <HeaderActions>
          <Button href="/profissionais" size="medium" resetScroll>Encontrar atendimento</Button>
        </HeaderActions>
      </HeaderInner>
    </HeaderShell>
  );
}
