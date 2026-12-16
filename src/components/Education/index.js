import React from "react";
import styled from "styled-components";
import { education } from "../../data/constants";
import EducationCard from "../Cards/EducationCard";
import ScrollReveal from "../ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 64px 20px;
  box-sizing: border-box;
  scroll-margin-top: 72px;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 900px;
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

const Desc = styled.p`
  margin: 12px 0 28px;
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 60ch;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Education = () => {
  return (
    <Container id="education">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Background</Eyebrow>
          <Title>Education</Title>
          <Desc>Computer Engineering foundation from Mumbai University.</Desc>
        </ScrollReveal>
        <List>
          {education.map((edu, index) => (
            <ScrollReveal key={edu.id} delay={index * 60} direction="up" fullWidth>
              <EducationCard education={edu} />
            </ScrollReveal>
          ))}
        </List>
      </Wrapper>
    </Container>
  );
};

export default Education;
