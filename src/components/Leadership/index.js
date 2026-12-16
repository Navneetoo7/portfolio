import React from "react";
import styled from "styled-components";
import { leadership } from "../../data/constants";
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
  max-width: 1120px;
  display: flex;
  flex-direction: column;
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
  text-align: left;
`;

const Desc = styled.p`
  margin: 12px 0 28px;
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 60ch;
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Card = styled.article`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
  }
`;

const CardTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Icon = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: rgba(139, 92, 246, 0.2);
  color: #a78bfa;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
`;

const List = styled.ul`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Item = styled.li`
  font-size: 14.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};

  &::marker {
    color: #8b5cf6;
  }
`;

// Mentoring + stakeholders merged so no one-bullet sparse cards remain.
// TODO: split again once mentoring headcount / stakeholder forums are filled in.
const sections = [
  { key: "architecture", title: "Architecture ownership", mark: "A" },
  {
    key: "collaboration",
    title: "Mentoring & stakeholder collaboration",
    mark: "M",
  },
  { key: "reliability", title: "Reliability & incidents", mark: "R" },
];

const Leadership = () => {
  return (
    <Container id="leadership">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Ownership</Eyebrow>
          <Title>Leadership & Architecture</Title>
          <Desc>
            Architecture, reviews and reliability across enterprise platforms.
          </Desc>
        </ScrollReveal>
        <Stack>
          {sections.map((section) => (
            <Card key={section.key}>
              <CardTitle>
                <Icon aria-hidden="true">{section.mark}</Icon>
                {section.title}
              </CardTitle>
              <List>
                {(leadership[section.key] || []).map((point) => (
                  <Item key={point}>{point}</Item>
                ))}
              </List>
            </Card>
          ))}
        </Stack>
      </Wrapper>
    </Container>
  );
};

export default Leadership;
