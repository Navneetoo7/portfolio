import styled from "styled-components";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Bio } from "../../data/constants";

const FooterContainer = styled.div`
  width: 100%;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  border-top: 1px solid
    ${({ theme }) =>
      theme.bg === "#F7F7FB" ? theme.border : "rgba(255, 255, 255, 0.06)"};
`;

const FooterWrapper = styled.footer`
  width: 100%;
  max-width: 1120px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
`;

const Logo = styled.p`
  margin: 0;
  font-weight: 700;
  font-size: 18px;
  color: #a78bfa;
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 14px 18px;
  justify-content: center;
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  font-size: 14px;

  &:hover {
    color: #a78bfa;
  }
`;

const SocialMediaIcons = styled.div`
  display: flex;
  gap: 8px;
`;

const SocialMediaIcon = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: ${({ theme }) => theme.text_primary};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};

  &:hover {
    color: #a78bfa;
    border-color: #a78bfa;
  }
`;

const Copyright = styled.p`
  margin: 0;
  font-size: 13px;
  color: #8e89a3;
  text-align: center;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Logo>Navneet Chaurasiya</Logo>
        <Nav>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#leadership">Leadership</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </Nav>
        <SocialMediaIcons>
          <SocialMediaIcon
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <GitHubIcon fontSize="small" />
          </SocialMediaIcon>
          <SocialMediaIcon
            href={Bio.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon fontSize="small" />
          </SocialMediaIcon>
        </SocialMediaIcons>
        <Copyright>
          &copy; 2026 Navneet Chaurasiya. All rights reserved.
        </Copyright>
      </FooterWrapper>
    </FooterContainer>
  );
}

export default Footer;
