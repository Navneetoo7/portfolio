import React, { useState } from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import ScrollReveal from "../ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 64px 20px 48px;
  box-sizing: border-box;
  scroll-margin-top: 72px;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 640px;
`;

const Eyebrow = styled.div`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #a78bfa;
  margin-bottom: 10px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 28px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.text_primary};
`;

const Sub = styled.p`
  margin: 12px 0 20px;
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
  justify-content: flex-start;
`;

const Chip = styled.span`
  height: 28px;
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: 999px;
  background: ${({ theme }) => theme.chip_bg || "rgba(139, 92, 246, 0.1)"};
  color: ${({ theme }) => theme.chip_text || "#d6bcfa"};
`;

const Links = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Row = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 16px;
  border-radius: 14px;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(139, 92, 246, 0.45);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 3px;
  }
`;

const Icon = styled.span`
  width: 20px;
  text-align: center;
  font-size: 14px;
  color: #a78bfa;
`;

const Label = styled.span`
  flex: 1;
  font-size: 15px;
  font-weight: 500;
  text-align: left;
`;

const Chevron = styled.span`
  color: ${({ theme }) => theme.text_muted || theme.text_secondary};
`;

const InlineCopy = styled.button`
  margin-left: auto;
  border: none;
  background: transparent;
  color: #a78bfa;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 8px;
`;

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(Bio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Container id="contact">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Contact</Eyebrow>
          <Title>Let's talk</Title>
          <Sub>
            Open to Full Stack Developer / Backend Tech Lead roles in Dubai or
            remote.
          </Sub>
        </ScrollReveal>
        <Chips>
          <Chip>{Bio.location}</Chip>
          <Chip>{Bio.visa}</Chip>
          <Chip>{Bio.notice}</Chip>
          <Chip>{Bio.relocate}</Chip>
        </Chips>
        <Links>
          <Row href={`mailto:${Bio.email}`}>
            <Icon aria-hidden="true">✉</Icon>
            <Label>{Bio.email}</Label>
            <InlineCopy type="button" onClick={copyEmail}>
              {copied ? "Copied" : "Copy"}
            </InlineCopy>
          </Row>
          <Row
            href={`https://wa.me/${Bio.phoneTel.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon aria-hidden="true">☎</Icon>
            <Label>{Bio.phone}</Label>
            <Chevron aria-hidden="true">›</Chevron>
          </Row>
          <Row href={Bio.linkedin} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true">in</Icon>
            <Label>LinkedIn</Label>
            <Chevron aria-hidden="true">›</Chevron>
          </Row>
          <Row href={Bio.github} target="_blank" rel="noreferrer">
            <Icon aria-hidden="true">⌥</Icon>
            <Label>GitHub</Label>
            <Chevron aria-hidden="true">›</Chevron>
          </Row>
          <Row
            href={Bio.resume}
            download="Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf"
          >
            <Icon aria-hidden="true">⬇</Icon>
            <Label>Download Resume (PDF)</Label>
            <Chevron aria-hidden="true">›</Chevron>
          </Row>
        </Links>
      </Wrapper>
    </Container>
  );
};

export default Contact;
