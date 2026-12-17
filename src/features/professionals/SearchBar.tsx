import { type FormEvent } from "react";
import { theme } from "@/styles/theme";
import styled from "styled-components";
import { Icon } from "@/components/ui/Icon";

const SearchForm = styled.form`
  display: grid;
  gap: 0.65rem;

  @media (min-width: 32rem) {
    grid-template-columns: minmax(0, 1fr) auto;
  }
`;

const SearchWrap = styled.div`
  display: grid;
  gap: 0.45rem;
`;

const Label = styled.label`
  color: ${theme.colors.ink};
  font-size: 0.86rem;
  font-weight: 680;
`;

const FieldWrap = styled.div`
  position: relative;
  display: flex;
  min-height: 3.5rem;
  align-items: center;
  border: 1px solid ${theme.colors.borderStrong};
  border-radius: ${theme.radius.pill};
  background: ${theme.colors.surface};

  &:focus-within {
    border-color: ${theme.colors.green};
    outline: 3px solid ${theme.colors.focus};
    outline-offset: 3px;
    box-shadow: none;
  }
`;

const SearchIcon = styled.span`
  display: grid;
  place-items: center;
  padding-left: 1.1rem;
  color: ${theme.colors.green};
`;

const Input = styled.input`
  width: 100%;
  min-width: 0;
  height: 3.4rem;
  border: 0;
  outline: 0;
  padding: 0.65rem 1rem 0.65rem 0.7rem;
  color: ${theme.colors.ink};
  background: transparent;

  &::placeholder {
    color: ${theme.colors.muted};
    opacity: 0.88;
  }

  &:focus-visible {
    outline: 0;
    box-shadow: none;
  }
`;

const SearchButton = styled.button`
  display: inline-flex;
  min-height: 3.5rem;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  border: 1px solid ${theme.colors.green};
  border-radius: ${theme.radius.pill};
  padding: 0.8rem 1.35rem;
  color: ${theme.colors.surface};
  background: ${theme.colors.green};
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background ${theme.motion.fast}, transform ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.greenHover};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export function SearchBar({
  value,
  onChange,
  onSearch,
}: {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch();
  }

  return (
    <SearchForm role="search" aria-label="Buscar profissionais" onSubmit={handleSubmit}>
      <SearchWrap>
        <Label htmlFor="professional-search">Nome ou especialidade</Label>
        <FieldWrap>
          <SearchIcon><Icon name="search" size={20} /></SearchIcon>
          <Input
            id="professional-search"
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Ex.: psicologia, nutrição..."
            autoComplete="off"
          />
        </FieldWrap>
      </SearchWrap>
      <SearchButton type="submit">Buscar <Icon name="arrow" size={18} /></SearchButton>
    </SearchForm>
  );
}
