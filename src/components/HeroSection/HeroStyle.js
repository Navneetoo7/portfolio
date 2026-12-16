import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInScale = keyframes`
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
`;

const softPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.35), 0 12px 40px rgba(139, 92, 246, 0.35);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(139, 92, 246, 0), 0 12px 40px rgba(139, 92, 246, 0.35);
  }
`;

export const HeroContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  box-sizing: border-box;
  z-index: 1;
  min-height: calc(100vh - 56px);
  min-height: calc(100dvh - 56px);
  padding: 72px 24px 56px;
  background: radial-gradient(
      120% 80% at 50% -10%,
      rgba(124, 58, 237, 0.28) 0%,
      transparent 70%
    ),
    ${({ theme }) => theme.bg};

  @media (max-width: 960px) {
    min-height: auto;
    padding: 88px 20px 56px;
    align-items: flex-start;
  }
`;

export const AmbientGlow = styled.div`
  display: none;
`;

export const AvatarWrap = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
`;

export const HeroBg = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 160%;
  height: 160%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
  z-index: 0;
  pointer-events: none;
  opacity: 0.15;
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1120px;
  gap: 40px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 0;
  }
`;

export const HeroLeftContainer = styled.div`
  width: 100%;
  max-width: 640px;
  order: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 960px) {
    align-items: center;
    text-align: center;
    max-width: 100%;
  }
`;

export const HeroRightContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 420px;
  display: flex;
  order: 2;
  justify-content: center;
  align-items: center;
  animation: ${fadeInScale} 0.8s ease both;

  &.mobile-photo {
    display: none;
  }

  &.desktop-photo {
    display: flex;
  }

  @media (max-width: 960px) {
    &.mobile-photo {
      display: flex;
      margin: 20px auto 24px;
      order: 0;
      max-width: 100%;
    }
    &.desktop-photo {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Img = styled.img`
  position: relative;
  z-index: 1;
  width: 280px;
  height: 280px;
  max-width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #8b5cf6;
  box-shadow: 0 12px 40px rgba(139, 92, 246, 0.35);
  animation: ${softPulse} 3.6s ease-in-out infinite;

  @media (max-width: 960px) {
    width: 120px;
    height: 120px;
    margin: 0 auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Eyebrow = styled.p`
  margin: 0 0 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #a78bfa;
  background: rgba(139, 92, 246, 0.12);
  padding: 6px 12px;
  border-radius: 999px;
  animation: ${fadeUp} 0.6s ease both;
`;

export const Title = styled.h1`
  margin: 0;
  font-weight: 750;
  font-size: 42px;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
  max-width: 16ch;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 960px) {
    font-size: 34px;
    max-width: 12ch;
    text-align: center;
  }
`;

export const SubTitle = styled.p`
  margin: 16px 0 0;
  font-size: 16px;
  line-height: 1.65;
  color: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? theme.text_secondary : "#c9c4d6"};
  max-width: 52ch;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 960px) {
    max-width: 34ch;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 100%;
  max-width: 420px;
  margin: 20px 0 0;
  animation: ${fadeUp} 0.6s ease both;

  @media (max-width: 960px) {
    margin-top: 20px;
  }
`;

export const StatCell = styled.div`
  padding: 14px;
  border-radius: 14px;
  background: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? "rgba(109, 40, 217, 0.06)" : "rgba(255, 255, 255, 0.04)"};
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#F7F7FB" ? theme.border : "rgba(255, 255, 255, 0.08)"};
  text-align: left;

  @media (max-width: 960px) {
    text-align: center;
  }
`;

export const StatValue = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
`;

export const StatLabel = styled.div`
  margin-top: 4px;
  font-size: 12.5px;
  color: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? theme.text_muted : "#a7a2b8"};
`;

export const CtaRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  width: 100%;
  max-width: 420px;
  margin-top: 24px;
  animation: ${fadeUp} 0.6s ease both;
`;

export const PrimaryButton = styled.a`
  grid-column: 1 / -1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 52px;
  border-radius: 12px;
  text-decoration: none;
  background: #7c3aed;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border: none;
  transition: opacity 0.2s ease, transform 0.2s ease;

  &:hover {
    opacity: 0.94;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 3px;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  border-radius: 12px;
  text-decoration: none;
  background: transparent;
  color: ${({ theme }) =>
    theme.bg === "#F7F7FB" ? theme.text_primary : "#ede9fe"};
  font-size: 15px;
  font-weight: 600;
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#F7F7FB" ? theme.border : "rgba(255, 255, 255, 0.18)"};
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: #a78bfa;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 3px;
  }
`;

export const GithubTextLink = styled.a`
  margin-top: 14px;
  font-size: 14px;
  font-weight: 600;
  color: #a78bfa;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid #a78bfa;
    outline-offset: 3px;
  }
`;

export const ResumeButton = PrimaryButton;
