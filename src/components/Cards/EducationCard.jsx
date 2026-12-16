import React, { useState } from "react";
import styled from "styled-components";

const Card = styled.article`
  width: 100%;
  border-radius: 16px;
  padding: 18px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border || "rgba(255,255,255,.08)"};
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  gap: 14px;
  align-items: center;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(139, 92, 246, 0.45);
  }
`;

const Image = styled.img`
  height: 44px;
  width: 44px;
  object-fit: contain;
  background: #fff;
  border-radius: 12px;
  padding: 6px;
  flex-shrink: 0;
`;

const Body = styled.div`
  flex: 1;
  min-width: 0;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: flex-start;
`;

const Name = styled.h3`
  margin: 0;
  font-size: ${({ $primary }) => ($primary ? "16px" : "15px")};
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.35;
`;

const Year = styled.span`
  height: 28px;
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: 999px;
  background: ${({ theme }) => theme.chip_bg || "rgba(139, 92, 246, 0.1)"};
  color: ${({ theme }) => theme.chip_text || "#d6bcfa"};
  white-space: nowrap;
  flex-shrink: 0;
`;

const Degree = styled.div`
  margin-top: 4px;
  font-size: 14.5px;
  color: #a78bfa;
  font-weight: 600;
`;

const Loc = styled.div`
  margin-top: 4px;
  font-size: 13px;
  color: ${({ theme }) => theme.text_muted || theme.text_secondary};
`;

const EducationCard = ({ education }) => {
  const [imgSrc, setImgSrc] = useState(education.img);
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    education.school || "School"
  )}&background=854CE6&color=fff&size=128&bold=true`;
  const primary = Boolean(education.primary);

  return (
    <Card>
      <Image
        src={imgSrc || fallback}
        alt={`${education.school} logo`}
        width={44}
        height={44}
        loading="lazy"
        onError={() => setImgSrc(fallback)}
      />
      <Body>
        <TopRow>
          <Name $primary={primary}>{education.school}</Name>
          <Year>{education.date}</Year>
        </TopRow>
        <Degree>{education.degree}</Degree>
        <Loc>Mumbai, India</Loc>
      </Body>
    </Card>
  );
};

export default EducationCard;
