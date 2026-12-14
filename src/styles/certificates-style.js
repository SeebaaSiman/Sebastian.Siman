import styled from "styled-components";
import { ButtonLink } from "./button-link-style";

export const CertificatePage = styled.section`
  height: 90dvh;
  width: 100%;
  overflow-y: auto;
  background-color: ${(props) => props.theme.body};
  padding: 4rem 1rem;

  @media (min-width: 640px) {
    padding: 4rem 1.5rem;
  }

  @media (min-width: 1024px) {
    padding: 4rem 2rem;
  }
`;

export const CertificateContainer = styled.div`
  max-width: 80rem;
  margin: 0 auto;
`;

export const HeaderCertificate = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  h1 {
    font-size: 2.25rem;
    font-weight: 700;
    color: ${(props) => props.theme.text};
    margin-bottom: 1.5rem;

    @media (min-width: 640px) {
      font-size: 3rem;
    }
  }
  p {
    font-size: 1.25rem;
    color: ${(props) => props.theme.grey};
    max-width: 48rem;
    margin: 0 auto;
    line-height: 1.6;
  }
`;

export const CertificatesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 4rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const CertificateCardContainer = styled.article`
  display: flex;
  flex-direction: column;
  background: ${(props) => props.theme.split_bg};
  border: 1px solid ${(props) => props.theme.grey}55;
  border-radius: 0.75rem;
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-0.5rem);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }
  @media (prefers-reduced-motion: reduce) {
    &:hover {
      transform: none;
    }
  }
`;

export const CertificateImage = styled.div`
  display: block;
  aspect-ratio: 1288 / 947;
  overflow: hidden;
  cursor: none;
  background-color: ${(props) => props.theme.body};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  ${CertificateCardContainer}:hover & img {
    transform: scale(1.04);
  }
`;

export const CertificateCardHeader = styled.div`
  padding: 1.25rem 1.5rem 0.75rem;
`;

export const CardTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${(props) => props.theme.text};
  margin-bottom: 0.5rem;
`;

export const CertificateMeta = styled.p`
  display: flex;
  gap: 0.5rem;
  color: ${(props) => props.theme.grey};
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.35rem;

  time {
    text-transform: capitalize;
  }
`;

export const Issuer = styled.p`
  color: ${(props) => props.theme.grey};
  font-size: 0.875rem;
  font-weight: 600;
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0 1.5rem 1.5rem;
`;

export const Description = styled.p`
  color: ${(props) => props.theme.grey};
  margin-bottom: 1rem;
  line-height: 1.6;
`;

export const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

export const SkillBadge = styled.span`
  color: ${(props) => props.theme.text};
  border: 1px solid ${(props) => props.theme.grey}88;
  padding: 0.2rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 500;
`;

export const CertificateLinks = styled.div`
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
`;

export const CertificateButton = styled(ButtonLink)`
  cursor: none;

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;

export const CallToActionCard = styled.div`
  text-align: center;
  background: ${(props) => props.theme.split_bg};
  border-radius: 1rem;
  padding: 2rem;
  border: 1px solid ${(props) => props.theme.grey}55;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

  h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${(props) => props.theme.text};
    margin-bottom: 1rem;
  }

  p {
    color: ${(props) => props.theme.grey};
    margin-bottom: 1.5rem;
    max-width: 32rem;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.6;
  }
`;

export const PrimaryButton = styled.a`
  display: inline-block;
  background-color: ${(props) => props.theme.text};
  color: ${(props) => props.theme.split_bg};
  padding: 0.75rem 2rem;
  border: 1px solid ${(props) => props.theme.text};
  border-radius: 0.375rem;
  font-size: 1.1rem;
  letter-spacing: 0.04em;
  cursor: none;
  text-decoration: none;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;

  &:hover {
    background-color: transparent;
    color: ${(props) => props.theme.text};
  }
  &:active {
    scale: 0.95;
  }
`;
