import React from "react";
import styled from "styled-components";
import ExperienceCard from "../Cards/ExperienceCard";
import { experiences } from "../../data/constants";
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
  gap: 16px;
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Career</Eyebrow>
          <Title>Selected Impact</Title>
          <Desc>
            Backend and AI systems across enterprise automation, FinTech,
            OTT/EdTech, and banking.
          </Desc>
        </ScrollReveal>
        <List>
          {experiences.map((experience, index) => (
            <ScrollReveal key={experience.id} delay={index * 60} direction="up" fullWidth>
              <ExperienceCard experience={experience} />
            </ScrollReveal>
          ))}
        </List>
      </Wrapper>
    </Container>
  );
};

export default Experience;
