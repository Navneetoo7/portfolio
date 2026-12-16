import { Link as LinkR } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.div`
  background-color: ${({ theme }) => theme.card_light};
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
  @media (max-width: 960px) {
    trastion: 0.8s all ease;
  }
  @media (max-width: 768px) {
    height: 48px;
  }
`;
export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  z-index: 1;
  width: 100%;
  padding: 0 20px;
  max-width: 1200px;
  gap: 12px;
  background-color: ${({ theme }) => theme.card_light};
`;

export const NavLogo = styled(LinkR)`
  flex: 0 0 auto;
  padding: 0;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  min-width: 0;

  svg {
    width: 1.75rem;
    height: 1.75rem;
  }

  @media (max-width: 768px) {
    svg {
      width: 1.5rem;
      height: 1.5rem;
    }
  }
`;
export const Span = styled.div`
  padding: 0 4px;
  font-weight: bold;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export const ThemeButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  min-width: 36px;
  padding: 0 10px;
  margin: 0;
  border-radius: 10px;
  border: 1.5px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.35)" : "rgba(133, 76, 230, 0.55)"};
  background: ${({ theme }) =>
    theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.06)" : "rgba(133, 76, 230, 0.12)"};
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    background: ${({ theme }) =>
      theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.1)" : "rgba(133, 76, 230, 0.2)"};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }

  @media screen and (max-width: 768px) {
    height: 32px;
    min-width: 32px;
    padding: 0 8px;
    font-size: 12px;
  }
`;
export const NavItems = styled.ul`
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 0;
  margin: 0;
  list-style: none;
  min-width: 0;

  @media screen and (max-width: 960px) {
    gap: 16px;
  }

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  :hover {
    color: ${({ theme }) => theme.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }

  &.active {
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

export const GitHubButton = styled.a`
  border: 1.5px solid ${({ theme }) => theme.primary};
  justify-content: center;
  display: inline-flex;
  align-items: center;
  height: 36px;
  border-radius: 10px;
  color: ${({ theme }) => theme.white};
  cursor: pointer;
  padding: 0 14px;
  font-weight: 600;
  text-decoration: none;
  font-size: 13px;
  white-space: nowrap;
  background: ${({ theme }) => theme.primary};
  transition: opacity 0.2s ease, transform 0.2s ease;
  :hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  @media screen and (max-width: 768px) {
    height: 32px;
    font-size: 12px;
    padding: 0 12px;
  }
`;

export const ButtonContainer = styled.div`
  flex: 0 0 auto;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0;
  gap: 8px;
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const MobileIcon = styled.div`
  display: none;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    height: 100%;
    position: absolute;
    top: 0;
    right: 0;
    transform: translateX(-16px);
    font-size: 1.25rem;
    cursor: pointer;
    color: ${({ theme }) => theme.text_primary};
  }
`;

export const MobileMenu = styled.div`
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  flex-direction: column;
  justify-content: flex-start;
  gap: 16px;
  position: absolute;
  top: 56px;
  right: 0;
  width: 100%;
  padding: 20px 28px 28px;
  background: ${({ theme }) => theme.card_light};
  transition: opacity 0.25s ease-in-out;
  border-radius: 0 0 16px 16px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
  border-top: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(0, 0, 0, 0.08)"
        : "rgba(255, 255, 255, 0.08)"};
  opacity: ${({ isOpen }) => (isOpen ? "1" : "0")};
  z-index: ${({ isOpen }) => (isOpen ? "1000" : "-1000")};
  pointer-events: ${({ isOpen }) => (isOpen ? "auto" : "none")};

  @media screen and (max-width: 768px) {
    top: 48px;
  }
`;

export const MobileClose = styled.button`
  align-self: flex-end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
`;

export const MobileMenuItems = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  list-style: none;
  width: 100%;
  height: 100%;
`;

export const MobileMenuLink = styled(LinkR)`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  :hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

export const MobileMenuButton = styled.a`
  border: 1.8px solid ${({ theme }) => theme.primary};
  justify-content: center;
  display: inline-flex;
  align-items: center;
  height: 36px;
  border-radius: 12px;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  padding: 0 16px;
  font-weight: 600;
  text-decoration: none;
  font-size: 14px;
  background: transparent;
  transition: all 0.2s ease-in-out;

  :hover {
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
    transform: translateY(-1px);
  }
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  :hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

export const MobileNavLogo = styled(LinkR)`
  width: 80%;
  padding: 0 6px;
  display: flex;
  justify-content: start;
  align-items: center;
  text-decoration: none;
  @media (max-width: 640px) {
    padding: 0 0px;
  }
`;
