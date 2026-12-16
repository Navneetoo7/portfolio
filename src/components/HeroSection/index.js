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
  StatGrid,
  StatCell,
  StatValue,
  StatLabel,
  CtaRow,
  PrimaryButton,
  SecondaryButton,
  GithubTextLink,
  HeroBg,
  AvatarWrap,
  AmbientGlow,
} from "./HeroStyle";
import ChangedOne from "../../images/profile_image.png";
import { Bio } from "../../data/constants";
import HeroBgAnimation from "../HeroBgAnimation";

const HeroSection = () => {
  return (
    <div id="about">
      <HeroContainer>
        <AmbientGlow />
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Eyebrow>{Bio.eyebrow}</Eyebrow>
            <HeroRightContainer className="mobile-photo" id="RightMobile">
              <AvatarWrap>
                <HeroBg aria-hidden="true">
                  <HeroBgAnimation />
                </HeroBg>
                <Img
                  src={ChangedOne}
                  alt={`${Bio.name} — Full Stack Developer (Backend Specialist)`}
                  width={120}
                  height={120}
                  loading="eager"
                  decoding="async"
                />
              </AvatarWrap>
            </HeroRightContainer>
            <Title>{Bio.headline}</Title>
            <SubTitle>{Bio.description}</SubTitle>
            <StatGrid aria-label="Key proof points">
              {Bio.proofStats.map((stat) => (
                <StatCell key={stat.label}>
                  <StatValue>{stat.value}</StatValue>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCell>
              ))}
            </StatGrid>
            <CtaRow>
              <PrimaryButton
                href={Bio.resume}
                download="Navneet-Chaurasiya-Backend-Tech-Lead-Resume.pdf"
              >
                Download Resume (PDF)
              </PrimaryButton>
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
            <GithubTextLink
              href={Bio.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              GitHub →
            </GithubTextLink>
          </HeroLeftContainer>

          <HeroRightContainer className="desktop-photo" id="Right">
            <AvatarWrap>
              <HeroBg aria-hidden="true">
                <HeroBgAnimation />
              </HeroBg>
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
