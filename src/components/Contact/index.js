import React, { useState } from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import ScrollReveal from "../ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  width: 100%;
  padding: 24px 0 48px;
  box-sizing: border-box;
  scroll-margin-top: 72px;

  @media (max-width: 960px) {
    padding: 12px 0 40px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  gap: 16px;
  padding: 0 24px;
  box-sizing: border-box;
  text-align: center;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const Title = styled.h2`
  margin: 0;
  font-size: 36px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.25;

  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

const Meta = styled.p`
  margin: 0;
  font-size: 16px;
  max-width: 600px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.55;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Links = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
  width: 100%;
  max-width: 480px;
`;

const LinkRow = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  font-size: 16px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.25)"
        : "rgba(133, 76, 230, 0.45)"};
  background: ${({ theme }) => theme.card};
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 3px;
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 14px;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  color: ${({ theme }) => theme.text_primary};
  font-size: 16px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.25)"
        : "rgba(133, 76, 230, 0.45)"};
  background: ${({ theme }) => theme.card};

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 14px;
  }
`;

const Label = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const Value = styled.span`
  font-weight: 500;
`;

const CopyButton = styled.button`
  border: 1px solid ${({ theme }) => theme.primary};
  background: transparent;
  color: ${({ theme }) => theme.primary};
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
`;

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(Bio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Container id="contact">
      <Wrapper>
        <ScrollReveal>
          <Title>Open to Backend Tech Lead roles in Dubai or remote</Title>
          <Meta>
            {Bio.location} • {Bio.visa} • {Bio.notice} • Willing to relocate
            anywhere in UAE
          </Meta>
        </ScrollReveal>
        <Links>
          <Row>
            <Label>Email:</Label>
            <Value>{Bio.email}</Value>
            <CopyButton type="button" onClick={copyEmail} aria-label="Copy email">
              {copied ? "Copied" : "Copy"}
            </CopyButton>
          </Row>
          <LinkRow href={`mailto:${Bio.email}`}>
            <Label>Send email</Label>
          </LinkRow>
          <LinkRow
            href={`https://wa.me/${Bio.phoneTel.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
          >
            <Label>Phone / WhatsApp:</Label>
            <Value>{Bio.phone}</Value>
          </LinkRow>
          <LinkRow href={Bio.linkedin} target="_blank" rel="noreferrer">
            <Label>LinkedIn:</Label>
            <Value>linkedin.com/in/navneetoo7</Value>
          </LinkRow>
          <LinkRow href={Bio.github} target="_blank" rel="noreferrer">
            <Label>GitHub:</Label>
            <Value>github.com/Navneetoo7</Value>
          </LinkRow>
        </Links>
      </Wrapper>
    </Container>
  );
};

export default Contact;
