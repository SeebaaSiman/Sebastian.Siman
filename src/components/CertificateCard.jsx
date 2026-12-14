import { CERTIFICATE_IMAGE_SIZE } from "@/data/certificates";
import {
  CardContent,
  CertificateCardHeader,
  CardTitle,
  CertificateButton,
  CertificateCardContainer,
  CertificateImage,
  CertificateLinks,
  CertificateMeta,
  Description,
  Issuer,
  SkillBadge,
  SkillsContainer,
} from "@/styles/certificates-style";
import { ButtonArrow } from "@/components/ButtonArrow";

export const CertificateCard = ({ cert, labels, handleCursorXs, handleCursorSmall }) => {
  const hover = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };

  return (
    <CertificateCardContainer>
      <CertificateImage>
        <img src={cert.image} alt="" loading="lazy" decoding="async" {...CERTIFICATE_IMAGE_SIZE} />
      </CertificateImage>

      <CertificateCardHeader>
        <CardTitle>{cert.title}</CardTitle>
        <CertificateMeta>
          <time dateTime={cert.date}>{cert.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{labels.hours(cert.hours)}</span>
        </CertificateMeta>
        <Issuer>{cert.issuer}</Issuer>
      </CertificateCardHeader>

      <CardContent>
        <Description>{cert.description}</Description>

        <SkillsContainer aria-label={labels.skills}>
          {cert.skills.map((skill) => (
            <SkillBadge key={skill}>{skill}</SkillBadge>
          ))}
        </SkillsContainer>

        <CertificateLinks>
          <CertificateButton href={cert.image} target="_blank" rel="noopener noreferrer" {...hover}>
            {labels.view}
            <span className="visually-hidden">: {cert.title}</span>
            <ButtonArrow />
          </CertificateButton>
          {cert.repo && (
            <CertificateButton href={cert.repo} target="_blank" rel="noopener noreferrer" {...hover}>
              {labels.repo}
              <span className="visually-hidden">: {cert.title}</span>
              <ButtonArrow />
            </CertificateButton>
          )}
        </CertificateLinks>
      </CardContent>
    </CertificateCardContainer>
  );
};
