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
  margin-left: auto;
  margin-right: auto;

  &.mobile-photo {
    display: none;
  }

  @media (max-width: 960px) {
    &.mobile-photo {
      display: inline-flex;
      margin: 12px auto 16px;
    }
  }
`;

export const HeroBg = styled.div`
  display: none;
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
    gap: 12px;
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

export const HeroLeftContainer = styled.div`
  width: 100%;
  max-width: 600px;
  order: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 960px) {
    order: 1;
    max-width: 100%;
    margin-bottom: 8px;
    align-items: center;
    text-align: center;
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

  &.desktop-photo {
    display: flex;
  }

  @media (max-width: 960px) {
    display: none;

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
  /* Shift down so hair/crown stay inside the circle crop */
  object-position: center 18%;
  border: 3px solid ${({ theme }) => theme.primary};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;

  &:hover {
    transform: scale(1.03);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
  }

  @media (max-width: 960px) {
    width: 130px;
    height: 130px;
    object-position: center 16%;
  }
`;

export const Eyebrow = styled.p`
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  animation: ${fadeUp} 0.7s ease both;

  @media (max-width: 960px) {
    text-align: center;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-weight: 700;
  font-size: 42px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
  animation: ${fadeUp} 0.7s ease both;

  @media (max-width: 960px) {
    text-align: center;
    font-size: 30px;
    line-height: 1.25;
  }

  @media (max-width: 640px) {
    font-size: 26px;
    line-height: 1.25;
  }
`;

export const TextLoop = styled.div``;
export const Span = styled.span``;

export const SubTitle = styled.p`
  margin: 14px 0 0;
  font-size: 18px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary + 95};
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.12s;
  padding: 0 4px;

  @media (max-width: 960px) {
    text-align: center;
    max-width: 540px;
    font-size: 15px;
    line-height: 1.55;
  }

  @media (max-width: 640px) {
    font-size: 14px;
    line-height: 1.55;
    max-width: 100%;
  }
`;

export const ProofRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0 0;
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.18s;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ProofPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 13px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) =>
    theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.08)" : "rgba(133, 76, 230, 0.18)"};
  border: 1px solid
    ${({ theme }) =>
      theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.2)" : "rgba(133, 76, 230, 0.4)"};

  strong {
    color: ${({ theme }) => theme.primary};
    font-weight: 700;
  }
`;

export const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
  animation: ${fadeUp} 0.7s ease both;
  animation-delay: 0.28s;

  @media (max-width: 960px) {
    justify-content: center;
    width: 100%;
  }
`;

export const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  width: fit-content;
  min-width: 180px;
  padding: 12px 22px;
  color: ${({ theme }) => theme.white};
  border: 1.8px solid ${({ theme }) => theme.primary};
  border-radius: 12px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: transform 0.2s ease, background-color 0.2s ease,
    box-shadow 0.2s ease;
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 4px 14px rgba(133, 76, 230, 0.22);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(133, 76, 230, 0.32);
    background: ${({ theme }) => theme.primary + "EE"};
  }

  @media (max-width: 640px) {
    width: 100%;
    min-width: 0;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  min-width: 120px;
  padding: 12px 18px;
  color: ${({ theme }) => theme.text_primary};
  border: 1.8px solid ${({ theme }) => theme.primary};
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  background: transparent;
  transition: transform 0.2s ease, background-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: ${({ theme }) =>
      theme.bg === "#FFFFFF" ? "rgba(133, 76, 230, 0.08)" : "rgba(133, 76, 230, 0.16)"};
  }

  @media (max-width: 640px) {
    flex: 1 1 40%;
    min-width: 0;
  }
`;
