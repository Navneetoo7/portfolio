import React from "react";
import {
  Nav,
  NavLink,
  NavbarContainer,
  Span,
  NavLogo,
  NavItems,
  GitHubButton,
  ButtonContainer,
  MobileIcon,
  MobileMenu,
  MobileLink,
  ThemeButton,
  MobileResume,
  GhostIconButton,
} from "./NavbarStyledComponent";
import { DiCssdeck } from "react-icons/di";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { Bio } from "../../data/constants";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggleTheme = () => setDarkMode((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <Nav>
      <NavbarContainer>
        <NavLogo to="/">
          <a
            href="#about"
            style={{
              display: "flex",
              alignItems: "center",
              color: "inherit",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            <DiCssdeck size="1.75rem" aria-hidden="true" color="#7C3AED" />
            <Span>Navneet</Span>
          </a>
        </NavLogo>
        <MobileIcon>
          <GhostIconButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
          </GhostIconButton>
          <GhostIconButton
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </GhostIconButton>
        </MobileIcon>
        <NavItems>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#leadership">Leadership</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </NavItems>
        <ButtonContainer>
          <ThemeButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <FaSun size={15} /> : <FaMoon size={15} />}
          </ThemeButton>
          <GitHubButton
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            GitHub Profile
          </GitHubButton>
        </ButtonContainer>
        <MobileMenu id="mobile-nav" isOpen={isOpen} aria-hidden={!isOpen}>
          <MobileLink href="#about" onClick={closeMenu}>
            About
          </MobileLink>
          <MobileLink href="#experience" onClick={closeMenu}>
            Experience
          </MobileLink>
          <MobileLink href="#leadership" onClick={closeMenu}>
            Leadership
          </MobileLink>
          <MobileLink href="#projects" onClick={closeMenu}>
            Projects
          </MobileLink>
          <MobileLink href="#skills" onClick={closeMenu}>
            Skills
          </MobileLink>
          <MobileLink href="#education" onClick={closeMenu}>
            Education
          </MobileLink>
          <MobileLink href="#contact" onClick={closeMenu}>
            Contact
          </MobileLink>
          <MobileResume
            href={Bio.resume}
            download="Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf"
            onClick={closeMenu}
          >
            Download Resume (PDF)
          </MobileResume>
        </MobileMenu>
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
