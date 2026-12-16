import { Link as LinkR } from "react-router-dom";
import styled from "styled-components";

export const Nav = styled.div`
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
  background: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? "rgba(247, 247, 251, 0.85)" : "rgba(10, 9, 16, 0.8)"};
  border-bottom: 1px solid
    ${({ theme }) =>
      theme.bg === "#F7F7FB" ? theme.border : "rgba(255, 255, 255, 0.06)"};
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  width: 100%;
  padding: 0 20px;
  max-width: 1120px;
  gap: 12px;
`;

export const NavLogo = styled(LinkR)`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
`;

export const Span = styled.div`
  padding: 0 4px;
  font-weight: 700;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
`;

export const ThemeButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.1)"};
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;

  &:hover {
    border-color: #a78bfa;
    color: #a78bfa;
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 2px;
  }
`;

export const GhostIconButton = styled(ThemeButton)``;

export const NavItems = styled.ul`
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 22px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media screen and (max-width: 900px) {
    gap: 14px;
  }

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;

  &:hover {
    color: #a78bfa;
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 3px;
  }
`;

export const GitHubButton = styled.a`
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    opacity: 0.92;
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 2px;
  }
`;

export const ButtonContainer = styled.div`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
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
    gap: 8px;
  }
`;

export const MobileMenu = styled.div`
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  flex-direction: column;
  position: fixed;
  inset: 0;
  padding: 88px 24px 32px;
  background: ${({ theme }) => theme.bg};
  z-index: 90;
  overflow-y: auto;
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-size: 20px;
  font-weight: 600;
  text-decoration: none;
  padding: 14px 0;
  border-bottom: 1px solid
    ${({ theme }) =>
      theme.bg === "#F7F7FB" ? theme.border : "rgba(255, 255, 255, 0.06)"};
`;

export const MobileResume = styled.a`
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 52px;
  border-radius: 12px;
  background: #7c3aed;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  flex-shrink: 0;
`;

export const MobileMenuButton = GitHubButton;
export const MobileMenuItems = styled.div``;
export const MobileMenuLink = MobileLink;
export const MobileNavLogo = NavLogo;
