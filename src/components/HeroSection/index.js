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
  ProofBar,
  ProofItem,
  CtaRow,
  PrimaryButton,
  SecondaryButton,
  IconLink,
  HeroBg,
  AvatarWrap,
  AmbientGlow,
} from "./HeroStyle";
import ChangedOne from "../../images/profile_image.png";
import { Bio } from "../../data/constants";
import HeroBgAnimation from "../HeroBgAnimation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div id="about">
      <HeroContainer>
        <AmbientGlow />
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <Eyebrow>{Bio.eyebrow}</Eyebrow>
            <Title>{Bio.headline}</Title>
            <SubTitle>{Bio.description}</SubTitle>
            <ProofBar aria-label="Key proof points">
              {Bio.proofPoints.map((item) => (
                <ProofItem key={item}>{item}</ProofItem>
              ))}
            </ProofBar>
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
              <IconLink
                href={Bio.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <FaGithub size={22} aria-hidden="true" />
              </IconLink>
              <IconLink
                href={Bio.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="mobile-only-icon"
              >
                <FaLinkedin size={22} aria-hidden="true" />
              </IconLink>
            </CtaRow>
          </HeroLeftContainer>

          <HeroRightContainer id="Right">
            <AvatarWrap>
              <HeroBg aria-hidden="true">
                <HeroBgAnimation />
              </HeroBg>
              <Img
                src={ChangedOne}
                alt={`${Bio.name} — Backend Tech Lead`}
                width={320}
                height={320}
                loading="eager"
                decoding="async"
              />
            </AvatarWrap>
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  );
};

export default HeroSection;
