import React from "react";
import styled from "styled-components";

const Card = styled.article`
  width: 100%;
  border-radius: 16px;
  background: ${({ theme }) => theme.card};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
  }
`;

const Top = styled.div`
  display: flex;
  gap: 14px;
  align-items: center;
`;

const Image = styled.img`
  height: 48px;
  width: 48px;
  object-fit: contain;
  background: #fff;
  border-radius: 12px;
  padding: 6px;
  flex-shrink: 0;
`;

const Body = styled.div`
  min-width: 0;
`;

const Role = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
`;

const Company = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #a78bfa;
  margin-top: 2px;
`;

const Date = styled.div`
  font-size: 13px;
  color: #9b96ad;
  margin-top: 4px;
`;

const Summary = styled.p`
  margin: 0;
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const Scope = styled.p`
  margin: 0;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.08);
  font-size: 14.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};

  span {
    color: #a78bfa;
    font-weight: 600;
  }
`;

const Points = styled.ul`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Point = styled.li`
  font-size: 15.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};

  &::marker {
    color: #8b5cf6;
  }
`;

const Skills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
  justify-content: flex-start;
`;

const Skill = styled.span`
  height: 28px;
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: 999px;
  background: ${({ theme }) => theme.chip_bg || "rgba(139, 92, 246, 0.1)"};
  color: ${({ theme }) => theme.chip_text || "#d6bcfa"};
`;

const More = styled.span`
  font-size: 12.5px;
  color: ${({ theme }) => theme.text_muted || theme.text_secondary};
  align-self: center;
`;

const formatDateLine = (experience) => {
  const date = experience.date || "";
  const loc =
    experience.desc?.includes("Dubai")
      ? "Dubai, UAE"
      : experience.desc?.includes("Mumbai")
        ? "Mumbai, India"
        : "";
  if (!loc) return date;
  return `${date.replace(" - ", " – ")} • ${loc}`;
};

const ExperienceCard = ({ experience }) => {
  const [imgSrc, setImgSrc] = React.useState(experience.img);
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    experience.company || "Company"
  )}&background=854CE6&color=fff&size=128&bold=true`;
  const points = (experience.points || []).slice(0, 4);
  const skills = experience.skills || [];
  const visibleSkills = skills.slice(0, 6);
  const extra = skills.length - visibleSkills.length;

  return (
    <Card>
      <Top>
        <Image
          src={imgSrc || fallback}
          alt={`${experience.company} logo`}
          width={48}
          height={48}
          loading="lazy"
          onError={() => setImgSrc(fallback)}
        />
        <Body>
          <Role>{experience.role}</Role>
          <Company>{experience.company}</Company>
          <Date>{formatDateLine(experience)}</Date>
        </Body>
      </Top>
      {experience.desc && <Summary>{experience.desc}</Summary>}
      {experience.scope && (
        <Scope>
          <span>Scope:</span> {experience.scope}
        </Scope>
      )}
      {points.length > 0 && (
        <Points>
          {points.map((point) => (
            <Point key={point}>{point}</Point>
          ))}
        </Points>
      )}
      {visibleSkills.length > 0 && (
        <Skills>
          {visibleSkills.map((skill) => (
            <Skill key={skill}>{skill}</Skill>
          ))}
          {extra > 0 && <More>+{extra} more</More>}
        </Skills>
      )}
    </Card>
  );
};

export default ExperienceCard;
