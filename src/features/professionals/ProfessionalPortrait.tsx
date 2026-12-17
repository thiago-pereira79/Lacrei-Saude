import Image from "next/image";
import styled from "styled-components";
import { theme } from "@/styles/theme";
import type { Professional } from "@/types/professional";

const Frame = styled.div<{ $variant: "card" | "detail" }>`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ $variant }) => ($variant === "card" ? "4 / 3" : "5 / 6")};
  overflow: hidden;
  border-radius: ${({ $variant }) => ($variant === "card" ? `${theme.radius.large} ${theme.radius.large} 0 0` : theme.radius.large)};
  background: linear-gradient(145deg, ${theme.colors.mint} 0%, #D5EAE2 100%);

  img {
    object-fit: cover;
    object-position: center 35%;
  }
`;

const Initials = styled.span`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: ${theme.colors.green};
  font-family: ${theme.fonts.display};
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 650;
  letter-spacing: -0.06em;
`;

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("pt-BR");
}

export function ProfessionalPortrait({
  professional,
  variant = "card",
}: {
  professional: Professional;
  variant?: "card" | "detail";
}) {
  return (
    <Frame $variant={variant}>
      {professional.image ? (
        <Image
          src={professional.image}
          alt={`Retrato sintético e ilustrativo de ${professional.name}`}
          fill
          sizes={variant === "card" ? "(max-width: 48rem) 100vw, (max-width: 75rem) 50vw, 33vw" : "(max-width: 48rem) 100vw, 42vw"}
        />
      ) : (
        <Initials aria-hidden="true">{getInitials(professional.name)}</Initials>
      )}
    </Frame>
  );
}
