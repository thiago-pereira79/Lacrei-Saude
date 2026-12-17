import { theme } from "@/styles/theme";
import styled from "styled-components";

const HeadingGroup = styled.div<{ $align?: "left" | "center" }>`
  max-width: 46rem;
  text-align: ${({ $align }) => $align ?? "left"};
  margin-inline: ${({ $align }) => ($align === "center" ? "auto" : "0")};
`;

const Eyebrow = styled.p`
  margin: 0 0 0.7rem;
  color: ${theme.colors.green};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  line-height: 1.3;
  text-transform: uppercase;
`;

const Title = styled.h2`
  margin: 0;
  color: ${theme.colors.ink};
  font-family: ${theme.fonts.display};
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.1;
  text-wrap: balance;
`;

const Description = styled.p`
  max-width: 40rem;
  margin: 1.1rem 0 0;
  color: ${theme.colors.muted};
  font-size: 1.08rem;
  line-height: 1.7;
`;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleId,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
}) {
  return (
    <HeadingGroup $align={align}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title id={titleId}>{title}</Title>
      {description && <Description>{description}</Description>}
    </HeadingGroup>
  );
}
