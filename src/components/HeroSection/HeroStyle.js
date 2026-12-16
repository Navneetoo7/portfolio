import styled, { keyframes } from "styled-components";

const driftA = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(40px, -30px) scale(1.08); }
  100% { transform: translate(0, 0) scale(1); }
`;

const driftB = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-50px, 35px) scale(1.12); }
  100% { transform: translate(0, 0) scale(1); }
`;

const driftC = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(30px, 40px) scale(0.95); }
  100% { transform: translate(0, 0) scale(1); }
`;

export const HeroContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 48px 30px;
  overflow: hidden;
  box-sizing: border-box;
  min-height: calc(100vh - 56px);
  min-height: calc(100dvh - 56px);
  @media (max-width: 960px) {
    padding: 32px 20px 28px;
  }
  @media (max-width: 768px) {
    min-height: auto;
    padding: 20px 20px 36px;
  }
  @media (max-width: 640px) {
    min-height: auto;
    padding: 20px 20px 40px;
    justify-content: flex-start;
  }
  z-index: 1;

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    pointer-events: none;
    z-index: 0;
  }

  &::before {
    width: 340px;
    height: 340px;
    top: -80px;
    left: -60px;
    background: ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.18)"
        : "rgba(133, 76, 230, 0.28)"};
    animation: ${driftA} 16s ease-in-out infinite;
  }

  &::after {
    width: 300px;
    height: 300px;
    bottom: -70px;
    right: 8%;
    background: ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(19, 173, 199, 0.16)"
        : "rgba(19, 173, 199, 0.24)"};
    animation: ${driftB} 20s ease-in-out infinite;
  }
`;

export const AmbientGlow = styled.div`
  position: absolute;
  width: 260px;
  height: 260px;
  top: 35%;
  left: 42%;
  border-radius: 50%;
  filter: blur(70px);
  pointer-events: none;
  z-index: 0;
  background: ${({ theme }) =>
    theme.bg === "#FFFFFF"
      ? "rgba(244, 103, 55, 0.12)"
      : "rgba(244, 103, 55, 0.18)"};
  animation: ${driftC} 18s ease-in-out infinite;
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
  width: 145%;
  height: 145%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
  -webkit-transform: translate(-50%, -50%);
  z-index: 0;
  pointer-events: none;
  overflow: visible;
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;
  gap: 40px;
  @media (max-width: 960px) {
    flex-direction: column;
    gap: 20px;
  }
  @media (max-width: 640px) {
    gap: 8px;
  }
`;

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInScale = keyframes`
  from {
    opacity: 0;
    transform: scale(0.88);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const softPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(133, 76, 230, 0.35), 0 8px 24px rgba(0, 0, 0, 0.12);
  }
  50% {
    box-shadow: 0 0 0 12px rgba(133, 76, 230, 0), 0 10px 28px rgba(0, 0, 0, 0.16);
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
    order: 1;
    max-width: 100%;
    margin-bottom: 12px;
    align-items: center;
    text-align: center;
  }

  @media (max-width: 640px) {
    margin-bottom: 8px;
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
  gap: 12px;
  animation: ${fadeInScale} 0.9s ease both;
  animation-delay: 0.25s;
  @media (max-width: 960px) {
    order: 2;
    max-width: 100%;
    margin-bottom: 8px;
  }

  @media (max-width: 640px) {
    margin-bottom: 0;
  }
`;

export const Img = styled.img`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 320px;
  height: auto;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  object-fit: scale-down;
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  animation: ${softPulse} 3.6s ease-in-out infinite;
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;

  &:hover {
    transform: scale(1.05);
    animation-play-state: paused;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 960px) {
    max-width: 180px;
  }

  @media (max-width: 640px) {
    max-width: 120px;
  }
`;

export const Eyebrow = styled.p`
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.primary};
  animation: ${fadeUp} 0.7s ease both;

  @media (max-width: 640px) {
    font-size: 12px;
    margin-bottom: 8px;
  }
`;

export const Title = styled.h1`
  font-weight: 700;
  font-size: 42px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
  margin: 0 0 14px;
  animation: ${fadeUp} 0.7s ease both;

  @media (max-width: 960px) {
    text-align: center;
    font-size: 34px;
  }

  @media (max-width: 640px) {
    font-size: 26px;
    line-height: 1.25;
    margin-bottom: 10px;
  }
`;

export const SubTitle = styled.p`
  font-size: 17px;
  line-height: 1.55;
  margin: 0 0 18px;
  color: ${({ theme }) => theme.text_primary + 95};
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.12s;
  padding: 0;

  @media (max-width: 960px) {
    text-align: center;
    max-width: 560px;
  }

  @media (max-width: 640px) {
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 14px;
  }
`;

export const ProofBar = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 22px;
  padding: 0;
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.18s;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ProofItem = styled.li`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) =>
    theme.bg === "#FFFFFF"
      ? "rgba(133, 76, 230, 0.08)"
      : "rgba(133, 76, 230, 0.18)"};
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF"
        ? "rgba(133, 76, 230, 0.22)"
        : "rgba(133, 76, 230, 0.4)"};
  border-radius: 999px;
  padding: 6px 12px;

  @media (max-width: 640px) {
    font-size: 11px;
    padding: 5px 10px;
  }
`;

export const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.24s;

  @media (max-width: 960px) {
    justify-content: center;
  }

  .mobile-only-icon {
    display: none;
  }

  @media (max-width: 640px) {
    .mobile-only-icon {
      display: inline-flex;
    }
  }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  width: fit-content;
  text-align: center;
  padding: 11px 18px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: transform 0.2s ease, background-color 0.2s ease,
    box-shadow 0.2s ease, color 0.2s ease;

  &:focus-visible {
    outline: 2px solid #854ce6;
    outline-offset: 3px;
  }
`;

export const PrimaryButton = styled.a`
  ${buttonBase}
  color: ${({ theme }) => theme.white};
  border: 1.8px solid ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 4px 14px rgba(133, 76, 230, 0.22);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(133, 76, 230, 0.32);
  }

  @media (max-width: 640px) {
    padding: 10px 14px;
    font-size: 13px;
  }
`;

export const SecondaryButton = styled.a`
  ${buttonBase}
  color: ${({ theme }) => theme.primary};
  border: 1.8px solid ${({ theme }) => theme.primary};
  background: transparent;

  &:hover {
    transform: translateY(-2px);
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
  }

  @media (max-width: 640px) {
    padding: 10px 14px;
    font-size: 13px;
  }
`;

export const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1.8px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primary};
  text-decoration: none;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
  }

  &:focus-visible {
    outline: 2px solid #854ce6;
    outline-offset: 3px;
  }
`;

export const ResumeButton = PrimaryButton;
