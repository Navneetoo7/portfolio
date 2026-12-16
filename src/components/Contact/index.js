import React, { useState } from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import ScrollReveal from "../ScrollReveal";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  width: 100%;
  padding: 24px 0 48px;
  box-sizing: border-box;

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

const Header = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 42px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
  text-align: center;
  width: 100%;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.p`
  margin: 0 auto;
  font-size: 17px;
  max-width: 34ch;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.55;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 15px;
    max-width: 32ch;
  }
`;

const Meta = styled.p`
  margin: 0 auto;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 36ch;
  text-align: center;
`;

const Links = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
  width: 100%;
  max-width: 420px;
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

const CopyBtn = styled.button`
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.primary};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  padding: 2px 6px;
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
          <Header>
            <Title>Contact</Title>
            <Desc>
              Open to Full Stack / Backend Lead roles in Dubai or remote.
            </Desc>
            <Meta>
              {Bio.location} • {Bio.visa} • {Bio.notice} • {Bio.relocate}
            </Meta>
          </Header>
        </ScrollReveal>
        <Links>
          <LinkRow href={`mailto:${Bio.email}`}>
            <Label>Email:</Label>
            <Value>{Bio.email}</Value>
            <CopyBtn type="button" onClick={copyEmail}>
              {copied ? "Copied" : "Copy"}
            </CopyBtn>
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
          <LinkRow
            href={Bio.resume}
            download="Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf"
          >
            <Label>Resume:</Label>
            <Value>Download PDF</Value>
          </LinkRow>
        </Links>
      </Wrapper>
    </Container>
  );
};

export default Contact;
