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
  MobileClose,
} from "./NavbarStyledComponent";
import { DiCssdeck } from "react-icons/di";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { Bio } from "../../data/constants";
import { useTheme } from "styled-components";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const theme = useTheme();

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
            <DiCssdeck size="1.75rem" aria-hidden="true" />{" "}
            <Span>Navneet</Span>
          </a>
        </NavLogo>
        <MobileIcon>
          <ThemeButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Light mode" : "Dark mode"}
            style={{ marginRight: "12px" }}
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
          </ThemeButton>
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((v) => !v)}
            style={{
              background: "transparent",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              padding: 4,
              display: "inline-flex",
            }}
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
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
            title={darkMode ? "Light mode" : "Dark mode"}
          >
            {darkMode ? <FaSun size={15} /> : <FaMoon size={15} />}
          </ThemeButton>
          <GitHubButton
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            GitHub
          </GitHubButton>
        </ButtonContainer>
        <MobileMenu id="mobile-nav" isOpen={isOpen} aria-hidden={!isOpen}>
          <MobileClose
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <FaTimes size={18} />
          </MobileClose>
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
          <ThemeButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            style={{ width: "max-content" }}
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
            {darkMode ? "Light mode" : "Dark mode"}
          </ThemeButton>
          <GitHubButton
            style={{
              padding: "10px 16px",
              background: `${theme.primary}`,
              color: "white",
              width: "max-content",
            }}
            href={Bio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            Github Profile
          </GitHubButton>
        </MobileMenu>
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
