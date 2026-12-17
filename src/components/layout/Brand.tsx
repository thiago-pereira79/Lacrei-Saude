import { theme } from "@/styles/theme";
import Link from "next/link";
import styled from "styled-components";

const BrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.68rem;
  color: ${theme.colors.ink};
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: -0.035em;
  text-decoration: none;
  white-space: nowrap;
`;

const Mark = styled.svg`
  width: 2rem;
  height: 2rem;
  flex: none;
`;

export function Brand() {
  return (
    <BrandLink href="/" aria-label="Lacrei Saúde — página inicial">
      <Mark viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 3.5c-6.6 0-12 5.4-12 12 0 9.3 12 17 12 17s12-7.7 12-17c0-6.6-5.4-12-12-12Z" fill="#007C61" />
        <path d="M18 10v11M12.5 15.5h11" stroke="white" strokeLinecap="round" strokeWidth="2.5" />
      </Mark>
      <span>Lacrei Saúde</span>
    </BrandLink>
  );
}
