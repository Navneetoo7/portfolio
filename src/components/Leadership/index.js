import React from "react";
import styled from "styled-components";
import { leadership } from "../../data/constants";
import ScrollReveal from "../ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  width: 100%;
  padding: 24px 0 40px;
  box-sizing: border-box;
  scroll-margin-top: 72px;

  @media (max-width: 960px) {
    padding: 12px 0 32px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1100px;
  padding: 0 24px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

const Title = styled.h2`
  margin: 0;
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.p`
  margin: 0 auto;
  font-size: 18px;
  text-align: center;
  max-width: 640px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 8px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  background: ${({ theme }) => theme.card};
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.25)"
        : "rgba(133, 76, 230, 0.45)"};
  border-radius: 16px;
  padding: 20px 22px;
  box-sizing: border-box;
`;

const CardTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const List = styled.ul`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Item = styled.li`
  font-size: 14px;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_secondary};

  &::marker {
    color: ${({ theme }) => theme.primary};
  }
`;

const sections = [
  { key: "architecture", title: "Architecture ownership" },
  { key: "mentoring", title: "Mentoring & code reviews" },
  { key: "stakeholders", title: "Stakeholder collaboration" },
  { key: "reliability", title: "Reliability & incidents" },
];

const Leadership = () => {
  return (
    <Container id="leadership">
      <Wrapper>
        <ScrollReveal>
          <Title>Leadership & Architecture</Title>
          <Desc>
            Backend ownership across microservices, reviews, and reliability —
            filled only from verified work. Gaps are marked for interview follow-up.
          </Desc>
        </ScrollReveal>
        <Grid>
          {sections.map((section) => (
            <Card key={section.key}>
              <CardTitle>{section.title}</CardTitle>
              <List>
                {(leadership[section.key] || []).map((point) => (
                  <Item key={point}>{point}</Item>
                ))}
              </List>
            </Card>
          ))}
        </Grid>
      </Wrapper>
    </Container>
  );
};

export default Leadership;
