import React from "react";
import {
  HeroContainer,
  HeroLeftContainer,
  Img,
  HeroRightContainer,
  HeroInnerContainer,
  Eyebrow,
  Title,
  SubTitle,
  ProofRow,
  ProofPill,
  CtaRow,
  ResumeButton,
  SecondaryButton,
  AvatarWrap,
  AmbientGlow,
} from "./HeroStyle";
import ChangedOne from "../../images/profile_image.png";
import { Bio } from "../../data/constants";

const HeroSection = () => {
  return (
    <div id="about">
      <HeroContainer>
        <AmbientGlow />
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Eyebrow>{Bio.eyebrow}</Eyebrow>
            <AvatarWrap className="mobile-photo">
              <Img
                src={ChangedOne}
                alt={`${Bio.name} — Full Stack Developer (Backend Specialist)`}
                width={130}
                height={130}
                loading="eager"
                decoding="async"
              />
            </AvatarWrap>
            <Title>{Bio.headline}</Title>
            <SubTitle>{Bio.description}</SubTitle>
            <ProofRow aria-label="Key proof points">
              {Bio.proofStats.map((stat) => (
                <ProofPill key={stat.label}>
                  <strong>{stat.value}</strong> {stat.label}
                </ProofPill>
              ))}
            </ProofRow>
            <CtaRow>
              <ResumeButton
                href={Bio.resume}
                download="Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf"
              >
                Download Resume (PDF)
              </ResumeButton>
              <SecondaryButton href={`mailto:${Bio.email}`}>
                Email Me
              </SecondaryButton>
              <SecondaryButton
                href={Bio.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </SecondaryButton>
            </CtaRow>
          </HeroLeftContainer>

          <HeroRightContainer id="Right" className="desktop-photo">
            <AvatarWrap>
              <Img
                src={ChangedOne}
                alt=""
                width={280}
                height={280}
                loading="eager"
                decoding="async"
                aria-hidden="true"
              />
            </AvatarWrap>
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  );
};

export default HeroSection;
