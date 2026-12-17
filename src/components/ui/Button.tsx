"use client";

import { theme } from "@/styles/theme";
import Link from "next/link";
import type { MouseEvent, MouseEventHandler, ReactNode } from "react";
import styled, { css } from "styled-components";

type ButtonVariant = "primary" | "secondary" | "light" | "text";
type ButtonSize = "medium" | "large";

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}

type ButtonProps = ButtonBaseProps & (
  | {
      href: string;
      type?: never;
      onClick?: MouseEventHandler<HTMLAnchorElement>;
      disabled?: never;
      resetScroll?: boolean;
    }
  | {
      href?: never;
      type?: "button" | "submit" | "reset";
      onClick?: MouseEventHandler<HTMLButtonElement>;
      disabled?: boolean;
      resetScroll?: never;
    }
);

const buttonStyles = css<{ $variant: ButtonVariant; $size: ButtonSize }>`
  display: inline-flex;
  min-height: ${({ $size }) => ($size === "large" ? "3.5rem" : "3rem")};
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  border: 1.5px solid transparent;
  border-radius: ${theme.radius.pill};
  padding: ${({ $size }) => ($size === "large" ? "0.85rem 1.5rem" : "0.7rem 1.15rem")};
  color: ${({ $variant }) =>
    $variant === "light"
      ? theme.colors.ink
      : $variant === "secondary" || $variant === "text"
        ? theme.colors.green
        : theme.colors.surface};
  background: ${({ $variant }) => {
    if ($variant === "light") return theme.colors.surface;
    if ($variant === "secondary") return "transparent";
    if ($variant === "text") return "transparent";
    return theme.colors.green;
  }};
  border-color: ${({ $variant }) =>
    $variant === "secondary" ? theme.colors.borderStrong : "transparent"};
  font-weight: 650;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background ${theme.motion.fast},
    border-color ${theme.motion.fast},
    color ${theme.motion.fast}, transform ${theme.motion.fast};

  &:hover {
    background: ${({ $variant }) => {
      if ($variant === "light") return "#E8F3EE";
      if ($variant === "secondary") return theme.colors.mint;
      if ($variant === "text") return "rgba(0, 124, 97, 0.08)";
      return theme.colors.greenHover;
    }};
    border-color: ${({ $variant }) =>
      $variant === "secondary" ? theme.colors.green : "transparent"};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.72;
    transform: none;
  }

  ${({ $variant }) =>
    $variant === "text" &&
    css`
      color: ${theme.colors.green};
      padding-inline: 0.35rem;
    `}
`;

const StyledButton = styled.button<{ $variant: ButtonVariant; $size: ButtonSize }>`
  ${buttonStyles}
`;

const StyledLink = styled(Link)<{ $variant: ButtonVariant; $size: ButtonSize }>`
  ${buttonStyles}
`;

export function Button({
  children,
  href,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  disabled,
  className,
  resetScroll = false,
  ...ariaProps
}: ButtonProps) {
  if (href !== undefined) {
    const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
      const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (resetScroll && !modifiedClick) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }

      onClick?.(event);
    };

    return (
      <StyledLink
        href={href}
        scroll={resetScroll ? false : undefined}
        $variant={variant}
        $size={size}
        className={className}
        onClick={handleLinkClick}
        aria-label={ariaProps["aria-label"]}
        aria-expanded={ariaProps["aria-expanded"]}
        aria-controls={ariaProps["aria-controls"]}
      >
        {children}
      </StyledLink>
    );
  }

  return (
    <StyledButton
      type={type}
      $variant={variant}
      $size={size}
      onClick={onClick}
      disabled={disabled}
      className={className}
      aria-label={ariaProps["aria-label"]}
      aria-expanded={ariaProps["aria-expanded"]}
      aria-controls={ariaProps["aria-controls"]}
    >
      {children}
    </StyledButton>
  );
}
