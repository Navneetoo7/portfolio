import React from "react";
import styled from "styled-components";
import { projects } from "../../data/constants";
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

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
`;

const Card = styled.article`
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
  }
`;

const Header = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const IconTile = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.15);
  color: #a78bfa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
`;

const HeaderText = styled.div`
  min-width: 0;
`;

const ProjectTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
`;

const Meta = styled.p`
  margin: 4px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.text_muted || theme.text_secondary};
`;

const Label = styled.div`
  margin-top: 16px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #a78bfa;
`;

const Body = styled.p`
  margin: 6px 0 0;
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const ResultBox = styled.div`
  margin-top: 8px;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.22);
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.45;
`;

const Note = styled.p`
  margin: 10px 0 0;
  font-size: 12.5px;
  color: ${({ theme }) => theme.text_muted || theme.text_secondary};
  font-style: italic;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
  justify-content: flex-start;
`;

const Tag = styled.span`
  height: 28px;
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: 999px;
  background: ${({ theme }) => theme.chip_bg || "rgba(139, 92, 246, 0.1)"};
  color: ${({ theme }) => theme.chip_text || "#d6bcfa"};
`;

const Projects = () => {
  return (
    <Container id="projects">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Selected work</Eyebrow>
          <Title>Projects</Title>
          <Desc>
            Backend and AI systems I have built and owned in production.
          </Desc>
        </ScrollReveal>
        <CardContainer>
          {projects.map((project) => (
            <Card key={project.id}>
              <Header>
                <IconTile aria-hidden="true">
                  {project.title.charAt(0)}
                </IconTile>
                <HeaderText>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <Meta>
                    {project.role}
                    {project.year ? ` • ${project.year}` : ""}
                  </Meta>
                </HeaderText>
              </Header>
              <Label>Problem</Label>
              <Body>{project.problem}</Body>
              <Label>Built / owned</Label>
              <Body>{project.built}</Body>
              {project.result ? (
                <>
                  <Label>Result</Label>
                  <ResultBox>{project.result}</ResultBox>
                </>
              ) : project.confidential ? (
                <Note>
                  Internal enterprise system — architecture details available in
                  interview.
                </Note>
              ) : null}
              <Tags>
                {project.tags.slice(0, 5).map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Tags>
            </Card>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;
