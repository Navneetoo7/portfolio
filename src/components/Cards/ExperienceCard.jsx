import React from "react";
import styled from "styled-components";

const Description = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  font-size: 15px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary + 99};
  margin-bottom: 10px;
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Summary = styled.p`
  margin: 0 0 8px 0;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Scope = styled.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.45;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;

  span {
    color: ${({ theme }) => theme.primary};
    font-weight: 700;
  }

  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Points = styled.ul`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Point = styled.li`
  line-height: 1.45;
  color: ${({ theme }) => theme.text_primary + "cc"};
  &::marker {
    color: ${({ theme }) => theme.primary};
  }
`;

const Card = styled.article`
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  border-radius: 12px;
  background: ${({ theme }) => theme.card};
  padding: 16px 18px;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease-in-out;
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.25)"
        : "rgba(133, 76, 230, 0.45)"};
  box-shadow: ${({ theme }) =>
    theme.bg === "#FFFFFF"
      ? "0 8px 24px rgba(23, 92, 230, 0.08)"
      : "0 8px 24px rgba(0, 0, 0, 0.25)"};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "0 12px 28px rgba(23, 92, 230, 0.14)"
        : "0 12px 28px rgba(0, 0, 0, 0.35)"};
  }

  @media only screen and (max-width: 768px) {
    padding: 12px;
    gap: 8px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover {
      transform: none;
    }
  }
`;

const Top = styled.div`
  width: 100%;
  display: flex;
  gap: 12px;
`;

const Image = styled.img`
  height: 50px;
  width: 50px;
  object-fit: contain;
  background-color: ${({ theme }) =>
    theme.bg === "#FFFFFF" ? "#f5f5f7" : "#ffffff"};
  border-radius: 10px;
  margin-top: 4px;
  padding: 4px;
  flex-shrink: 0;
  @media only screen and (max-width: 768px) {
    height: 40px;
    width: 40px;
  }
`;

const Body = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const Role = styled.h3`
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
  @media only screen and (max-width: 768px) {
    font-size: 20px;
  }
`;

const Company = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin-top: 2px;
  @media only screen and (max-width: 768px) {
    font-size: 14px;
  }
`;

const Date = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 4px;
  @media only screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

const Skills = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
`;

const SkillsLabel = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ItemWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Skill = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) =>
    theme.bg === "#FFFFFF"
      ? "rgba(133, 76, 230, 0.08)"
      : "rgba(133, 76, 230, 0.18)"};
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.2)"
        : "rgba(133, 76, 230, 0.35)"};
  border-radius: 999px;
  padding: 5px 10px;
  @media only screen and (max-width: 768px) {
    font-size: 11px;
    padding: 4px 8px;
  }
`;

const ExperienceCard = ({ experience }) => {
  const [imgSrc, setImgSrc] = React.useState(experience.img);
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    experience.company || "Company"
  )}&background=854CE6&color=fff&size=128&bold=true`;
  const points = experience.points || [];
  // Show up to 4 bullets by default; remaining stay expanded (no Read more hide)
  const visiblePoints = points.slice(0, 4);

  return (
    <Card>
      <Top>
        <Image
          src={imgSrc || fallback}
          alt={`${experience.company} logo`}
          width={50}
          height={50}
          loading="lazy"
          onError={() => setImgSrc(fallback)}
        />
        <Body>
          <Role>{experience.role}</Role>
          <Company>{experience.company}</Company>
          <Date>{experience.date}</Date>
        </Body>
      </Top>
      <Description>
        {experience.desc && <Summary>{experience.desc}</Summary>}
        {experience.scope && (
          <Scope>
            <span>Scope:</span> {experience.scope}
          </Scope>
        )}
        {visiblePoints.length > 0 && (
          <Points>
            {visiblePoints.map((point) => (
              <Point key={point}>{point}</Point>
            ))}
          </Points>
        )}
        {experience?.skills && (
          <Skills>
            <SkillsLabel>Skills</SkillsLabel>
            <ItemWrapper>
              {experience.skills.map((skill) => (
                <Skill key={skill}>{skill}</Skill>
              ))}
            </ItemWrapper>
          </Skills>
        )}
      </Description>
    </Card>
  );
};

export default ExperienceCard;
