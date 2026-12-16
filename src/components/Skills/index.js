import React from "react";
import styled from "styled-components";
import { alsoWorkedWith, skills } from "../../data/constants";
import ScrollReveal from "../ScrollReveal";
import { useTheme } from "styled-components";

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

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
`;

const Skill = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
  border-radius: 16px;
  padding: 20px;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
  }
`;

const SkillTitle = styled.h3`
  margin: 0 0 14px;
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  text-align: left;
`;

const SkillList = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkillItem = styled.div`
  height: 40px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? theme.text_primary : "#ede9fe"};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  border-radius: 999px;
  padding: 0 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? "rgba(109,40,217,.04)" : "rgba(255,255,255,.03)"};
`;

const IconTile = styled.span`
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
`;

const SkillImage = styled.img`
  width: 16px;
  height: 16px;
  object-fit: contain;
  filter: ${({ $invert }) => ($invert ? "invert(1)" : "none")};
`;

const Also = styled.p`
  margin: 20px 0 0;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;

  strong {
    color: ${({ theme }) => theme.text_primary};
  }
`;

const Skills = () => {
  const theme = useTheme();
  const isDark = theme.bg !== "#F7F7FB" && theme.bg !== "#FFFFFF";

  return (
    <Container id="skills">
      <Wrapper>
        <ScrollReveal>
          <Eyebrow>Stack</Eyebrow>
          <Title>Skills</Title>
          <Desc>
            Full stack across React/Next.js and NestJS/Node.js, plus cloud,
            data, and production RAG — refined through 6+ years of shipping
            enterprise software.
          </Desc>
        </ScrollReveal>
        <SkillsContainer>
          {skills.map((skill) => (
            <Skill key={skill.title}>
              <SkillTitle>{skill.title}</SkillTitle>
              <SkillList>
                {skill.skills.map((item) => (
                  <SkillItem key={item.name}>
                    {!item.textOnly && item.image ? (
                      <IconTile>
                        <SkillImage
                          src={item.image}
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                          $invert={Boolean(item.darkInvert && isDark)}
                        />
                      </IconTile>
                    ) : null}
                    {item.name}
                  </SkillItem>
                ))}
              </SkillList>
            </Skill>
          ))}
        </SkillsContainer>
        <Also>
          <strong>Also worked with:</strong> {alsoWorkedWith.join(", ")}
        </Also>
      </Wrapper>
    </Container>
  );
};

export default Skills;
