import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Container = styled.div`
  min-height: 100vh;
  width: 100%;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue",
    Arial, sans-serif;
  color: #1e293b;
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const BrandPanel = styled.aside`
  position: relative;
  background: linear-gradient(155deg, #053d68 0%, #0085bd 55%, #0a6a96 100%);
  color: #fff;
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        rgba(255, 255, 255, 0.05) 1px,
        transparent 1px
      ),
      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 56px 56px;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(28, 174, 204, 0.28) 0%,
      transparent 70%
    );
    right: -120px;
    bottom: -80px;
    pointer-events: none;
  }

  @media (max-width: 960px) {
    min-height: auto;
    padding: 28px 24px 32px;
  }
`;

export const BrandTop = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const BrandLogoWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    height: 42px !important;
    width: auto !important;
    object-fit: contain;
  }
`;

export const BrandName = styled.span`
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

export const BrandCenter = styled.div`
  position: relative;
  z-index: 1;
  max-width: 460px;
  animation: ${fadeIn} 0.5s ease;
  margin: 48px 0;

  @media (max-width: 960px) {
    margin: 28px 0 12px;
  }
`;

export const BrandTitle = styled.h1`
  margin: 0 0 12px;
  font-size: 34px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;

  @media (max-width: 960px) {
    font-size: 26px;
  }
`;

export const BrandTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(28, 174, 204, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #e0f7fa;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 999px;
  margin-bottom: 18px;
`;

export const BrandDescription = styled.p`
  margin: 0 0 28px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.86);
`;

export const FeatureList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
`;

export const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 15px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.92);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #7dd3c7;
    font-size: 18px;
  }
`;

export const BrandFooter = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.65);

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`;

export const FormPanel = styled.section`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 64px;
  position: relative;

  @media (max-width: 960px) {
    padding: 36px 24px 48px;
  }
`;

export const FormInner = styled.div`
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
  animation: ${fadeIn} 0.55s ease;
`;

export const FormEyebrow = styled.p`
  margin: 0 0 8px;
  color: #0085bd;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const FormTitle = styled.h2`
  margin: 0 0 8px;
  font-size: 30px;
  font-weight: 800;
  color: #053d68;
  letter-spacing: -0.03em;
  line-height: 1.2;
`;

export const FormSubtitle = styled.p`
  margin: 0 0 28px;
  font-size: 15px;
  color: #64748b;
  line-height: 1.5;
`;

export const FormLogoMobile = styled.div`
  display: none;
  margin-bottom: 24px;

  img {
    height: 48px !important;
    width: auto !important;
  }

  @media (max-width: 960px) {
    display: flex;
    justify-content: center;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: #334155;
`;

export const InputWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  > svg:first-child {
    position: absolute;
    left: 14px;
    color: #94a3b8;
    font-size: 15px;
    pointer-events: none;
  }
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 44px;
  font-size: 15px;
  font-family: inherit;
  color: #0f172a;
  background: #fff;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:hover {
    border-color: #cbd5e1;
  }

  &:focus {
    border-color: #0085bd;
    box-shadow: 0 0 0 3px rgba(0, 133, 189, 0.15);
  }
`;

export const TogglePassword = styled.button`
  appearance: none;
  border: none;
  background: transparent;
  position: absolute;
  right: 12px;
  color: #94a3b8;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 6px;

  &:hover {
    color: #0085bd;
  }
`;

export const FormRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const RememberLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #475569;
  cursor: pointer;
  user-select: none;

  input {
    width: 16px;
    height: 16px;
    accent-color: #0085bd;
    cursor: pointer;
  }
`;

export const ForgotPasswordLink = styled.a`
  color: #0085bd;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: #053d68;
    text-decoration: underline;
  }
`;

export const SubmitButton = styled.button`
  margin-top: 6px;
  width: 100%;
  border: none;
  border-radius: 12px;
  padding: 15px 20px;
  background: linear-gradient(135deg, #0085bd 0%, #1caecc 100%);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 133, 189, 0.28);
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;

  &:hover {
    filter: brightness(1.05);
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(0, 133, 189, 0.34);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
    transform: none;
  }
`;

export const SecurityNote = styled.p`
  margin: 22px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  color: #94a3b8;
  text-align: center;

  svg {
    flex-shrink: 0;
  }
`;

/* Compatibilidade com imports antigos */
export const DivLogin = FormInner;
export const Brasao = FormLogoMobile;
export const Footer = styled.div`
  display: none;
`;
